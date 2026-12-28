#!/bin/bash
# full render: bash engine/build.sh ep1 [seconds]     4 workers, 30 fps, then the sound and an upload version
set -e; cd "$(dirname "$0")/.."; E=$1; D=${2:-65}; B=$E/build; O=$E/third-prince-$E.mp4; mkdir -p $B; rm -f $B/seg*.mp4; P=()
for i in 0 1 2 3; do a=$(python3 -c "print(round($D*$i/4*30)/30)"); b=$(python3 -c "print(round($D*($i+1)/4*30)/30)"); node engine/render.js $E video $a $b $B/seg$i.mp4 > $B/log$i.txt 2>&1 & P+=($!); done
for p in "${P[@]}"; do wait $p; done
for i in 0 1 2 3; do echo "file 'seg$i.mp4'"; done > $B/list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $B/list.txt -i $B/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -t $D $B/master.mp4
ffmpeg -loglevel error -y -i $B/master.mp4 -vf hqdn3d=2:1.5:4:4 -c:v libx264 -preset medium -crf 19 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart $O
echo built
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration -of compact $O; ls -la $O | awk '{print $5/1e6" MB"}'
ffmpeg -hide_banner -i $O -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "^ +(I|Peak):"
ffmpeg -hide_banner -i $O -vf "scale=270:-2,blackdetect=d=0.1:pix_th=0.05,freezedetect=n=0.0002:d=0.4" -an -f null - 2>&1 | grep -oE "black_start.*|freeze_(start|end).*"
ffmpeg -loglevel error -y -i $O -vf "fps=1,scale=216:-2,tile=13x5:padding=4" -frames:v 1 $B/qa.jpg
