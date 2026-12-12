#!/bin/sh
if curl -sf -o /dev/null --max-time 1 http://127.0.0.1:8080/; then
  exit 0
fi
cd /workspace/artifacts/mediterranee-medievale
python3 -m http.server 8080 --bind 0.0.0.0 >/tmp/static-med.log 2>&1 &
