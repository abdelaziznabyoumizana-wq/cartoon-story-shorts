#!/bin/bash
# contact sheet: bash engine/sheet.sh ep1 out.jpg "0 1.5 3" [tile]     (renders on 4 workers)
cd "$(dirname "$0")/.."; D=$(mktemp -d); T=($3); for w in 0 1 2 3; do L=(); for i in "${!T[@]}"; do ((i%4==w)) && L+=("${T[$i]}"); done; [ ${#L[@]} -gt 0 ] && node engine/render.js $1 stills "$(IFS=,; echo "${L[*]}")" $D & done; wait
montage $D/s_*.jpg -resize 450x800 -tile ${4:-8x} -geometry +4+4 "$2"; rm -r $D
