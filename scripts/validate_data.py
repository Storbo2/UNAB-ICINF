#!/usr/bin/env python3
"""Validate semester JSON files using only the Python standard library."""
import json,re,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
TIME=re.compile(r"^(?:[01]\d|2[0-3]):[0-5]\d$")
REQUIRED={"id","nrc","courseCode","courseName","section","activityType","professors","modality","room","blocks","linkedNrcs","vacancies"}
def validate_file(path:Path,semester:str):
 data=json.loads(path.read_text(encoding="utf-8"));errors=[]
 if data.get("semester")!=semester:errors.append("semester id mismatch")
 if not isinstance(data.get("activities"),list):return ["activities must be an array"]
 ids=set()
 for i,a in enumerate(data["activities"]):
  prefix=f"activities[{i}]"
  missing=REQUIRED-set(a)
  if missing:errors.append(f"{prefix} missing {sorted(missing)}");continue
  if a["id"] in ids:errors.append(f"duplicate activity id {a['id']}")
  ids.add(a["id"])
  if not a["nrc"] or not a["courseCode"] or not a["courseName"]:errors.append(f"{prefix} has empty identity fields")
  for j,b in enumerate(a["blocks"]):
   if b.get("day") not in range(1,8):errors.append(f"{prefix}.blocks[{j}] invalid day")
   if not TIME.fullmatch(str(b.get("start",""))) or not TIME.fullmatch(str(b.get("end",""))):errors.append(f"{prefix}.blocks[{j}] invalid HH:mm")
   elif b["start"]>=b["end"]:errors.append(f"{prefix}.blocks[{j}] end must follow start")
 return errors
def main():
 catalog=json.loads((ROOT/"public/data/semesters.json").read_text(encoding="utf-8"));errors=[]
 for item in catalog.get("semesters",[]):
  path=ROOT/"public/data"/item["file"]
  if not path.is_file():errors.append(f"missing semester file {path.name}");continue
  errors.extend(f"{path.name}: {error}" for error in validate_file(path,item["id"]))
 if errors:print("\n".join(errors),file=sys.stderr);return 1
 print(f"Validated {len(catalog.get('semesters',[]))} semester file(s).")
 return 0
if __name__=="__main__":raise SystemExit(main())
