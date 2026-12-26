#!/bin/sh
# Make one image with OpenAI's model through Codex, on the user's ChatGPT sign-in.
# usage: codex_image.sh "<prompt>" <out.png> [reference images...]
set -eu
prompt=$1; out=$2; shift 2
case $out in *.png) ;; *) echo "output must end in .png" >&2; exit 1 ;; esac
[ ! -e "$out" ] || { echo "$out already exists; use a new name" >&2; exit 1; }
dir=$(cd "$(dirname "$out")" && pwd); name=$(basename "$out")
n=$#; while [ "$n" -gt 0 ]; do set -- "$@" -i "$1"; shift; n=$((n - 1)); done
codex exec --skip-git-repo-check --sandbox workspace-write -C "$dir" \
  "Use your built-in image generation tool to make exactly one image, then copy the final file into the current directory as $name. Do not use the API-key fallback, do not draw it with code, do not make variations, do not touch any other file. Any attached images are references.

$prompt" "$@" < /dev/null
[ -s "$dir/$name" ] || { echo "no image was saved" >&2; exit 1; }
