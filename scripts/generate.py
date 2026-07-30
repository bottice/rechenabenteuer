#!/usr/bin/env python3
"""Validate JSON and generate student/solution LaTeX drivers."""
import argparse, json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT, BUILD = ROOT / "content", ROOT / "build"

def validate(d):
    if len(d.get("info_boxes", [])) != 2 or len(d.get("tasks", [])) != 5:
        raise ValueError("Benötigt: zwei Infotafeln und fünf Aufgaben.")
    if [t.get("number") for t in d["tasks"]] != [1, 2, 3, 4, 5]:
        raise ValueError("Aufgabennummern müssen 1 bis 5 sein.")
    for t in d["tasks"]:
        if t["kind"] == "reading":
            if len(t.get("subtasks", [])) != 2: raise ValueError("Leseaufgabe: zwei Teilaufgaben.")
            continue
        nums, result = t.get("operands", []), t.get("result")
        if any(not isinstance(n, int) or not 0 <= n <= 100 for n in nums):
            raise ValueError(f"Aufgabe {t['number']}: Zahl außerhalb 0–100.")
        if not isinstance(result, int) or not 0 <= result <= 100:
            raise ValueError(f"Aufgabe {t['number']}: Ergebnis außerhalb 0–100.")
        if t["kind"] == "subtraction" and nums[0] - nums[1] != result:
            raise ValueError(f"Aufgabe {t['number']}: falsche Subtraktion.")
        if t["kind"] == "multiplication":
            if len(nums) != 2 or any(not 1 <= n <= 10 for n in nums) or nums[0]*nums[1] != result:
                raise ValueError(f"Aufgabe {t['number']}: ungültige Multiplikation.")

def tex(s):
    rep = {"\\":r"\textbackslash{}","&":r"\&","%":r"\%","$":r"\$","#":r"\#",
           "_":r"\_","{":r"\{","}":r"\}","€":r"\texteuro{}","×":r"\(\times\)",
           "−":r"\(-\)","–":"--","ß":r"{\ss}"}
    return "".join(rep.get(c,c) for c in s)

def cmd(name, value): return rf"\newcommand{{\{name}}}{{{value}}}"

def data_tex(d, path):
    t, a, b = d["tasks"], d["info_boxes"][0], d["info_boxes"][1]
    out = [cmd("WorksheetTitle",tex(d["title"])),cmd("SceneTitle",tex(d["scene_title"])),
      cmd("InfoOneTitle",tex(a["title"])),cmd("InfoOneLines",r"\\".join(map(tex,a["lines"]))),
      cmd("InfoTwoTitle",tex(b["title"])),cmd("InfoTwoLines",r"\\".join(map(tex,b["lines"]))),
      cmd("TaskOnePrompt",tex(t[0]["prompt"])),
      cmd("TaskOneA",tex(t[0]["subtasks"][0]["text"].removeprefix("a) "))),
      cmd("TaskOneB",tex(t[0]["subtasks"][1]["text"].removeprefix("b) "))),
      cmd("TaskOneAnswerA",tex(t[0]["subtasks"][0]["answer"])),
      cmd("TaskOneAnswerB",tex(t[0]["subtasks"][1]["answer"]))]
    for word, task in zip(("Two","Three","Four","Five"),t[1:]):
        out += [cmd(f"Task{word}Prompt",tex(task["prompt"])),
                cmd(f"Task{word}Calculation",tex(task["calculation"])),
                cmd(f"Task{word}Answer",tex(task["answer"]))]
    path.write_text("\n".join(out)+"\n",encoding="utf-8")

def driver(data_path, solutions, path):
    mode = r"\solutionstrue" if solutions else r"\solutionsfalse"
    template = (ROOT/"templates"/"worksheet.tex").as_posix()
    path.write_text("\\newif\\ifsolutions\n"+mode+"\n"+
      rf"\def\WorksheetDataFile{{{data_path.as_posix()}}}"+"\n"+
      rf"\input{{{template}}}"+"\n",encoding="utf-8")

def main():
    p=argparse.ArgumentParser(); p.add_argument("--theme",default="baeckerei"); a=p.parse_args()
    d=json.loads((CONTENT/f"{a.theme}.json").read_text(encoding="utf-8")); validate(d)
    BUILD.mkdir(exist_ok=True); data=BUILD/f"{d['slug']}_data.tex"
    student=BUILD/f"{d['slug']}_arbeitsblatt.tex"; answer=BUILD/f"{d['slug']}_loesungen.tex"
    data_tex(d,data); driver(data,False,student); driver(data,True,answer)
    print("VALIDIERT:",d["title"]); print(student); print(answer)
if __name__=="__main__": main()
