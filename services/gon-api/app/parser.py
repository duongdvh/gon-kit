"""Dotenv parsing, key-only comparisons and validation. No interpolation."""
import re

ASSIGNMENT = re.compile(r"^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$")
KEY = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*$")
ESCAPES = {"n": "\n", "r": "\r", '"': '"', "\\": "\\"}


def parse_env(content: str) -> dict[str, str]:
    lines = content.removeprefix("\ufeff").replace("\r\n", "\n").replace("\r", "\n").split("\n")
    result: dict[str, str] = {}
    i = 0
    while i < len(lines):
        line = lines[i].lstrip()
        i += 1
        if not line or line.startswith("#"):
            continue
        match = ASSIGNMENT.fullmatch(line)
        if not match:
            raise ValueError(f"Invalid dotenv syntax at line {i}")
        key, value = match.groups()
        quote = value[:1]
        if quote in ('"', "'"):
            start = i
            raw = value[1:]
            while True:
                end = -1
                j = 0
                while j < len(raw):
                    if quote == '"' and raw[j] == "\\":
                        j += 2
                        continue
                    if raw[j] == quote:
                        end = j
                        break
                    j += 1
                if end >= 0:
                    break
                if i >= len(lines):
                    raise ValueError(f"Invalid dotenv syntax at line {start}")
                raw += "\n" + lines[i]
                i += 1
            if not re.fullmatch(r"\s*(?:#.*)?", raw[end + 1:]):
                raise ValueError(f"Invalid dotenv syntax at line {start}")
            value = raw[:end]
            if quote == '"':
                value = re.sub(r'\\([nr"\\])', lambda m: ESCAPES[m[1]], value)
        else:
            value = value.split("#", 1)[0].strip()
        result[key] = value
    return result


def diff_env(actual: dict[str, str], example: dict[str, str]) -> dict[str, list[str]]:
    return {
        "missing": sorted(example.keys() - actual.keys()),
        "extra": sorted(actual.keys() - example.keys()),
        "empty": sorted(key for key, value in actual.items() if value == ""),
    }


def validate_env(actual: dict[str, str], required_keys: list[str]) -> dict[str, bool | list[str]]:
    keys = set(required_keys)
    missing = sorted(keys - actual.keys())
    empty = sorted(key for key in keys & actual.keys() if actual[key] == "")
    return {"valid": not missing and not empty, "missing": missing, "empty": empty}


