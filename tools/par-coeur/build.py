"""Construit les pages « Par cœur » à partir du modèle commun et des données de chaque matière.
Usage : python3 tools/par-coeur/build.py   (depuis la racine du dépôt)"""
import json, os
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(os.path.dirname(HERE))
tpl=open(os.path.join(HERE,'template.html'),encoding='utf-8').read()
for data,out in [('data_da.json','par-coeur-da'),('data_meteo.json','par-coeur-meteo'),('data_nav.json','par-coeur-nav')]:
    p=os.path.join(HERE,data)
    if not os.path.exists(p): continue
    d=json.load(open(p,encoding='utf-8'))
    js=json.dumps(d,ensure_ascii=False,separators=(',',':'))
    assert '</script' not in js.lower()
    html=tpl.replace('__TITLE__',d['meta']['title']).replace('__DATA__',js)
    os.makedirs(os.path.join(ROOT,out),exist_ok=True)
    open(os.path.join(ROOT,out,'index.html'),'w',encoding='utf-8').write(html)
    print(out, len(d['cards']),'cartes,',sum(1 for c in d['cards'] if c.get('n')),'chiffres,',len(d['lex']),'termes,',len(d['tables']),'tableaux')
