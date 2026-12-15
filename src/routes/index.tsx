import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock3,
  Compass,
  GraduationCap,
  Layers3,
  MapPinned,
  Menu,
  Moon,
  RotateCcw,
  Shuffle,
  Sun,
  Target,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  courseParts,
  definitions,
  flashcards,
  mapPlaces,
  quizQuestions,
  revisionSheets,
  timelineEvents,
  topics,
  type Flashcard,
  type MapPlace,
  type QuestionKind,
  type QuizQuestion,
  type TopicId,
} from "@/lib/history-content";

export const Route = createFileRoute("/")({ component: Home });

type ViewId =
  | "dashboard"
  | "course"
  | "sheets"
  | "flashcards"
  | "quiz"
  | "timeline"
  | "map"
  | "exam"
  | "adaptive"
  | "diagnostic"
  | "sprint"
  | "stats";
type StudyMode = "quiz" | "exam" | "adaptive" | "diagnostic" | "sprint";
type SessionAnswer = { value: string; correct: boolean };
type TopicStat = { correct: number; total: number };
type SessionSummary = {
  id: string;
  mode: StudyMode;
  date: string;
  score: number;
  total: number;
  durationSeconds: number;
  topics: Partial<Record<TopicId, { correct: number; total: number }>>;
};
type SavedProgress = {
  version: 1;
  theme: "light" | "dark";
  readParts: string[];
  masteredSheets: string[];
  masteredCards: string[];
  topicStats: Record<TopicId, TopicStat>;
  sessions: SessionSummary[];
  totalSeconds: number;
};
type StudySession = {
  id: string;
  mode: StudyMode;
  questions: QuizQuestion[];
  answers: Record<string, SessionAnswer>;
  index: number;
  startedAt: number;
  deadline: number | null;
  phase: "active" | "result";
};

const STORAGE_KEY = "maree-revision-v1";
const ACTIVE_SESSION_STORAGE_KEY = "maree-active-session-v1";
const initialProgress: SavedProgress = {
  version: 1,
  theme: "light",
  readParts: [],
  masteredSheets: [],
  masteredCards: [],
  topicStats: {
    civilisations: { correct: 0, total: 0 },
    conflits: { correct: 0, total: 0 },
    echanges: { correct: 0, total: 0 },
  },
  sessions: [],
  totalSeconds: 0,
};

function isStudyMode(value: unknown): value is StudyMode {
  return value === "quiz" || value === "exam" || value === "adaptive" || value === "diagnostic" || value === "sprint";
}

function isSessionSummary(value: unknown): value is SessionSummary {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    isStudyMode(value.mode) &&
    typeof value.date === "string" &&
    typeof value.score === "number" &&
    Number.isFinite(value.score) &&
    typeof value.total === "number" &&
    Number.isFinite(value.total) &&
    typeof value.durationSeconds === "number" &&
    Number.isFinite(value.durationSeconds)
  );
}

const navGroups: { label: string; items: { id: ViewId; label: string; icon: typeof BookOpen }[] }[] = [
  {
    label: "Apprendre",
    items: [
      { id: "dashboard", label: "Vue d’ensemble", icon: Layers3 },
      { id: "course", label: "Cours interactif", icon: BookOpen },
      { id: "sheets", label: "Fiches de révision", icon: GraduationCap },
    ],
  },
  {
    label: "S’entraîner",
    items: [
      { id: "flashcards", label: "Flashcards", icon: RotateCcw },
      { id: "quiz", label: "Quiz libre", icon: Target },
      { id: "timeline", label: "Chronologie", icon: Clock3 },
      { id: "map", label: "Carte", icon: MapPinned },
    ],
  },
  {
    label: "Évaluer",
    items: [
      { id: "exam", label: "Mode examen", icon: Clock3 },
      { id: "adaptive", label: "Mode adaptatif", icon: Compass },
      { id: "diagnostic", label: "Diagnostic initial", icon: Target },
      { id: "sprint", label: "Sprint de révision", icon: ArrowRight },
    ],
  },
  { label: "Suivre", items: [{ id: "stats", label: "Statistiques", icon: Layers3 }] },
];

const viewTitles: Record<ViewId, string> = {
  dashboard: "Vue d’ensemble",
  course: "Cours interactif",
  sheets: "Fiches de révision",
  flashcards: "Flashcards",
  quiz: "Quiz libre",
  timeline: "Chronologie",
  map: "Carte des échanges",
  exam: "Mode examen",
  adaptive: "Mode adaptatif",
  diagnostic: "Diagnostic initial",
  sprint: "Sprint de révision",
  stats: "Statistiques",
};

const modeDetails: Record<StudyMode, { title: string; description: string; count: number; seconds: number | null }> = {
  quiz: {
    title: "Révision libre",
    description: "Une série mélangée, avec une explication après chaque réponse.",
    count: 10,
    seconds: null,
  },
  exam: {
    title: "Examen chronométré",
    description: "15 questions en 15 minutes. La correction complète apparaît à la fin.",
    count: 15,
    seconds: 15 * 60,
  },
  adaptive: {
    title: "Révision adaptative",
    description: "Les questions ciblent d’abord les thèmes où tes résultats sont les plus faibles.",
    count: 10,
    seconds: null,
  },
  diagnostic: {
    title: "Diagnostic initial",
    description: "12 questions équilibrées pour situer ton niveau dans les trois parties.",
    count: 12,
    seconds: null,
  },
  sprint: {
    title: "Sprint de révision",
    description: "8 questions courtes, 90 secondes au chronomètre.",
    count: 8,
    seconds: 90,
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readSavedProgress(): { value: SavedProgress; canPersist: boolean; warning: string | null } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { value: initialProgress, canPersist: true, warning: null };
    const parsed: unknown = JSON.parse(raw);
    if (
      !isRecord(parsed) ||
      parsed.version !== 1 ||
      !Array.isArray(parsed.readParts) ||
      !Array.isArray(parsed.masteredSheets) ||
      !Array.isArray(parsed.masteredCards) ||
      !Array.isArray(parsed.sessions) ||
      !isRecord(parsed.topicStats)
    ) {
      return {
        value: initialProgress,
        canPersist: false,
        warning: "La sauvegarde locale est illisible. La progression actuelle reste disponible en mémoire, sans écraser ce fichier.",
      };
    }
    const topicStats = { ...initialProgress.topicStats };
    for (const topic of topics) {
      const saved = parsed.topicStats[topic.id];
      if (isRecord(saved)) {
        topicStats[topic.id] = {
          correct: Math.max(0, Number(saved.correct) || 0),
          total: Math.max(0, Number(saved.total) || 0),
        };
      }
    }
    return {
      value: {
        version: 1,
        theme: parsed.theme === "dark" ? "dark" : "light",
        readParts: parsed.readParts.filter((item): item is string => typeof item === "string"),
        masteredSheets: parsed.masteredSheets.filter((item): item is string => typeof item === "string"),
        masteredCards: parsed.masteredCards.filter((item): item is string => typeof item === "string"),
        topicStats,
        sessions: parsed.sessions.filter(isSessionSummary),
        totalSeconds: Math.max(0, Number(parsed.totalSeconds) || 0),
      },
      canPersist: true,
      warning: null,
    };
  } catch {
    return {
      value: initialProgress,
      canPersist: false,
      warning: "La sauvegarde locale ne peut pas être lue. La progression actuelle reste disponible en mémoire.",
    };
  }
}

function readSavedSession(): { value: StudySession | null; warning: string | null } {
  try {
    const raw = window.localStorage.getItem(ACTIVE_SESSION_STORAGE_KEY);
    if (!raw) return { value: null, warning: null };
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.version !== 1 || !isRecord(parsed.session)) {
      return {
        value: null,
        warning: "La session en cours n’a pas pu être restaurée. Tes résultats enregistrés restent disponibles.",
      };
    }

    const saved = parsed.session;
    if (
      typeof saved.id !== "string" ||
      !isStudyMode(saved.mode) ||
      !Array.isArray(saved.questions) ||
      saved.questions.length !== modeDetails[saved.mode].count ||
      !isRecord(saved.answers) ||
      !Number.isInteger(saved.index) ||
      (saved.index as number) < 0 ||
      (saved.index as number) >= saved.questions.length ||
      typeof saved.startedAt !== "number" ||
      !Number.isFinite(saved.startedAt) ||
      (saved.phase !== "active" && saved.phase !== "result") ||
      !(saved.deadline === null || (typeof saved.deadline === "number" && Number.isFinite(saved.deadline)))
    ) {
      return {
        value: null,
        warning: "La session en cours n’a pas pu être restaurée. Tes résultats enregistrés restent disponibles.",
      };
    }

    const questions: QuizQuestion[] = [];
    for (const savedQuestion of saved.questions) {
      if (!isRecord(savedQuestion) || typeof savedQuestion.id !== "string") {
        return {
          value: null,
          warning: "La session en cours n’a pas pu être restaurée. Tes résultats enregistrés restent disponibles.",
        };
      }
      const question = quizQuestions.find((item) => item.id === savedQuestion.id);
      if (!question || questions.some((item) => item.id === question.id)) {
        return {
          value: null,
          warning: "La session en cours n’a pas pu être restaurée. Tes résultats enregistrés restent disponibles.",
        };
      }
      if (question.options) {
        if (
          !Array.isArray(savedQuestion.options) ||
          savedQuestion.options.length !== question.options.length ||
          !savedQuestion.options.every(
            (option): option is string => typeof option === "string" && question.options?.includes(option) === true,
          ) ||
          new Set(savedQuestion.options).size !== question.options.length
        ) {
          return {
            value: null,
            warning: "La session en cours n’a pas pu être restaurée. Tes résultats enregistrés restent disponibles.",
          };
        }
        questions.push({ ...question, options: savedQuestion.options });
      } else {
        questions.push(question);
      }
    }

    const questionIds = new Set(questions.map((question) => question.id));
    const answers: Record<string, SessionAnswer> = {};
    for (const [questionId, answer] of Object.entries(saved.answers)) {
      const question = questions.find((item) => item.id === questionId);
      if (
        !question ||
        !isRecord(answer) ||
        typeof answer.value !== "string" ||
        typeof answer.correct !== "boolean" ||
        (answer.value === "" && answer.correct)
      ) {
        return {
          value: null,
          warning: "La session en cours n’a pas pu être restaurée. Tes résultats enregistrés restent disponibles.",
        };
      }
      answers[questionId] = { value: answer.value, correct: answer.correct };
    }
    if (Object.keys(answers).some((questionId) => !questionIds.has(questionId))) {
      return {
        value: null,
        warning: "La session en cours n’a pas pu être restaurée. Tes résultats enregistrés restent disponibles.",
      };
    }

    return {
      value: {
        id: saved.id,
        mode: saved.mode,
        questions,
        answers,
        index: saved.index as number,
        startedAt: saved.startedAt,
        deadline: saved.deadline as number | null,
        phase: saved.phase,
      },
      warning: null,
    };
  } catch {
    return {
      value: null,
      warning: "La session en cours n’a pas pu être restaurée. Tes résultats enregistrés restent disponibles.",
    };
  }
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function cleanAnswer(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function answerIsCorrect(question: QuizQuestion, value: string) {
  const given = cleanAnswer(value);
  if (!given) return false;
  const accepted = [question.answer, ...(question.accepted ?? [])];
  return accepted.some((answer) => cleanAnswer(answer) === given);
}

function getTopicScores(progress: SavedProgress) {
  return topics.map((topic) => {
    const stats = progress.topicStats[topic.id];
    return {
      ...topic,
      ...stats,
      percent: stats.total ? Math.round((stats.correct / stats.total) * 100) : null,
    };
  });
}

function progressPercent(progress: SavedProgress) {
  const complete =
    courseParts.filter((part) => progress.readParts.includes(part.id)).length +
    revisionSheets.filter((sheet) => progress.masteredSheets.includes(sheet.id)).length +
    flashcards.filter((card) => progress.masteredCards.includes(card.id)).length;
  const total = courseParts.length + revisionSheets.length + flashcards.length;
  return Math.round((complete / total) * 100);
}

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  if (hours > 0) return `${hours} h ${minutes % 60} min`;
  return `${minutes} min`;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" }).format(new Date(value));
}

function randomQuestions(mode: StudyMode, progress: SavedProgress) {
  const count = modeDetails[mode].count;
  if (mode === "diagnostic") {
    return topics.flatMap((topic) => shuffle(quizQuestions.filter((question) => question.topic === topic.id)).slice(0, 4));
  }
  if (mode === "adaptive") {
    const weakest = getTopicScores(progress).sort((a, b) => (a.percent ?? -1) - (b.percent ?? -1));
    if (!weakest.some((topic) => topic.total > 0)) return shuffle(quizQuestions).slice(0, count);
    const priority = weakest[0]?.id;
    const prioritized = shuffle(quizQuestions.filter((question) => question.topic === priority));
    const remaining = shuffle(quizQuestions.filter((question) => question.topic !== priority));
    const selection = [...prioritized.slice(0, Math.ceil(count * 0.7)), ...remaining].slice(0, count);
    return shuffle(selection);
  }
  return shuffle(quizQuestions).slice(0, count);
}

function questionLabel(kind: QuestionKind) {
  if (kind === "qcm") return "Choix multiple";
  if (kind === "vrai-faux") return "Vrai ou faux";
  return "Réponse courte";
}

function modeForView(view: ViewId): StudyMode | null {
  if (view === "quiz" || view === "exam" || view === "adaptive" || view === "diagnostic" || view === "sprint") {
    return view;
  }
  return null;
}

function Home() {
  const [splashVisible, setSplashVisible] = useState(true);
  const [splashLeaving, setSplashLeaving] = useState(false);
  const [view, setView] = useState<ViewId>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [courseIndex, setCourseIndex] = useState(0);
  const [definition, setDefinition] = useState<string | null>(null);
  const [progress, setProgress] = useState<SavedProgress>(initialProgress);
  const [ready, setReady] = useState(false);
  const [canPersist, setCanPersist] = useState(false);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [session, setSession] = useState<StudySession | null>(null);
  const sessionRef = useRef<StudySession | null>(null);
  const finishedSessionId = useRef<string | null>(null);
  const [draftAnswer, setDraftAnswer] = useState("");
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [flashcardTopic, setFlashcardTopic] = useState<TopicId | "all">("all");
  const [cardOrder, setCardOrder] = useState<string[]>(() => flashcards.map((card) => card.id));
  const [timelineIndex, setTimelineIndex] = useState(0);
  const [selectedPlace, setSelectedPlace] = useState<MapPlace>(mapPlaces[0]!);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);

  sessionRef.current = session;
  const activeSessionId = session?.id;
  const activeSessionPhase = session?.phase;
  const activeDeadline = session?.deadline;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSplashVisible(false);
      return;
    }

    const leaveTimer = window.setTimeout(() => setSplashLeaving(true), 1450);
    const removeTimer = window.setTimeout(() => setSplashVisible(false), 1800);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    if ("serviceWorker" in navigator && import.meta.env.PROD) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        setStorageWarning("Le mode hors ligne n’est pas disponible sur ce navigateur.");
      });
    }
  }, []);

  useEffect(() => {
    const saved = readSavedProgress();
    const savedSession = readSavedSession();
    setProgress(saved.value);
    setCanPersist(saved.canPersist);
    setStorageWarning(saved.warning ?? savedSession.warning);
    if (savedSession.value) {
      setSession(savedSession.value);
      setView(savedSession.value.mode);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !canPersist) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      setCanPersist(false);
      setStorageWarning("Le navigateur a refusé la sauvegarde. Tes changements restent en mémoire jusqu’à la fermeture de cette page.");
    }
  }, [progress, ready, canPersist]);

  useEffect(() => {
    if (!ready) return;
    try {
      if (session) {
        window.localStorage.setItem(
          ACTIVE_SESSION_STORAGE_KEY,
          JSON.stringify({ version: 1, session }),
        );
      } else {
        window.localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
      }
    } catch {
      setCanPersist(false);
      setStorageWarning("La session en cours ne peut pas être sauvegardée. Tes réponses restent disponibles jusqu’à la fermeture de cette page.");
    }
  }, [session, ready]);

  useEffect(() => {
    if (!ready) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setProgress((current) => ({ ...current, totalSeconds: current.totalSeconds + 60 }));
      }
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [ready]);

  useEffect(() => {
    document.documentElement.dataset.theme = progress.theme;
    const darkTheme = progress.theme === "dark";
    const themeColor = darkTheme ? "#171d20" : "#f4f3ef";
    const statusBarStyle = darkTheme ? "black-translucent" : "default";
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
      meta.content = themeColor;
    });
    document
      .querySelectorAll<HTMLMetaElement>('meta[name="apple-mobile-web-app-status-bar-style"]')
      .forEach((meta) => {
        meta.content = statusBarStyle;
      });
  }, [progress.theme]);

  useEffect(() => {
    setDraftAnswer("");
  }, [session?.index, session?.id]);

  const currentMode = modeForView(view);
  const filteredCards = useMemo(() => {
    const source = cardOrder
      .map((id) => flashcards.find((card) => card.id === id))
      .filter((card): card is Flashcard => Boolean(card));
    return flashcardTopic === "all" ? source : source.filter((card) => card.topic === flashcardTopic);
  }, [cardOrder, flashcardTopic]);
  const safeFlashcardIndex = Math.min(flashcardIndex, Math.max(filteredCards.length - 1, 0));
  const currentFlashcard = filteredCards[safeFlashcardIndex];
  const percent = progressPercent(progress);
  const scores = getTopicScores(progress);

  const navigate = (nextView: ViewId) => {
    setView(nextView);
    setMobileMenuOpen(false);
    setDefinition(null);
  };

  const toggleTheme = () => {
    setProgress((current) => ({ ...current, theme: current.theme === "light" ? "dark" : "light" }));
  };

  const markRead = (id: string) => {
    setProgress((current) => ({
      ...current,
      readParts: current.readParts.includes(id)
        ? current.readParts.filter((part) => part !== id)
        : [...current.readParts, id],
    }));
  };

  const markSheet = (id: string) => {
    setProgress((current) => ({
      ...current,
      masteredSheets: current.masteredSheets.includes(id)
        ? current.masteredSheets.filter((sheet) => sheet !== id)
        : [...current.masteredSheets, id],
    }));
  };

  const setCardMastery = (card: Flashcard, mastered: boolean) => {
    setProgress((current) => ({
      ...current,
      masteredCards: mastered
        ? current.masteredCards.includes(card.id)
          ? current.masteredCards
          : [...current.masteredCards, card.id]
        : current.masteredCards.filter((id) => id !== card.id),
    }));
    setFlashcardFlipped(false);
    setFlashcardIndex((index) => (index + 1) % Math.max(filteredCards.length, 1));
  };

  const startSession = (mode: StudyMode) => {
    const questions = randomQuestions(mode, progress).map((question) => ({
      ...question,
      options: question.options ? shuffle(question.options) : undefined,
    })).sort((a, b) => a.difficulty - b.difficulty);
    const seconds = modeDetails[mode].seconds;
    const nextSession: StudySession = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      mode,
      questions,
      answers: {},
      index: 0,
      startedAt: Date.now(),
      deadline: seconds === null ? null : Date.now() + seconds * 1000,
      phase: "active",
    };
    finishedSessionId.current = null;
    setSecondsLeft(seconds);
    setSession(nextSession);
  };

  const completeSession = useCallback(() => {
    const current = sessionRef.current;
    if (!current || current.phase === "result" || finishedSessionId.current === current.id) return;
    finishedSessionId.current = current.id;
    const details = current.questions.map((question) => current.answers[question.id]);
    const score = details.filter((answer) => answer?.correct).length;
    const byTopic: SessionSummary["topics"] = {};
    for (const question of current.questions) {
      const bucket = byTopic[question.topic] ?? { correct: 0, total: 0 };
      bucket.total += 1;
      if (current.answers[question.id]?.correct) bucket.correct += 1;
      byTopic[question.topic] = bucket;
    }
    const durationSeconds = Math.max(1, Math.round((Date.now() - current.startedAt) / 1000));
    setProgress((saved) => ({
      ...saved,
      sessions: [
        {
          id: current.id,
          mode: current.mode,
          date: new Date().toISOString(),
          score,
          total: current.questions.length,
          durationSeconds,
          topics: byTopic,
        },
        ...saved.sessions,
      ].slice(0, 40),
    }));
    setSession({ ...current, phase: "result" });
    setSecondsLeft(null);
  }, []);

  useEffect(() => {
    if (activeSessionId === undefined || activeSessionPhase !== "active" || activeDeadline == null) return;
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((activeDeadline - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) completeSession();
    };
    tick();
    const timer = window.setInterval(tick, 250);
    return () => window.clearInterval(timer);
  }, [activeSessionId, activeSessionPhase, activeDeadline, completeSession]);

  const submitAnswer = (value: string) => {
    if (!session || session.phase !== "active") return;
    const question = session.questions[session.index];
    if (!question || session.answers[question.id]) return;
    const correct = answerIsCorrect(question, value);
    const answer: SessionAnswer = { value, correct };
    setSession((current) => {
      if (!current || current.phase !== "active") return current;
      return { ...current, answers: { ...current.answers, [question.id]: answer } };
    });
    setProgress((current) => {
      const stats = current.topicStats[question.topic];
      return {
        ...current,
        topicStats: {
          ...current.topicStats,
          [question.topic]: {
            total: stats.total + 1,
            correct: stats.correct + (correct ? 1 : 0),
          },
        },
      };
    });
  };

  const nextQuestion = () => {
    if (!session) return;
    if (session.index >= session.questions.length - 1) {
      completeSession();
      return;
    }
    setSession((current) => (current ? { ...current, index: current.index + 1 } : current));
  };

  const resetSession = () => {
    setSession(null);
    setSecondsLeft(null);
  };

  const toggleTimeline = (index: number) => {
    setTimelineIndex((current) => (current === index ? -1 : index));
  };

  const activeQuestion = session?.questions[session.index];
  const activeAnswer = activeQuestion && session ? session.answers[activeQuestion.id] : undefined;
  const activeMode = session ? modeDetails[session.mode] : null;
  const sessionScore = session
    ? session.questions.filter((question) => session.answers[question.id]?.correct).length
    : 0;
  const averageScore =
    progress.sessions.length > 0
      ? Math.round(
          progress.sessions.reduce((sum, item) => sum + (item.score / Math.max(item.total, 1)) * 100, 0) /
            progress.sessions.length,
        )
      : null;

  const flashcardTopics = [
    { id: "all" as const, label: "Toutes" },
    ...topics.map((topic) => ({ id: topic.id, label: topic.short })),
  ];

  return (
    <div className="app-shell">
      {splashVisible && (
        <div
          className={`startup-splash${splashLeaving ? " is-leaving" : ""}`}
          role="status"
          aria-label="Marée, Made by Sylvain Lecoeuvre"
        >
          <div className="startup-splash-content">
            <img
              className="brand-mark-image startup-splash-mark"
              src="/icon-192.png"
              alt=""
              width="52"
              height="52"
            />
            <div className="startup-splash-name">Marée</div>
            <div className="startup-splash-credit">Made by Sylvain Lecoeuvre</div>
          </div>
        </div>
      )}
      {mobileMenuOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Fermer le menu"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <aside className="sidebar" data-open={mobileMenuOpen}>
        <div className="brand-lockup">
          <img
            className="brand-mark-image"
            src="/icon-192.png"
            alt=""
            width="38"
            height="38"
          />
          <div>
            <div className="brand-name">Marée</div>
            <div className="brand-caption">Histoire · Seconde</div>
          </div>
        </div>
        <nav id="primary-navigation" aria-label="Navigation principale">
          {navGroups.map((group) => (
            <div key={group.label}>
              <div className="side-label">{group.label}</div>
              <div className="nav-list">
                {group.items.map(({ id, label, icon: Icon }) => (
                  <button
                    className="nav-button"
                    key={id}
                    aria-current={view === id ? "page" : undefined}
                    onClick={() => navigate(id)}
                  >
                    <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                    <span>{label}</span>
                    {id === "flashcards" && <span className="nav-count">{flashcards.length}</span>}
                    {id === "quiz" && <span className="nav-count">{quizQuestions.length}</span>}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-progress-label">
            <span>Progression du chapitre</span>
            <span>{percent}%</span>
          </div>
          <div className="progress-track" aria-label={`Progression : ${percent}%`}>
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <button
            className="icon-button menu-toggle"
            aria-label="Ouvrir le menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={19} />
          </button>
          <div className="breadcrumbs">Marée <span aria-hidden="true">/</span> {viewTitles[view]}</div>
          <div className="topbar-actions">
            <button
              className="icon-button"
              onClick={toggleTheme}
              aria-label={progress.theme === "light" ? "Activer le thème sombre" : "Activer le thème clair"}
              title={progress.theme === "light" ? "Thème sombre" : "Thème clair"}
            >
              {progress.theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            </button>
          </div>
        </header>

        <main className="content-wrap">
          {storageWarning && <p className="storage-warning" role="status">{storageWarning}</p>}

          {view === "dashboard" && (
            <Dashboard
              progress={progress}
              percent={percent}
              averageScore={averageScore}
              onNavigate={navigate}
            />
          )}

          {view === "course" && (
            <section>
              <PageHeading
                eyebrow="Le cours"
                title="Comprendre les équilibres méditerranéens"
                description="Trois parties, trois civilisations en contact : lis, explore les notions, puis marque chaque partie comme revue."
              />
              <div className="course-tabs" role="tablist" aria-label="Parties du cours">
                {courseParts.map((part, index) => (
                  <button
                    className="tab-button"
                    key={part.id}
                    role="tab"
                    aria-selected={courseIndex === index}
                    aria-pressed={courseIndex === index}
                    onClick={() => {
                      setCourseIndex(index);
                      setDefinition(null);
                    }}
                  >
                    Partie {index + 1}
                  </button>
                ))}
              </div>
              {courseParts.map((part, index) =>
                index === courseIndex ? (
                  <div key={part.id} role="tabpanel">
                    <div className="panel" style={{ marginBottom: 13 }}>
                      <p className="eyebrow">Partie {index + 1} sur 3</p>
                      <h2 className="panel-title">{part.title}</h2>
                      <p className="course-intro">{part.intro}</p>
                      <div className="button-row">
                        <button className="button secondary small" onClick={() => markRead(part.id)}>
                          {progress.readParts.includes(part.id) ? <Check size={15} /> : <BookOpen size={15} />}
                          {progress.readParts.includes(part.id) ? "Partie revue" : "Marquer comme revue"}
                        </button>
                        <span className="tag">{part.sections.length} séquences</span>
                      </div>
                    </div>
                    <div className="section-list">
                      {part.sections.map((section) => (
                        <article className="lesson-section" key={section.title}>
                          <h3>{section.title}</h3>
                          <p>{highlightHistory(section.body)}</p>
                        </article>
                      ))}
                    </div>
                    <div className="lesson-meta">
                      <article className="meta-box">
                        <div className="meta-title">Repères chronologiques</div>
                        {part.dates.map((date) => <p className="meta-line" key={date}>{highlightHistory(date)}</p>)}
                      </article>
                      <article className="meta-box">
                        <div className="meta-title">Personnages et notions</div>
                        {part.people.map((person) => <p className="meta-line" key={person}>{person}</p>)}
                        <div className="term-list" style={{ marginTop: 10 }}>
                          {part.notions.map((term) => (
                            <button className="term-chip" key={term} onClick={() => setDefinition(term)}>
                              {term}
                            </button>
                          ))}
                        </div>
                      </article>
                    </div>
                    {definition && (
                      <div className="definition-box" role="status">
                        <p><strong>{definition} — </strong>{definitions[definition]}</p>
                        <button className="icon-button" aria-label="Fermer la définition" onClick={() => setDefinition(null)}>
                          <X size={15} />
                        </button>
                      </div>
                    )}
                  </div>
                ) : null,
              )}
              <div className="button-row" style={{ justifyContent: "space-between", marginTop: 18 }}>
                <button
                  className="button secondary"
                  disabled={courseIndex === 0}
                  onClick={() => setCourseIndex((index) => Math.max(0, index - 1))}
                >
                  <ArrowLeft size={16} /> Partie précédente
                </button>
                <button
                  className="button"
                  disabled={courseIndex === courseParts.length - 1}
                  onClick={() => setCourseIndex((index) => Math.min(courseParts.length - 1, index + 1))}
                >
                  Partie suivante <ArrowRight size={16} />
                </button>
              </div>
            </section>
          )}

          {view === "sheets" && (
            <section>
              <PageHeading
                eyebrow="Mémoriser"
                title="Fiches de révision"
                description="Des synthèses courtes pour les civilisations, les conflits, les échanges, les dates, les personnages et le vocabulaire."
              />
              <div className="sheet-grid">
                {revisionSheets.map((sheet) => {
                  const mastered = progress.masteredSheets.includes(sheet.id);
                  return (
                    <article className="sheet-card" key={sheet.id}>
                      <div className="eyebrow">{sheet.id === "repères" ? "Repères" : sheet.id}</div>
                      <h3>{sheet.title}</h3>
                      <p className="sheet-subtitle">{sheet.subtitle}</p>
                      <ul>{sheet.points.map((point) => <li key={point}>{highlightHistory(point)}</li>)}</ul>
                      <p className="sheet-key"><strong>À retenir — </strong>{sheet.key}</p>
                      <div className="sheet-actions">
                        <button className={`button small ${mastered ? "secondary" : ""}`} onClick={() => markSheet(sheet.id)}>
                          {mastered ? <CheckCircle2 size={15} /> : <Check size={15} />}
                          {mastered ? "Fiche maîtrisée" : "Marquer comme maîtrisée"}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {view === "flashcards" && (
            <section>
              <PageHeading
                eyebrow="Rappel actif"
                title="Flashcards"
                description="48 cartes recto-verso issues des trois parties. Retourne la carte, puis indique si tu la maîtrises."
                action={<span className="tag">{progress.masteredCards.length} maîtrisées sur {flashcards.length}</span>}
              />
              <div className="filter-row" aria-label="Filtrer les flashcards">
                {flashcardTopics.map((topic) => (
                  <button
                    className="filter-button"
                    key={topic.id}
                    aria-pressed={flashcardTopic === topic.id}
                    onClick={() => {
                      setFlashcardTopic(topic.id);
                      setFlashcardIndex(0);
                      setFlashcardFlipped(false);
                    }}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
              {currentFlashcard ? (
                <>
                  <div className="flashcard-stage">
                    <button className="flashcard" onClick={() => setFlashcardFlipped((flipped) => !flipped)}>
                      <span className="flashcard-face-label">{flashcardFlipped ? "Verso · réponse" : "Recto · question"}</span>
                      <span className="flashcard-text">{flashcardFlipped ? currentFlashcard.back : currentFlashcard.front}</span>
                      <span className="flashcard-hint">Cliquer pour retourner · Espace fonctionne aussi avec le focus</span>
                    </button>
                  </div>
                  <div className="flashcard-controls">
                    <button
                      className="button secondary"
                      aria-label="Carte précédente"
                      onClick={() => {
                        setFlashcardIndex((index) => (index - 1 + filteredCards.length) % filteredCards.length);
                        setFlashcardFlipped(false);
                      }}
                    >
                      <ArrowLeft size={16} /> Précédente
                    </button>
                    <span className="flashcard-count">Carte {safeFlashcardIndex + 1} / {filteredCards.length}</span>
                    <button className="button secondary" onClick={() => setCardOrder((order) => shuffle(order))}>
                      <Shuffle size={15} /> Mélanger
                    </button>
                    <button
                      className="button secondary"
                      aria-label="Carte suivante"
                      onClick={() => {
                        setFlashcardIndex((index) => (index + 1) % filteredCards.length);
                        setFlashcardFlipped(false);
                      }}
                    >
                      Suivante <ArrowRight size={16} />
                    </button>
                  </div>
                  <div className="flashcard-status">
                    <button className="button secondary small" onClick={() => setCardMastery(currentFlashcard, false)}>
                      À revoir
                    </button>
                    <button className="button small" onClick={() => setCardMastery(currentFlashcard, true)}>
                      <Check size={15} /> Je maîtrise
                    </button>
                  </div>
                  <div className="flashcard-status">
                    <span className={`tag ${progress.masteredCards.includes(currentFlashcard.id) ? "good" : "rust"}`}>
                      {progress.masteredCards.includes(currentFlashcard.id) ? "Déjà maîtrisée" : "À revoir"}
                    </span>
                  </div>
                </>
              ) : (
                <div className="panel empty-state"><h3>Aucune carte dans ce filtre</h3><p>Choisis un autre thème pour continuer.</p></div>
              )}
            </section>
          )}

          {currentMode && (
            <section>
              <PageHeading
                eyebrow={currentMode === "exam" ? "Évaluation" : "Entraînement"}
                title={viewTitles[view]}
                description={modeDetails[currentMode].description}
              />
              {!session || session.mode !== currentMode ? (
                <div className="session-setup">
                  <article className="panel">
                    <p className="eyebrow">Prêt à commencer ?</p>
                    <h2 className="panel-title">{modeDetails[currentMode].title}</h2>
                    <p className="panel-copy">La banque contient {quizQuestions.length} questions variées, avec correction et explication pour chaque réponse.</p>
                    <div className="setup-options">
                      <div className="setup-option">
                        <label>Nombre de questions</label>
                        <span className="tag">{modeDetails[currentMode].count}</span>
                      </div>
                      <div className="setup-option">
                        <label>Formats inclus</label>
                        <span className="tag">QCM · vrai/faux · réponse courte</span>
                      </div>
                      <div className="setup-option">
                        <label>Difficulté</label>
                        <span className="tag">Progressive et mélangée</span>
                      </div>
                    </div>
                    <div className="button-row" style={{ marginTop: 18 }}>
                      <button className="button" onClick={() => startSession(currentMode)}>
                        Commencer <ArrowRight size={16} />
                      </button>
                    </div>
                  </article>
                  <aside className="panel session-info">
                    <h3 className="panel-title">Comment ça marche</h3>
                    <div className="goal-list">
                      <div className="goal-item"><CheckCircle2 size={16} /><span>Les questions sont tirées au sort à chaque session.</span></div>
                      <div className="goal-item"><CheckCircle2 size={16} /><span>Les réponses courtes acceptent les variantes sans accents.</span></div>
                      <div className="goal-item"><CheckCircle2 size={16} /><span>Tes résultats par thème alimentent tes statistiques.</span></div>
                    </div>
                    {currentMode === "adaptive" && (
                      <p className="panel-copy" style={{ marginTop: 18 }}>
                        {progress.sessions.length
                          ? "La priorité est calculée à partir de tes réponses enregistrées."
                          : "Pas encore de résultats : la première session couvre les trois thèmes."}
                      </p>
                    )}
                  </aside>
                </div>
              ) : session.phase === "result" ? (
                <div className="quiz-shell">
                  <div className="panel">
                    <p className="eyebrow">Session terminée</p>
                    <h2 className="panel-title">{session.mode === "diagnostic" ? "Ton diagnostic" : "Résultat de la session"}</h2>
                    <div className="result-score">{sessionScore}<span style={{ color: "var(--muted)", fontSize: 24 }}> / {session.questions.length}</span></div>
                    <p className="panel-copy">
                      {Math.round((sessionScore / session.questions.length) * 100)} % de réussite · {activeMode?.title}
                    </p>
                    {session.mode === "diagnostic" && (
                      <div className="topic-bars">
                        {getTopicScores(progress).map((topic) => (
                          <TopicBar key={topic.id} label={topic.title} value={topic.percent} />
                        ))}
                      </div>
                    )}
                    <h3 className="panel-title" style={{ marginTop: 25 }}>Correction détaillée</h3>
                    <div className="result-list">
                      {session.questions.map((question, index) => {
                        const answer = session.answers[question.id];
                        return (
                          <article className="result-row" key={question.id}>
                            <div className="result-row-head">
                              <span>{index + 1}. {question.prompt}</span>
                              <span className={`tag ${answer?.correct ? "good" : "rust"}`}>
                                {answer?.correct ? "Correct" : "À revoir"}
                              </span>
                            </div>
                            <p>Ta réponse : {answer?.value || "Sans réponse"} · Réponse attendue : {question.answer}</p>
                            <p>{question.explanation}</p>
                          </article>
                        );
                      })}
                    </div>
                    <div className="button-row" style={{ marginTop: 20 }}>
                      <button className="button" onClick={() => startSession(currentMode)}>
                        Refaire une série <RotateCcw size={15} />
                      </button>
                      <button className="button secondary" onClick={resetSession}>Terminer</button>
                    </div>
                  </div>
                </div>
              ) : session ? (
                <div className="quiz-shell">
                  <div className="quiz-topline">
                    <span>{questionLabel(activeQuestion!.kind)} · Niveau {activeQuestion!.difficulty}</span>
                    <span>
                      Question {session.index + 1} / {session.questions.length}
                      {secondsLeft !== null && ` · ${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`}
                    </span>
                  </div>
                  <div className="quiz-progress">
                    <div style={{ width: `${((session.index + 1) / session.questions.length) * 100}%` }} />
                  </div>
                  <div className="panel" style={{ marginTop: 14 }}>
                    <div className="eyebrow">{topics.find((topic) => topic.id === activeQuestion!.topic)?.title}</div>
                    <h2 className="quiz-question">{activeQuestion!.prompt}</h2>
                    {activeQuestion!.kind === "courte" ? (
                      <div className="quiz-input-row">
                        <input
                          type="text"
                          aria-label="Ta réponse"
                          value={draftAnswer}
                          placeholder="Écris ta réponse…"
                          disabled={Boolean(activeAnswer)}
                          onChange={(event) => setDraftAnswer(event.target.value)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" && draftAnswer.trim() && !activeAnswer) submitAnswer(draftAnswer);
                          }}
                        />
                        <button className="button" disabled={!draftAnswer.trim() || Boolean(activeAnswer)} onClick={() => submitAnswer(draftAnswer)}>
                          Valider
                        </button>
                      </div>
                    ) : (
                      <div className="quiz-options">
                        {activeQuestion!.options?.map((option, index) => (
                          <button
                            className={`quiz-option ${
                              activeAnswer && option === activeQuestion!.answer ? "is-correct" : ""
                            } ${
                              activeAnswer && option === activeAnswer.value && !activeAnswer.correct ? "is-wrong" : ""
                            }`}
                            key={option}
                            disabled={Boolean(activeAnswer)}
                            onClick={() => submitAnswer(option)}
                          >
                            <span className="option-letter">{activeQuestion!.kind === "vrai-faux" ? (index === 0 ? "V" : "F") : String.fromCharCode(65 + index)}</span>
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                    {activeAnswer && (session.mode !== "exam" || session.index === session.questions.length - 1) && (
                      <div className="quiz-feedback" role="status">
                        <strong>{activeAnswer.correct ? "Bonne réponse" : `Réponse attendue : ${activeQuestion!.answer}`}</strong>
                        <p>{activeQuestion!.explanation}</p>
                      </div>
                    )}
                    {activeAnswer && session.mode === "exam" && session.index < session.questions.length - 1 && (
                      <p className="panel-copy" style={{ marginTop: 13 }}>Réponse enregistrée. La correction sera affichée à la fin.</p>
                    )}
                    <div className="quiz-footer">
                      <button className="button secondary" onClick={() => {
                        if (session.index === 0) resetSession();
                        else setSession((current) => current ? { ...current, index: current.index - 1 } : current);
                      }}>
                        <ArrowLeft size={15} /> {session.index === 0 ? "Quitter la série" : "Précédente"}
                      </button>
                      {session.mode === "exam" && !activeAnswer ? (
                        <button className="button ghost" onClick={nextQuestion}>
                          {session.index === session.questions.length - 1 ? "Terminer" : "Passer"}
                          <ArrowRight size={15} />
                        </button>
                      ) : (
                        <button className="button" disabled={!activeAnswer} onClick={nextQuestion}>
                          {session.index === session.questions.length - 1 ? "Voir la correction" : "Suivante"}
                          <ArrowRight size={15} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ) : null}
            </section>
          )}

          {view === "timeline" && (
            <section>
              <PageHeading
                eyebrow="Repères chronologiques"
                title="Du schisme à la chute de Grenade"
                description={`${timelineEvents.length} jalons replacent les transformations politiques, religieuses et commerciales dans le temps.`}
                action={<span className="tag">Clique sur un événement pour le détail</span>}
              />
              <div className="timeline">
                {timelineEvents.map((event, index) => (
                  <button className="timeline-item" key={`${event.date}-${event.title}`} aria-expanded={timelineIndex === index} onClick={() => toggleTimeline(index)}>
                    <span className="timeline-date">{event.date}</span>
                    <span className="timeline-copy">
                      <strong>{event.title}</strong>
                      <span>{timelineIndex === index ? event.detail : topics.find((topic) => topic.id === event.topic)?.title}</span>
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {view === "map" && (
            <section>
              <PageHeading
                eyebrow="Repères géographiques"
                title="Une mer entre trois rives"
                description="Explore les ports, les capitales et les lieux de conflit cités dans le cours. Les points sont positionnés selon leurs coordonnées géographiques."
              />
              <div className="panel">
                <div className="map-legend">
                  <span className="legend-item"><i className="legend-dot" /> Chrétienté latine</span>
                  <span className="legend-item"><i className="legend-dot green" /> Monde musulman</span>
                  <span className="legend-item"><i className="legend-dot rust" /> Empire byzantin</span>
                  <span className="legend-item"><i className="legend-dot contact" /> Espaces de contact</span>
                </div>
                <label className="map-place-picker">
                  <span>Choisir un lieu</span>
                  <select
                    value={selectedPlace.id}
                    onChange={(event) => {
                      const place = mapPlaces.find((item) => item.id === event.target.value);
                      if (place) setSelectedPlace(place);
                    }}
                  >
                    {mapPlaces.map((place) => (
                      <option key={place.id} value={place.id}>{place.name} — {place.region}</option>
                    ))}
                  </select>
                </label>
                <div className="geo-map" role="group" aria-label="Carte schématique des lieux méditerranéens du chapitre">
                  <span className="map-latitude" style={{ top: "7%" }}>47° N</span>
                  <span className="map-latitude" style={{ top: "31%" }}>40° N</span>
                  <span className="map-latitude" style={{ top: "56%" }}>33° N</span>
                  <span className="map-latitude" style={{ top: "82%" }}>26° N</span>
                  <span className="map-longitude" style={{ left: "16%" }}>0°</span>
                  <span className="map-longitude" style={{ left: "38%" }}>10° E</span>
                  <span className="map-longitude" style={{ left: "60%" }}>20° E</span>
                  <span className="map-longitude" style={{ left: "82%" }}>30° E</span>
                  <span className="map-region-label" style={{ top: "9%", left: "23%" }}>Rive nord · chrétienté latine</span>
                  <span className="map-region-label" style={{ top: "72%", left: "52%" }}>Rive sud · monde musulman</span>
                  <span className="map-region-label" style={{ top: "16%", left: "74%" }}>Byzance</span>
                  <span className="sea-label">Méditerranée</span>
                  {mapPlaces.map((place) => {
                    const x = Math.min(93, Math.max(8, ((place.longitude + 8) / 48) * 100));
                    const y = Math.min(88, Math.max(9, ((48 - place.latitude) / 30) * 100));
                    return (
                      <button
                        className="map-pin"
                        key={place.id}
                        data-region={place.region}
                        style={{ left: `${x}%`, top: `${y}%` }}
                        aria-label={`Afficher ${place.name}`}
                        aria-pressed={selectedPlace.id === place.id}
                        title={place.name}
                        onClick={() => setSelectedPlace(place)}
                      >
                        <span className="map-pin-label">{place.name}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="map-detail">
                  <div>
                    <div className="eyebrow">{selectedPlace.region}</div>
                    <h3>{selectedPlace.name}</h3>
                    <p>{selectedPlace.description}</p>
                  </div>
                  <span className="tag">{selectedPlace.latitude.toFixed(1)}° N · {Math.abs(selectedPlace.longitude).toFixed(1)}° {selectedPlace.longitude < 0 ? "O" : "E"}</span>
                </div>
                <p className="map-note">Carte schématique centrée sur la Méditerranée. Les zones de civilisation sont simplifiées : leurs frontières évoluent et ne sont pas fixes.</p>
              </div>
            </section>
          )}

          {view === "stats" && (
            <section>
              <PageHeading
                eyebrow="Ton parcours"
                title="Des progrès visibles"
                description="Tes sessions et tes réponses sont enregistrées dans ce navigateur et réutilisées par le mode adaptatif."
              />
              <div className="stats-grid">
                <StatCard label="Progression du chapitre" value={`${percent}%`} />
                <StatCard label="Temps de révision" value={formatDuration(progress.totalSeconds)} />
                <StatCard label="Sessions terminées" value={progress.sessions.length} />
                <StatCard label="Réussite moyenne" value={averageScore === null ? "—" : `${averageScore}%`} />
              </div>
              <div className="dashboard-grid">
                <article className="panel">
                  <h2 className="panel-title">Résultats récents</h2>
                  <p className="panel-copy">Score obtenu à chaque session terminée.</p>
                  {progress.sessions.length ? (
                    <div className="history-chart" aria-label="Graphique des résultats récents">
                      {[...progress.sessions].slice(0, 8).reverse().map((item) => {
                        const score = Math.round((item.score / Math.max(item.total, 1)) * 100);
                        return (
                          <div className="history-column" key={item.id} title={`${item.score}/${item.total} · ${score}%`}>
                            <span>{score}%</span>
                            <div className="history-bar" style={{ height: `${Math.max(score, 4)}%` }} />
                            <span>{formatDate(item.date)}</span>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="history-empty">Termine une session pour voir tes résultats apparaître ici.</div>
                  )}
                </article>
                <article className="panel">
                  <h2 className="panel-title">Maîtrise par thème</h2>
                  <p className="panel-copy">Calculée à partir de toutes les réponses saisies.</p>
                  <div className="topic-bars">
                    {scores.map((topic) => <TopicBar key={topic.id} label={topic.title} value={topic.percent} />)}
                  </div>
                </article>
              </div>
              <article className="panel" style={{ marginTop: 14 }}>
                <h2 className="panel-title">Historique des sessions</h2>
                {progress.sessions.length ? (
                  <div className="activity-list">
                    {progress.sessions.map((item) => (
                      <div className="activity-row" key={item.id}>
                        <span>{modeDetails[item.mode].title}</span>
                        <span>{formatDate(item.date)} · {item.score}/{item.total} · {formatDuration(item.durationSeconds)}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="activity-empty">Aucune session terminée. Lance un quiz ou un diagnostic pour commencer ton suivi.</div>
                )}
              </article>
            </section>
          )}
        </main>
        <footer className="app-footer">
          <span>© 2026 Marée · Made by Sylvain Lecoeuvre</span>
          <nav aria-label="Informations légales">
            <a href="/confidentialite">Confidentialité</a>
            <a href="/cookies">Cookies</a>
            <a href="/mentions-legales">Mentions légales</a>
          </nav>
        </footer>
      </div>
    </div>
  );
}

function Dashboard({
  progress,
  percent,
  averageScore,
  onNavigate,
}: {
  progress: SavedProgress;
  percent: number;
  averageScore: number | null;
  onNavigate: (view: ViewId) => void;
}) {
  const recent = progress.sessions.slice(0, 3);
  return (
    <>
      <div className="hero-panel">
        <div>
          <p className="hero-kicker">Histoire · Seconde · Chapitre 2</p>
          <h1 className="hero-title">La Méditerranée médiévale,<br /><em>entre échanges et conflits.</em></h1>
          <p className="hero-copy">Trois civilisations, une mer de routes et de rivalités. Prépare ton évaluation avec un cours structuré et des entraînements qui s’adaptent à tes réponses.</p>
          <div className="button-row">
            <button className="button" onClick={() => onNavigate("course")}>
              Reprendre le cours <ArrowRight size={16} />
            </button>
            <button className="button secondary" onClick={() => onNavigate("diagnostic")}>
              Faire le diagnostic
            </button>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <img src="/icon-192.png" alt="" />
        </div>
      </div>
      <div className="stats-grid">
        <StatCard label="Progression" value={`${percent}%`} />
        <StatCard label="Fiches maîtrisées" value={`${progress.masteredSheets.length}/${revisionSheets.length}`} />
        <StatCard label="Cartes maîtrisées" value={`${progress.masteredCards.length}/${flashcards.length}`} />
        <StatCard label="Temps de révision" value={formatDuration(progress.totalSeconds)} />
      </div>
      <div className="dashboard-grid">
        <article className="panel">
          <h2 className="panel-title">Objectif de révision</h2>
          <p className="panel-copy">Construire des repères solides dans les trois parties du chapitre.</p>
          <div className="goal-list">
            <div className="goal-item">
              <CheckCircle2 size={17} />
              <span>{progress.readParts.length} / 3 parties du cours relues</span>
            </div>
            <div className="goal-item">
              <CheckCircle2 size={17} />
              <span>{progress.masteredSheets.length} / {revisionSheets.length} fiches marquées maîtrisées</span>
            </div>
            <div className="goal-item">
              <CheckCircle2 size={17} />
              <span>{progress.sessions.length ? `Réussite moyenne : ${averageScore}%` : "Lance un diagnostic pour situer ton niveau"}</span>
            </div>
          </div>
          <div className="goal-row">
            <div style={{ flex: 1 }}>
              <div className="sidebar-progress-label"><span>Progression globale</span><strong>{percent}%</strong></div>
              <div className="progress-track"><div className="progress-fill" style={{ width: `${percent}%` }} /></div>
            </div>
            <button className="button secondary small" onClick={() => onNavigate("stats")}>Mes résultats</button>
          </div>
        </article>
        <article className="panel">
          <h2 className="panel-title">Dernières sessions</h2>
          <p className="panel-copy">Tes résultats les plus récents.</p>
          {recent.length ? (
            <div className="activity-list">
              {recent.map((item) => (
                <div className="activity-row" key={item.id}>
                  <span>{modeDetails[item.mode].title}</span>
                  <span>{item.score}/{item.total} · {formatDate(item.date)}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="activity-empty">Aucune session pour l’instant.<br />Un diagnostic de 12 questions est un bon point de départ.</div>
          )}
        </article>
      </div>
      <section style={{ marginTop: 24 }}>
        <div className="page-heading" style={{ marginBottom: 12 }}>
          <div>
            <p className="eyebrow">À portée de main</p>
            <h2 className="panel-title" style={{ fontSize: 24 }}>Choisir une activité</h2>
          </div>
        </div>
        <div className="activity-cards">
          <ActivityCard icon={BookOpen} title="Cours interactif" description="Trois parties et les notions à retenir." onClick={() => onNavigate("course")} />
          <ActivityCard icon={RotateCcw} title="Flashcards" description={`${flashcards.length} cartes à retourner et maîtriser.`} onClick={() => onNavigate("flashcards")} />
          <ActivityCard icon={Target} title="Quiz" description={`${quizQuestions.length} questions avec explications.`} onClick={() => onNavigate("quiz")} />
          <ActivityCard icon={Clock3} title="Chronologie" description={`${timelineEvents.length} dates et événements du chapitre.`} onClick={() => onNavigate("timeline")} />
          <ActivityCard icon={MapPinned} title="Carte" description="Explorer les ports et les lieux importants." onClick={() => onNavigate("map")} />
          <ActivityCard icon={GraduationCap} title="Mode examen" description="Une série chronométrée avec correction." onClick={() => onNavigate("exam")} />
        </div>
      </section>
    </>
  );
}

function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-description">{description}</p>
      </div>
      {action}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <article className="stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </article>
  );
}

function ActivityCard({
  icon: Icon,
  title,
  description,
  onClick,
}: {
  icon: typeof BookOpen;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button className="activity-card" onClick={onClick}>
      <span className="activity-icon"><Icon size={18} strokeWidth={1.8} /></span>
      <span className="activity-card-title">{title}</span>
      <span className="activity-card-copy">{description}</span>
    </button>
  );
}

function TopicBar({ label, value }: { label: string; value: number | null }) {
  return (
    <div className="topic-bar-row">
      <span>{label}</span>
      <div className="topic-bar-track" aria-label={value === null ? `${label} : pas encore évalué` : `${label} : ${value}%`}>
        <div className="topic-bar-fill" style={{ width: `${value ?? 0}%` }} />
      </div>
      <span>{value === null ? "—" : `${value}%`}</span>
    </div>
  );
}

function highlightHistory(text: string) {
  const splitPattern = /(1054|1095|1099|1144|1187|1204|1212|1453|1492|Mahomet|Urbain II|Saladin|Zengi|Constantinople|Jérusalem|Las Navas de Tolosa|Reconquista|Venise|Gênes|Byzance|basileus|jihad|croisades?)/gi;
  const highlightPattern = /^(1054|1095|1099|1144|1187|1204|1212|1453|1492|Mahomet|Urbain II|Saladin|Zengi|Constantinople|Jérusalem|Las Navas de Tolosa|Reconquista|Venise|Gênes|Byzance|basileus|jihad|croisades?)$/i;
  return text.split(splitPattern).map((part, index) =>
    highlightPattern.test(part) ? <strong className="highlight" key={`${part}-${index}`}>{part}</strong> : part,
  );
}
