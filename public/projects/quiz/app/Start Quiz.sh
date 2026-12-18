#!/bin/sh
cd "$(dirname "$0")" || exit 1

if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 is required to prepare the question pack. Install python3, then run this script again." >&2
  exit 1
fi

python3 - <<'PY'
import json
import os
import sys

def read_optional(rel):
    path = os.path.join(os.getcwd(), rel.replace("/", os.sep))
    if not os.path.isfile(path):
        return ""
    with open(path, "r", encoding="utf-8-sig") as handle:
        return handle.read()

questions = os.path.join("data", "questions.txt")
if not os.path.isfile(questions):
    sys.stderr.write("Missing data/questions.txt\n")
    sys.exit(1)

def js(value):
    return json.dumps(value, ensure_ascii=True)

lines = [
    "// Generated from the data folder by Start Quiz.sh. Do not edit.",
    "window.QUIZ_SOURCE = " + js(read_optional("data/questions.txt")) + ";",
    "window.TEAMS_SOURCE = " + js(read_optional("data/teams.txt")) + ";",
    "window.PRELIMS_SOURCE = " + js(read_optional("data/prelims.txt")) + ";",
    "window.QUIZ_NAME = " + js(read_optional("data/quiz_name.txt")) + ";",
    "window.QUIZ_SUBTITLE = " + js(read_optional("data/subtitle.txt")) + ";",
    "window.QUIZ_LOGO = " + js(read_optional("data/logo.txt")) + ";",
    "window.QUIZ_RULES = " + js(read_optional("data/rules.txt")) + ";",
    "",
]
with open(os.path.join("data", "pack.js"), "w", encoding="utf-8", newline="\n") as handle:
    handle.write("\n".join(lines))
PY

if [ $? -ne 0 ]; then
  echo "Could not prepare the question pack." >&2
  exit 1
fi

if ! command -v xdg-open >/dev/null 2>&1; then
  echo "xdg-open was not found. Open this file in a browser:" >&2
  printf '%s\n' "$PWD/index.html" >&2
  exit 1
fi

xdg-open "./index.html" || {
  echo "Could not open the quiz in a browser. Open this file yourself:" >&2
  printf '%s\n' "$PWD/index.html" >&2
  exit 1
}
