# Time audit with Claude Cowork (AIpreneur navy remake, 3 slides 1080x1350). Prompt text from PROMPT.md.
import re, html
from pathlib import Path
D = Path(__file__).parent
def ic(b): return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{b}</svg>'
TASKS = [("Email", ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')),
         ("Meetings", ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>')),
         ("Tasks", ic('<path d="m5 12 5 5L20 7"/>')),
         ("Research", ic('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>')),
         ("Writing", ic('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z"/>')),
         ("Planning", ic('<path d="m12 2 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>'))]
def frame(body, swipe=False):
    sw = '<div class="swipe">Swipe →</div>' if swipe else ''
    return f'<section class="slide"><div class="top"><img class="logo" src="assets/logo_white.png" alt="AIpreneur"></div>{body}{sw}</section>'
tiles = "".join(f'<div class="t{" on" if n == "Tasks" else ""}">{s}<span>{n}</span></div>' for n, s in TASKS)
lines = "".join(f'<path d="M540 0 C540 90, {x} 60, {x} 170"/>' for x in (98, 248, 398, 548, 698, 848))
S = [frame(f'''<h1>This AI system could<br><span>change how you work</span></h1>
  <div class="pill">One week</div>
  <img class="cl" src="assets/claude3d.png" alt="Claude">
  <div class="nm">Claude Cowork</div>
  <p class="tg">Let Claude watch how you work for one week</p>
  <div class="tree"><svg viewBox="0 0 1080 170" preserveAspectRatio="none">{lines}</svg></div>
  <div class="tiles">{tiles}</div>
  <p class="q"><span>Which task</span> would you hand off first?</p>''', swipe=True)]
S.append(frame('''<h2>It finds everything that’s <span>wasting your time</span>, then designs the automations that take it over</h2>
  <p class="bd">Save hours every week without changing how you work. It runs once a day as a <b>scheduled task in Cowork</b>, using the apps you already connected.</p>
  <div class="steps"><div><b>1</b>Watch for 7 days</div><div><b>2</b>Find the top 5 time-wasters</div><div><b>3</b>Get a ready fix for each</div></div>
  <div class="go"><img src="assets/claude3d.png" alt=""><p>Here’s the prompt.<br>Paste it into Claude Cowork:</p></div>
  <div class="sw2">Swipe for the prompt →</div>'''))
blocks = re.findall(r"<(\w+)>\n(.*?)\n</\1>", (D / "PROMPT.md").read_text(), re.S)
def blk(tag, txt):
    t = html.escape(txt).replace("\n", "<br>")
    t = re.sub(r"\[([^\]]+)\]", r'<mark>[\1]</mark>', t)
    cls = " hl" if tag == "goal" else ""
    return f'<div class="b{cls}"><i>&lt;{tag}&gt;</i> {t} <i>&lt;/{tag}&gt;</i></div>'
half = 7
col1 = "".join(blk(*b) for b in blocks[:half]); col2 = "".join(blk(*b) for b in blocks[half:])
S.append(frame(f'''<div class="win"><div class="bar"><span class="dots"><i></i><i></i><i></i></span><span class="fn">time-audit.md · Claude Cowork</span><span class="cp">Copy prompt</span></div>
  <div class="code"><div>{col1}</div><div>{col2}</div></div>
  <div class="ft"><span>watch · find · fix · get hours back</span><span>Edit the [brackets] first</span></div></div>'''))
CSS = (D / "style.css").read_text()
(D / "carousel.html").write_text(f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Time Audit</title><style>{CSS}</style></head><body>{"".join(S)}</body></html>')
print("ok", len(S), len(blocks))
