"""Données « Par cœur Météo » (partie 2 : circulation générale et climats).
Les cartes reprennent les flashcards Météo ; les tableaux reprennent la fiche de révision partie 2."""
import json, re, os
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(os.path.dirname(HERE))
src=open(os.path.join(ROOT,'flashcards-meteo','index.html'),encoding='utf-8').read()
rows=[json.loads(l.rstrip(',')) for l in src.split('\n') if re.match(r'^\["(circ|trop|cyc|pert|clim|vent|voc)",',l)]
CH=[dict(k='circ',n='Circulation générale',code='§1',icon='🌍'),dict(k='trop',n='Tropiques et moussons',code='§2',icon='🌴'),
    dict(k='cyc',n='Cyclones tropicaux',code='§3',icon='🌀'),dict(k='pert',n='Perturbations et fronts',code='§4',icon='🌧️'),
    dict(k='clim',n='Climats',code='§5',icon='🗺️'),dict(k='vent',n='Foehn et vents régionaux',code='§6',icon='💨')]
NUM=re.compile(r'\d{1,3}(?:[   ]\d{3})+(?:[.,]\d+)?|\d+(?:[.,]\d+)?')
cards=[];lex=[];cnt={}
for r in rows:
    d,q,a=r[0],r[1],r[2];note=r[3] if len(r)>3 else ''
    if d=='voc':
        lex.append(dict(id='en-'+re.sub(r'[^A-Za-z0-9]','',q),s=q,def_=a,p=''));continue
    cnt[d]=cnt.get(d,0)+1
    c=dict(id=f'{d}-{cnt[d]}',d=d,q=q,a=a,e=('⚠ '+note) if note else '')
    if q.startswith(('Foehn : gradient','Combien de talwegs')): c['n']=a
    cards.append(c)
# calculs de foehn : on attend seulement la température finale
for c in cards:
    if c['q'].startswith('Foehn : 15'): c['n']='18,6 °C'
    if c['q'].startswith('Foehn : 20'): c['n']='23,6 °C'
for l in lex: l['def']=l.pop('def_')
# chiffres à connaître (cartes réservées au mode Chiffres)
NUMS=[('circ','Inclinaison de l\'axe de la Terre ?','23°26\''),('circ','Limites de la cellule de Hadley ?','De 0 à 30° de latitude'),
 ('circ','Latitude des anticyclones subtropicaux (latitudes des chevaux) ?','Vers 30°'),('circ','Entre quelles latitudes trouve-t-on le front polaire ?','40 à 70°'),
 ('trop','Latitude de l\'équateur thermique en juillet ?','Vers 15° N'),('trop','Latitude de la ZCIT en juillet ?','Vers 15 à 20° N'),
 ('trop','Latitude de la ZCIT en janvier, sur les continents ?','Vers 15° S'),('trop','Jet d\'est tropical (TEJ) : entre quelles latitudes ?','5 à 20° N'),
 ('trop','Jet d\'est tropical (TEJ) : à quel niveau ?','FL450 (150 à 100 hPa)'),('trop','Jet d\'est tropical (TEJ) : quelle force ?','60 à 90 kt'),
 ('trop','Ondes d\'est : vitesse de déplacement ?','10 à 20 kt'),('trop','Ondes d\'est : tous les combien de jours ?','Tous les 3 à 4 jours'),
 ('trop','Record de pluie de Cherrapunji (mousson indienne) ?','22 m en 1961'),('cyc','Jusqu\'à quelle altitude montent les nuages d\'un cyclone ?','15 à 18 km'),
 ('pert','Jet polaire : sous quel niveau ?','Sous le FL350'),('pert','Année du modèle norvégien de la frontologie ?','1917'),
 ('pert','Pente d\'un front chaud ?','1/100 à 1/200'),('pert','Pente d\'un front froid ?','1/10 à 1/50'),
 ('pert','Vitesse d\'un front chaud ?','10 à 20 kt'),('pert','Vitesse d\'un front froid ?','20 à 30 kt'),
 ('clim','Sur combien d\'années calcule-t-on les moyennes d\'un climat ?','30 ans'),('clim','Climat aride chaud : combien de mois secs ?','8 à 10 mois'),
 ('clim','Climat méditerranéen : précipitations annuelles ?','Moins de 700 mm/an'),('clim','Climat polaire : température de l\'été ?','Moins de 10 °C')]
for i,(d,q,a) in enumerate(NUMS):
    cards.append(dict(id=f'num-{d}-{i+1}',d=d,q=q,a=a,e='',n=a,nOnly=True))
T=[]
def tab(d,title,head,rows,code=None):
    T.append(dict(id=f't-{d}-{len(T)}',d=d,code=code or next(c['code'] for c in CH if c['k']==d),title=title,head=head,rows=rows))
tab('circ','Les bandes de latitude',['Latitude','Surface','Vents de surface','Altitude','Temps'],[
 ['0° (équateur météo)','Basses pressions, ZCIT','Convergence des alizés','Divergence','Convection, CB, fortes pluies'],
 ['0 à 30° (cellule de Hadley)','—','Alizés : NE dans l\'hémisphère nord, SE dans le sud','L\'air part vers les pôles, dévié vers l\'est','Beau temps sous les alizés'],
 ['Vers 30°','Anticyclones subtropicaux dynamiques (latitudes des chevaux)','Faibles','Jet subtropical d\'ouest','Subsidence, temps sec (déserts)'],
 ['40 à 70°','Front polaire, dépressions mobiles','Vents d\'ouest (westerlies)','Ondes de Rossby, jet polaire','Perturbations'],
 ['Pôles','Hautes pressions','Air froid qui s\'écoule (drainage polaire)','Basses pressions','Froid et sec']])
tab('circ','Conditions de la convection dans la ZCIT',['Condition','Pourquoi'],[
 ['Chaleur','La mer et le sol chauffent l\'air à la base'],['Forte humidité','Beaucoup de vapeur à condenser'],['Chaleur latente','Libérée par la condensation, elle relance l\'ascendance'],
 ['Tropopause haute','Les CB peuvent monter très haut'],['Convergence en basses couches','Les alizés poussent l\'air vers le haut'],['Divergence en altitude','L\'air évacué en haut entretient l\'ascendance'],['Faible cisaillement de vent','Les tours convectives ne sont pas arrachées']])
tab('circ','Été / hiver',['Élément','Ce qui change'],[
 ['Jet subtropical','Plus fort dans l\'hémisphère qui est en hiver'],['Alizés','Plus forts dans l\'hémisphère qui est en hiver'],['Centres d\'action','Suivent le Soleil : vers le nord en juillet, vers le sud en janvier'],['El Niño (ENSO)','Variation d\'une année sur l\'autre, dans le Pacifique']])
tab('trop','Juillet / janvier',['Élément','Juillet (été boréal)','Janvier (hiver boréal)'],[
 ['ZCIT, équateur météo','Vers 15 à 20° N','Vers 15° S sur les continents'],
 ['Surface','Dépressions thermiques continentales (indo-pakistanaise, saharienne)','Anticyclone thermique d\'Asie'],
 ['Moussons','Indienne et africaine','Malgache et australienne ; mousson d\'hiver sèche sur l\'Inde'],
 ['Jet subtropical le plus fort','Hémisphère sud','Hémisphère nord']])
tab('trop','Jet d\'est tropical et ondes d\'est',['Phénomène','À retenir'],[
 ['TEJ : position','5 à 20° N, de 10° W à 120° E'],['TEJ : altitude','150 à 100 hPa (FL450)'],['TEJ : force','Vent d\'est de 60 à 90 kt, en été'],
 ['Ondes d\'est : structure','Creux en surface, dorsale en altitude'],['Ondes d\'est : activité maximale','À l\'arrière du creux'],['Ondes d\'est : déplacement','10 à 20 kt avec l\'alizé, une tous les 3 à 4 jours, été et automne']])
tab('trop','Mousson africaine, du nord au sud',['Zone','Temps'],[
 ['Sahara','Climat saharien, beau temps'],['Près du FIT','Cumulus'],['Au sud du FIT (ZCIT)','Lignes de grains, orages, averses'],['Plus au sud','Pluies de mousson']])
tab('cyc','Les noms du cyclone',['Bassin','Nom'],[
 ['Atlantique nord et Pacifique nord-est','Hurricane (ouragan)'],['Pacifique nord-ouest','Typhoon (typhon)'],['Océan Indien et Pacifique sud','Cyclone']])
tab('cyc','Cycle de vie et structure',['Élément','À retenir'],[
 ['Cycle de vie','Amas convectif, tempête tropicale, tempête tropicale violente, cyclone'],['Structure','Œil calme, mur de CB, bandes spirales de CU, TCU et CB'],
 ['Sommets','Jusqu\'à 15 à 18 km, coiffés de cirrus'],['Dangers','Vents violents, pluies diluviennes, marée de tempête'],
 ['Saison, hémisphère nord','Surtout de juillet à novembre'],['Saison, hémisphère sud','De novembre à mars']])
tab('pert','Passage d\'une perturbation',['Zone','Pression','Vent','Visibilité','Nuages et temps'],[
 ['Tête','Baisse','Sud-ouest','Bonne','Nuages élevés'],
 ['Corps du front chaud','Baisse','Tourne à droite (veers)','Mauvaise','Couvert, précipitations (orages si instable)'],
 ['Secteur chaud','Stable','Ouest','Médiocre','Nuages bas, bruine (ou CU)'],
 ['Corps du front froid','Hausse','Tourne à droite, rafales','Mauvaise','Couvert, précipitations (orages si instable)'],
 ['Traîne','Hausse','Nord-ouest, rafales','Très bonne, sauf sous les averses','Temps variable, CU/CB, averses']])
tab('pert','Front chaud selon l\'air chaud',['Air chaud','Saison','Séquence nuageuse','Temps','Secteur chaud'],[
 ['Stable','Plutôt l\'hiver sur le continent','CI, CS, AS, NS','Pluie ou neige continue','ST, SC, brouillard d\'advection, brume'],
 ['Instable','Plutôt l\'été','CI, CC, AC, CB et TCU','Averses, rafales','Ciel clair ou CU, pas de temps significatif']])
tab('pert','Vie d\'une perturbation',['Étape','Ce qui se passe'],[
 ['Cyclogenèse','Un tourbillon d\'altitude se met en phase avec un tourbillon de basses couches : la dépression se creuse'],
 ['Frontogenèse','Le contraste air polaire / air tropical se renforce, les fronts apparaissent'],
 ['Occlusion','Le front froid rattrape le front chaud'],['Frontolyse','Les masses d\'air se mélangent, la perturbation meurt']])
tab('pert','Géométrie des fronts',['Front','Pente','Vitesse'],[['Front chaud','1/100 à 1/200 (douce)','10 à 20 kt'],['Front froid','1/10 à 1/50 (raide)','20 à 30 kt']])
tab('pert','Jet polaire et ondes',['Élément','À retenir'],[
 ['Jet polaire : où','Là où le gradient horizontal de température est le plus fort, sous le FL350'],['Jet polaire : allure','Irrégulier en direction et en force, avec des noyaux (jet streaks)'],
 ['Jet sur image satellite','Cœur et cirrus du côté de l\'air chaud'],['Ondes de Rossby','Ondulations du courant d\'ouest ; 3 talwegs presque permanents dans l\'hémisphère nord, plus marqués en hiver'],
 ['Goutte froide','Air froid isolé au milieu d\'air tropical'],['Front ondulant','Parallèle au flux directeur']])
tab('clim','Les climats de Köppen',['Climat','Où','À retenir','Exemple'],[
 ['Équatorial','Près de l\'équateur','Températures régulières, humidité forte, averses toute l\'année, pas de mois sec','Kuala Lumpur'],
 ['Tropical','En bordure du climat équatorial','Saison sèche l\'hiver, saison des pluies l\'été','Calcutta'],
 ['Aride chaud','Sous la subsidence de Hadley','8 à 10 mois secs, absent des côtes est','Faya (Tchad)'],
 ['Tempéré océanique','Zone verte','L\'océan réduit l\'écart hiver / été ; hyperocéanique ou semi-continental','Brest ; Metz, Vienne'],
 ['Continental à hiver froid','Zone bleu foncé','Hiver très marqué et peu arrosé, été plutôt chaud avec averses','—'],
 ['Polaire','Zone bleu clair','Hiver très froid, été court (moins de 10 °C), peu de précipitations (neige), blizzards','Coppermine'],
 ['Méditerranéen','Sud de l\'Europe, Afrique du Nord, côtes ouest, Japon','Hiver doux, printemps et automne pluvieux, été chaud et sec','Nîmes'],
 ['Montagnard','Partout','Plus frais, nuageux, arrosé, venteux et instable que la plaine','Antananarivo']])
tab('clim','Où il pleut, où il fait sec',['Situation','Temps'],[
 ['L\'air monte (ZCIT, dépressions des latitudes tempérées)','Nuages et pluie'],['L\'air descend (zone subtropicale, régions polaires)','Temps sec'],['Versant au vent d\'un relief','Pluie apportée par l\'air humide venu de la mer']])
tab('vent','Effet de foehn : les gradients',['Où','Ce qui se passe','Gradient'],[
 ['Au vent, sous le nuage','L\'air sec monte et se refroidit','−3 °C / 1 000 ft'],['Au vent, dans le nuage','L\'air saturé monte, il pleut, le point de rosée baisse','−1,8 °C / 1 000 ft'],
 ['Sous le vent, dans le nuage','L\'air redescend ; le nuage se dissipe plus haut que la base au vent','+1,8 °C / 1 000 ft'],['Sous le vent, sous le nuage','L\'air sec redescend : il arrive plus chaud et plus sec','+3 °C / 1 000 ft']])
tab('vent','Les vents régionaux',['Vent','Où','À retenir'],[
 ['Autan','Languedoc, Midi-Pyrénées','Sud-est, Venturi entre Massif central et Pyrénées ; blanc = cisaillement, noir = perturbation'],
 ['Mistral','Vallée du Rhône, Provence','Nord, froid et sec'],['Tramontane','Languedoc-Roussillon','Nord-ouest, froid et sec'],
 ['Bora','Nord de l\'Adriatique','Catabatique froid venu d\'Europe centrale'],['Ghibli','Tripolitaine (Libye)','Chaud, sec, poussiéreux'],
 ['Sirocco','Sud de l\'Italie, Sicile, Malte','Le Ghibli humidifié par la mer'],['Khamsin','Égypte, mer Rouge','Chaud, sec, poussiéreux'],
 ['Harmattan','Du Sahara vers l\'Afrique de l\'Ouest','Chaud, sec, poussiéreux ; forme le FIT avec la mousson'],
 ['Chinook','Versant est des Rocheuses','Un foehn'],['Pampero','Pampa (Argentine, Uruguay)','Froid']])
tab('vent','Autour d\'une montagne',['Endroit','Ce qu\'on y trouve'],[
 ['Versant au vent','Ascendance, nuages, pluie'],['Sur la crête','Accélération (Venturi), turbulence'],['Sous le vent','Subsidence, air chaud et sec, nuages lenticulaires, turbulence d\'ondes']])
meta=dict(key='mto_coeur_v1',title='Par cœur · Météo',intro='La partie 2 du cours de météo (circulation générale, tropiques, cyclones, fronts, climats, vents) à apprendre par cœur.',
  lexWord='termes anglais',nSub='Tu tapes la valeur : latitudes, altitudes, vitesses, gradients, dates',sIcon='🇬🇧',sTitle='Anglais',
  sSub='On te donne le français, tu tapes le terme anglais du cours',sPlaceholder='Le terme anglais',sCaps=False,lexLabel='Anglais',
  note='Cartes reprises des flashcards Météo, tableaux repris de la fiche Météo partie 2 (tirées du cours EISPN partie 2).')
json.dump(dict(meta=meta,chapters=CH,cards=cards,lex=lex,tables=T),open(os.path.join(HERE,'data_meteo.json'),'w'),ensure_ascii=False)
print(len(cards),'cartes',sum(1 for c in cards if c.get('n')),'chiffres',len(lex),'anglais',len(T),'tableaux')
