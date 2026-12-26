#!/bin/bash
# full render: bash engine/build.sh ep1     4 workers, 50 fps, then join and add the sound
set -e; cd "$(dirname "$0")/.."; E=$1; D=${2:-65}; B=$E/build; mkdir -p $B; rm -f $B/seg*.mp4; P=()
for i in 0 1 2 3; do a=$(python3 -c "print(round($D*$i/4*50)/50)"); b=$(python3 -c "print(round($D*($i+1)/4*50)/50)"); node engine/render.js $E video $a $b $B/seg$i.mp4 > $B/log$i.txt 2>&1 & P+=($!); done
for p in "${P[@]}"; do wait $p; done
for i in 0 1 2 3; do echo "file 'seg$i.mp4'"; done > $B/list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $B/list.txt -i $B/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -t $D $B/master.mp4
# upload version: about 9 Mbit/s, light denoise so the film grain does not eat the bitrate
ffmpeg -loglevel error -y -i $B/master.mp4 -vf hqdn3d=2:1.5:4:4 -c:v libx264 -preset medium -crf 20 -maxrate 9M -bufsize 18M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart $E/server-zero-$E.mp4
echo built; ls -la $E/server-zero-$E.mp4
