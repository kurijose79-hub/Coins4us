#!/bin/bash
# Uso: ./p1new.sh e290 e291 ...  -> ../p1/<id>.mp4 (voz Piper + música + render 3D)
cd "$(dirname "$0")"; ./setup.sh >/dev/null
python3 mkedits.py >/dev/null
python3 tts_piper.py "$@" 2>&1 | grep -v Deprecation
python3 audio_edit.py "$@"
run() { k=$1; out=../p1/$k.mp4; [ -s $out ] && { echo "skip $k"; return; }
  node render.js $k full > log_$k.txt 2>&1 || { echo "FAIL $k"; tail -3 log_$k.txt; return; }
  ffmpeg -y -loglevel error -i out/${k}_video.mp4 -i audio/$k.mp3 -i audio/${k}_bed.wav -filter_complex \
   "[1:a]apad,volume=1.6[v];[2:a]volume=0.35[m];[v][m]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]" \
   -map 0:v -map "[a]" -c:v libx264 -crf 22 -maxrate 9M -bufsize 18M -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart $out.tmp.mp4 \
   && mv $out.tmp.mp4 $out && echo "OK $k $(date +%T)"; }
Q=("$@"); for ((i=0;i<${#Q[@]};i+=3)); do for k in ${Q[@]:i:3}; do run $k & done; wait; done
