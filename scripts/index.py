"""Generate index.json from the README tables, or check it with --check."""
import argparse
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--check", action="store_true")
args = parser.parse_args()
records = []
section = ""
for line in (root / "README.md").read_text(encoding="utf-8").splitlines():
    if line.startswith("## "):
        section = line[3:]
    if not line.startswith("| "):
        continue
    cells = [cell.strip() for cell in line.strip("|").split("|")]
    if section == "Playbooks" and cells[0].isdigit():
        name, path = re.fullmatch(r"\[(.+?)\]\((tips/.+?\.md)\)", cells[1]).groups()
        if not (root / path).is_file():
            raise SystemExit(f"Missing {path}")
        records.append(dict(id=cells[0], title=name, path=path, outcome=cells[2], tools=cells[3]))
    elif match := re.fullmatch(r"\[(.+?)\]\((https?://.+?)\)", cells[0]):
        name, url = match.groups()
        if section == "Datasets for AI UI generation" and (len(cells) < 3 or not cells[2]):
            raise SystemExit(f"Dataset {name!r} must include license notes in README.md")
        records.append(dict(category=section, title=name, url=url, description=cells[1]))
        if section == "Landing page & website galleries":
            records[-1].update(rating=cells[2].count("★"), best_for=cells[5])
        if section == "Datasets for AI UI generation":
            records[-1]["license_notes"] = cells[2]

keys = [row.get("id") or (row["category"], row["url"]) for row in records]
if not keys or len(set(keys)) != len(keys):
    raise SystemExit("Empty index or duplicate entry")
output = root / "index.json"
data = json.dumps(records, indent=2, ensure_ascii=False) + "\n"
if args.check:
    if not output.exists() or output.read_text(encoding="utf-8") != data:
        raise SystemExit("Regenerate index.json with python3 scripts/index.py")
else:
    output.write_text(data, encoding="utf-8")
print(f"{len(records)} entries")
