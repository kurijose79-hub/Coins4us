#!/bin/sh
# Sube un mp4 a vidIQ. Uso: ./vidiq_up.sh <archivo> '<url firmada de vidiq_video_upload>' <uploadId>
# (la url sale del "command" que devuelve vidiq_video_upload con localFile)
F="$1"; U="$2"; ID="$3"; N=$(wc -c < "$F" | tr -d ' ')
X=$(curl -q -sS -g --connect-timeout 30 -m 60 -o /dev/null -D - -X POST -H "x-goog-resumable: start" -H "x-upload-content-type: video/mp4" -H "x-upload-content-length: $N" -H "Content-Length: 0" "$U" | tr -d '\r' | grep -i '^location:' | tail -n1 | sed 's/^[^:]*: *//')
[ -n "$X" ] || { echo "FALLO_LINK $ID"; exit 1; }
W=$(curl -q -sS -g -Y 1 -y 120 -o /dev/null -w "%{http_code}" -X PUT -T "$F" "$X")
case "$W" in 200|201) echo "SUBIDO $ID";; *) echo "FALLO $ID $W"; exit 1;; esac
