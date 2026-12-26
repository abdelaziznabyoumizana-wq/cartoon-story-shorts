#!/bin/bash
# checks the finished file, not the source: bash engine/qa.sh ep1 sheet.jpg
cd "$(dirname "$0")/.."; F=$1/server-zero-$1.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration,pix_fmt,sample_rate -of compact "$F"; ls -la "$F" | awk '{print $5/1e6" MB"}'
ffmpeg -hide_banner -i "$F" -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "^ +(I|Peak|LRA):" & 
ffmpeg -hide_banner -i "$F" -vf "scale=270:-2,blackdetect=d=0.1:pix_th=0.06,freezedetect=n=0.0002:d=0.4" -an -f null - 2>&1 | grep -oE "black_start.*|freeze_(start|end).*" &
ffmpeg -loglevel error -y -i "$F" -vf "fps=1,scale=216:-2,tile=13x5:padding=4" -frames:v 1 "$2" & wait
