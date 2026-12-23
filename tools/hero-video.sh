#!/bin/sh
# Turn a render-phone video into the home hero's 3D iPhone (src/lib/heroVideo.ts): crop the
# square render to the phone, scale it to 780 px wide (2x the hero's 390 px) and write
#   public/app/<locale>/hero-3d.mp4   H.264, the picture on top and its alpha below as grey: no
#                                     alpha video format plays everywhere, H.264 does, and the
#                                     page puts the two halves back together (src/lib/heroVideo.ts)
#   public/app/<locale>/hero-3d.webp  its first frame, taken from that MP4 so its colours are the
#                                     video's: the still before the video plays, and for reduced
#                                     motion
#
#   tools/hero-video.sh <render.mov on the NAS, as /nas/...> <locale> [start seconds]
#
# A loop can start anywhere, so the file starts at [start seconds] of the render and wraps the rest
# round: render-phone's loop starts halfway through the first screen, and the site wants the full
# pause before the first swipe. With --seconds S over N screens a swipe (1.1 s) is centred at
# (k - 0.5) * S / N, so the last one ends at S - S / (2N) + 0.55.
#
# The render (render-phone skill, ~/.claude/skills/render-phone) must use --loop so the last
# frame leads into the first, and the default --size 2160: the crop box below is measured on it
# (the phone's bounding box over every frame, with a margin). It runs ffmpeg from the
# render-phone image on the spark host over SSH, as the skill does.
set -eu
src=$1
locale=$2
start=${3:-0}
wrap=
[ "$start" = 0 ] || wrap="split[x][y];[x]trim=start=$start,setpts=PTS-STARTPTS[p];[y]trim=end=$start,setpts=PTS-STARTPTS[q];[p][q]concat,"
host=robert@host.docker.internal
crop=${CROP:-916:1760:620:200}
out=public/app/$locale
mkdir -p "$out"
tmp=/mnt/nas/spark/images/phone-videos/after-stories/.hero-$locale
host_src=/mnt$src

ssh -o BatchMode=yes "$host" "docker run --rm -v /mnt/nas:/mnt/nas --entrypoint sh render-phone:5.3.1 -c '
  mkdir -p $tmp &&
  ffmpeg -loglevel error -y -i $host_src \
    -filter_complex \"${wrap}crop=$crop,scale=780:-2:flags=lanczos,format=rgba,split[c][m];[c]format=rgb24[c2];[m]alphaextract,format=rgb24[a];[c2][a]vstack,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1\" \
    -c:v libx264 -crf 23 -preset slow -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart -an \
    $tmp/hero-3d.mp4 &&
  ffmpeg -loglevel error -y -i $tmp/hero-3d.mp4 -frames:v 1 \
    -filter_complex \"split[t][b];[t]crop=iw:ih/2:0:0,scale=in_color_matrix=bt709:in_range=tv,format=rgb24[c];[b]crop=iw:ih/2:0:ih/2,format=gray[a];[c][a]alphamerge\" \
    -c:v libwebp -lossless 0 -quality 90 $tmp/hero-3d.webp'"

cp "/nas${tmp#/mnt/nas}/hero-3d.mp4" "/nas${tmp#/mnt/nas}/hero-3d.webp" "$out/"
ls -l "$out"/hero-3d.*
