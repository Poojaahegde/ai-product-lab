from pathlib import Path
p=Path('template.html').read_text()
preview="""<dialog id="preview"><h2>Your interview guide</h2><p id="summary" style="white-space:pre-wrap;overflow-wrap:anywhere"></p><div class="row"><button id="back">Keep editing</button><button class="primary" id="save">Download guide ↓</button></div></dialog>"""
tests=Path('evaluate.cjs').read_text().split('\n',1)[1].replace('console.log({n,correct,baseline,accepted,wrongAccept});',"""$('results').textContent='Coach '+correct+'/'+n+' · Baseline '+baseline+'/'+n+' · '+wrongAccept+' non-story questions labeled Story.';""")
js=Path('model.js').read_text()+Path('app.js').read_text()+"\n$('bench').onclick=()=>{\n"+tests+"\n};"
Path('second-listen.html').write_text(p[:p.index('<script')]+preview+'<script>\n'+js+'</script></body></html>')
