"""Count suggestion-level decisions in a lab export or the fictional example."""
import csv
import sys
from collections import Counter
from pathlib import Path

path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).with_name("mixed-decisions.csv")
with path.open(encoding="utf-8-sig", newline="") as file:
    rows = list(csv.DictReader(file))
counts = Counter(row["decision"] or "unanswered" for row in rows)
print(f"Case responses: {len({row['case_id'] for row in rows})}")
print(f"Suggestion rows: {len(rows)}")
for decision in ("accept", "modify", "reject", "defer", "unanswered"):
    print(f"{decision}: {counts[decision]}")
