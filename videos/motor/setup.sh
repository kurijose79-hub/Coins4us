#!/bin/bash
# Prepara la fábrica después de un reinicio del contenedor (idempotente).
cd "$(dirname "$0")"
[ -d ../../node_modules/three ] || (cd ../.. && npm i --no-save --no-package-lock --silent three@0.160.0)
[ -e node_modules ] || ln -s ../../node_modules node_modules
python3 -c "import piper" 2>/dev/null || pip install -q piper-tts 2>/dev/null
mkdir -p voz audio out ../p1
V=es_MX-claude-high; U=https://huggingface.co/rhasspy/piper-voices/resolve/main/es/es_MX/claude/high/$V.onnx
[ -s voz/$V.onnx ] || { curl -sSL -o voz/$V.onnx $U && curl -sSL -o voz/$V.onnx.json $U.json; }
echo SETUP_OK
