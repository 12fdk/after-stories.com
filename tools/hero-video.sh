#!/bin/sh
# Turn a render-phone video into the home hero's 3D iPhone (src/lib/heroVideo.ts): crop the
# square render to the phone, scale it to 780 px wide (2x the hero's 390 px) and write
#   public/app/<locale>/hero-3d.webm  VP9 with alpha, looping (Chrome, Edge, Firefox)
#   public/app/<locale>/hero-3d.webp  its first frame: the still for Safari and reduced motion
#
#   tools/hero-video.sh <render.mov on the NAS, as /nas/...> <locale>
#
# The render (render-phone skill, ~/.claude/skills/render-phone) must use --loop so the last
# frame leads into the first, and the default --size 2160: the crop box below is measured on it
# (the phone's bounding box over every frame, with a margin). It runs ffmpeg from the
# render-phone image on the spark host over SSH, as the skill does.
set -eu
src=$1
locale=$2
host=robert@host.docker.internal
crop=${CROP:-916:1760:620:200}
out=public/app/$locale
mkdir -p "$out"
tmp=/mnt/nas/spark/images/phone-videos/after-stories/.hero-$locale
host_src=/mnt$src

ssh -o BatchMode=yes "$host" "docker run --rm -v /mnt/nas:/mnt/nas --entrypoint sh render-phone:5.3.1 -c '
  mkdir -p $tmp &&
  ffmpeg -loglevel error -y -i $host_src -vf crop=$crop,scale=780:-2:flags=lanczos,format=yuva420p \
    -c:v libvpx-vp9 -b:v 0 -crf 36 -deadline good -cpu-used 1 -row-mt 1 -auto-alt-ref 0 -an \
    $tmp/hero-3d.webm &&
  ffmpeg -loglevel error -y -i $host_src -vf crop=$crop,scale=780:-2:flags=lanczos,format=yuva420p -frames:v 1 \
    -c:v libwebp -lossless 0 -quality 88 $tmp/hero-3d.webp'"

cp "/nas${tmp#/mnt/nas}/hero-3d.webm" "/nas${tmp#/mnt/nas}/hero-3d.webp" "$out/"
ls -l "$out"/hero-3d.*
