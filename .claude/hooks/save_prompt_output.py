#!/usr/bin/env python3
"""Stop hook: append the latest user prompt and Claude's response to a
per-session log file, parsed directly from the transcript JSONL.

Reads the hook input JSON from stdin (session_id, transcript_path),
finds the most recent genuine user prompt (skipping tool_result entries,
which are also recorded with type "user"), collects every assistant text
block emitted after it, and appends both to
.claude/prompt_logs/<session_id>.log. A per-session state file tracks the
last logged prompt's uuid so repeated Stop events (compaction, resume,
etc.) never duplicate an entry.
"""
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
LOG_DIR = REPO_ROOT / ".claude" / "prompt_logs"
STATE_DIR = LOG_DIR / ".state"


def extract_text(content):
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        return "\n".join(
            block.get("text", "") for block in content if block.get("type") == "text"
        ).strip()
    return ""


def load_transcript(transcript_path):
    entries = []
    with open(transcript_path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                entries.append(json.loads(line))
            except json.JSONDecodeError:
                continue
    return entries


def find_last_prompt_index(entries):
    for i in range(len(entries) - 1, -1, -1):
        entry = entries[i]
        if entry.get("type") != "user":
            continue
        content = entry.get("message", {}).get("content")
        if isinstance(content, str) and content.strip():
            return i
    return None


def main():
    try:
        hook_input = json.load(sys.stdin)
    except json.JSONDecodeError:
        return 0

    session_id = hook_input.get("session_id", "unknown")
    transcript_path = hook_input.get("transcript_path")
    if not transcript_path or not Path(transcript_path).exists():
        return 0

    entries = load_transcript(transcript_path)
    prompt_idx = find_last_prompt_index(entries)
    if prompt_idx is None:
        return 0

    prompt_entry = entries[prompt_idx]
    prompt_uuid = prompt_entry.get("uuid")
    prompt_text = prompt_entry.get("message", {}).get("content", "")

    LOG_DIR.mkdir(parents=True, exist_ok=True)
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    state_file = STATE_DIR / f"{session_id}.json"

    state = {}
    if state_file.exists():
        try:
            state = json.loads(state_file.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            state = {}

    if state.get("last_prompt_uuid") == prompt_uuid:
        return 0  # This turn was already logged.

    response_parts = [
        extract_text(entry.get("message", {}).get("content"))
        for entry in entries[prompt_idx + 1 :]
        if entry.get("type") == "assistant"
    ]
    response_text = "\n\n".join(part for part in response_parts if part).strip()

    timestamp = datetime.now(timezone.utc).isoformat(timespec="seconds")
    log_file = LOG_DIR / f"{session_id}.log"
    with open(log_file, "a", encoding="utf-8") as f:
        f.write(f"{'=' * 70}\n")
        f.write(f"[{timestamp}] PROMPT\n{'-' * 70}\n{prompt_text}\n\n")
        f.write(
            f"[{timestamp}] RESPONSE\n{'-' * 70}\n"
            f"{response_text or '(no text response)'}\n\n"
        )

    state["last_prompt_uuid"] = prompt_uuid
    state_file.write_text(json.dumps(state), encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
