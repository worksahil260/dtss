import base64, re, json, os
SRC = "/tmp/claude-1000/-home-worksahilkcom02-dtss-frontend/511e21dd-bcbc-42db-ad01-24a541b4073a/scratchpad/deck/project"
order = json.load(open(f"{SRC}/deck.json"))["order"]
f = "node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2"
b64 = base64.b64encode(open(f,"rb").read()).decode()
css = open(f"{SRC}/deck.css").read()
slides = [re.sub(r'<aside>.*?</aside>','',open(f"{SRC}/slides/{s}.html").read(),flags=re.S).strip() for s in order]
doc = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
@font-face {{ font-family:"Geist"; src:url(data:font/woff2;base64,{b64}) format("woff2");
  font-weight:300 800; font-style:normal; font-display:block; }}
{css}
@page {{ size: 1280px 720px; margin: 0; }}
html,body {{ margin:0; padding:0; background:#fff; }}
section {{ position:relative; width:1920px; height:1080px; box-sizing:border-box;
  overflow:hidden; zoom:0.6666667; break-after:page; page-break-after:always; }}
section:last-child {{ break-after:auto; page-break-after:auto; }}
* {{ -webkit-print-color-adjust:exact; print-color-adjust:exact; }}
</style></head><body>
{chr(10).join(slides)}
</body></html>"""
open(".pdfbuild/deck.html","w").write(doc)
print(f"built {len(slides)} slides")
