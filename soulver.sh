#!/usr/bin/env bash

readonly install_path="/Applications/Soulver\ 3.app"  # set this accordingly
readonly cli="${install_path}/Contents/MacOS/CLI/soulver"

# Call Soulver CLI with first argument
readonly result="$("$cli" "$1")"

# Empty result
if [[ -z "$result" ]]; then
  printf '%s\n' '{
  "items": [{
    "title": "Invalid Expression",
    "subtitle": "Double-check your query and that the path to the Soulver app is correctly configured",
    "valid": false,
    "icon": { "path": "images/alert.png" }
  }]
}'
  exit 1
fi

# Escape double-quotes and backslashes in result for safe JSON
escaped_result=$(printf '%s' "$result" \
  | sed -e 's/\\/\\\\/g' -e 's/"/\\"/g')

# Show answer as JSON
printf '%s\n' "{
  \"items\": [{
    \"title\": \"${escaped_result}\",
    \"subtitle\": \"Copy result · ⌥↩ Paste to frontmost app · ⇥ Autocomplete for reuse\",
    \"arg\": \"${escaped_result}\",
    \"autocomplete\": \"${escaped_result}\"
  }]
}"


