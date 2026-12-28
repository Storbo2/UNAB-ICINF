#!/usr/bin/env python3
"""Convert tabular UNAB academic-program PDFs into JSON plus an audit report.

Install pdfplumber first. The script carries incomplete table rows between
pages and records every row that cannot be interpreted for manual review.
"""
from __future__ import annotations
import argparse, json, re
from collections import Counter
from datetime import date
from pathlib import Path
import pdfplumber

DAY={"LU":1,"MA":2,"MI":3,"JU":4,"VI":5,"SA":6,"DO":7}
SLOT=re.compile(r"\b(LU|MA|MI|JU|VI|SA|DO)\s+(\d{1,2}:\d{2})\s+A\s+(\d{1,2}:\d{2})(?:\s+([^;]*?))?(?=\s*;|$)",re.I)
def clean(x): return re.sub(r"\s+"," ",x or "").strip()
def is_nrc(x): return bool(re.fullmatch(r"\s*\d{4,6}\s*", re.sub(r"\s+","",x or "")))
def parse(pdf:Path,semester:str):
    source_rows=[]; problems=[]; pages=0; reconstructed=0; current=None
    with pdfplumber.open(pdf) as doc:
      pages=len(doc.pages)
      for page_no,page in enumerate(doc.pages,1):
       tables=page.extract_tables() or []
       for table in tables:
        for raw in table:
         if not raw: continue
         cells=[clean(v) for v in raw]
         if len(cells)<10 or any("NRC" in c.upper() and "TITULO" in c.upper() for c in cells): continue
         first=re.sub(r"\s+","",cells[0])
         if is_nrc(first):
          if current:
           source_rows.append(current)
          current={"cells":cells[:10],"pages":[page_no]}
         elif current and not first:
          for i,value in enumerate(cells[:10]):
           if value: current["cells"][i]=clean(current["cells"][i]+" "+value)
          if page_no not in current["pages"]:
           reconstructed+=1;current["pages"].append(page_no)
         elif first:
          problems.append({"kind":"unattached_row","page":page_no,"text":" | ".join(cells)[:300]})
       # current intentionally remains alive across page boundaries
    if current: source_rows.append(current)
    activities=[]
    for item in source_rows:
      c=item["cells"]
      nrc=re.sub(r"\D","",c[0]); activity,code,section,title=c[2],c[3],c[4],c[5]
      if not (nrc and code and section and title):
       problems.append({"kind":"incomplete_record","page":item["pages"],"cells":c});continue
      blocks=[]
      for day,start,end,room in SLOT.findall(c[8]):
       blocks.append({"day":DAY[day.upper()],"start":start.zfill(5),"end":end.zfill(5),"room":clean(room) or None})
      linked=[x for x in re.findall(r"\d{4,6}",c[1]) if x!=nrc]
      professors=[clean(x) for x in re.split(r"\s*/\s*",c[7]) if clean(x)]
      try: vacancies=int(re.sub(r"\D","",c[6])) if re.search(r"\d",c[6]) else None
      except ValueError: vacancies=None
      activities.append({"id":f"{semester}:{nrc}:{section}:{activity}","nrc":nrc,"courseCode":code,"courseName":title,"section":section,"activityType":activity.title(),"professors":professors,"modality":c[9].title(),"room":None,"blocks":[{k:b[k] for k in ("day","start","end")} for b in blocks],"linkedNrcs":linked,"vacancies":vacancies,"sourcePages":item["pages"],"roomsByBlock":[b["room"] for b in blocks]})
      if not blocks: problems.append({"kind":"missing_blocks","nrc":nrc,"page":item["pages"]})
    counts=Counter(a["nrc"] for a in activities)
    duplicates=[{"nrc":n,"count":count} for n,count in counts.items() if count>1]
    report={"pagesProcessed":pages,"subjects":len({a["courseCode"] for a in activities}),"uniqueNrcs":len(counts),"activities":len(activities),"timeBlocks":sum(len(a["blocks"]) for a in activities),"reconstructedAcrossPages":reconstructed,"incompleteRecords":sum(p["kind"] in ("incomplete_record","missing_blocks") for p in problems),"possibleDuplicates":duplicates,"issues":problems}
    return {"semester":semester,"updatedAt":date.today().isoformat(),"source":pdf.name,"activities":activities,"extractionReport":report}
def main():
 p=argparse.ArgumentParser();p.add_argument("--input",required=True,type=Path);p.add_argument("--semester",required=True);p.add_argument("--output",type=Path);a=p.parse_args();out=a.output or Path("public/data")/f"{a.semester}.json";payload=parse(a.input,a.semester);out.parent.mkdir(parents=True,exist_ok=True);out.write_text(json.dumps(payload,ensure_ascii=False,indent=2)+"\n",encoding="utf-8");report=out.with_suffix(".report.json");report.write_text(json.dumps(payload["extractionReport"],ensure_ascii=False,indent=2)+"\n",encoding="utf-8");print(json.dumps(payload["extractionReport"],ensure_ascii=False,indent=2));
 if payload["extractionReport"]["incompleteRecords"]:raise SystemExit("Extracción incompleta: revisa el informe.")
if __name__=="__main__":main()
