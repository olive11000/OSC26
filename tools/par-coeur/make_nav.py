"""Données « Par cœur NAV » : questions de cours du cours de navigation 2027 (CNE Pinaud), chapitres I, II, III, V, VI, VII.
Chaque carte : (chapitre, question, réponse, explication, valeur à taper en mode Chiffres ou None)."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))

CH = [dict(k='terre', n='La Terre', code='I', icon='🌍'), dict(k='cartes', n='Les cartes', code='II', icon='🗺️'),
      dict(k='temps', n='Le temps', code='III', icon='🕐'), dict(k='orient', n='Orientation', code='V', icon='🧭'),
      dict(k='vit', n='Vitesses et trajectoires', code='VI', icon='✈️'), dict(k='aaf', n='Calculateur AAF 51', code='VII', icon='🎛️')]

C = [
# ---------- I · La Terre ----------
('terre', "Dans quel sens tourne la Terre ?", "D'ouest en est. Le Soleil semble donc tourner d'est en ouest.", '', None),
('terre', "Cap des points cardinaux intermédiaires NE, SE, SW, NW ?", "NE 045°, SE 135°, SW 225°, NW 315°.", '', None),
('terre', "Qu'est-ce qu'un parallèle ?", "Un cercle parallèle à l'équateur. L'équateur coupe la Terre en deux hémisphères.", '', None),
('terre', "Qu'est-ce qu'un méridien ?", "Un demi-cercle qui va d'un pôle à l'autre.", '', None),
('terre', "Définition de la latitude ?", "Distance angulaire mesurée de l'équateur jusqu'au point. Notée L, de N 90° à S 90°.", '', None),
('terre', "Définition de la longitude ?", "Angle entre le méridien d'origine et le méridien du point. Notée G, de E 180° à W 180°.", '', None),
('terre', "Combien de secondes d'arc dans 1 minute ?", "60\"", '', '60'),
('terre', "Convertir 0,60' en secondes ?", "36\"", '', '36'),
('terre', "Convertir 54\" en minutes décimales ?", "0,90'", '', '0,90'),
('terre', "Quel est le référentiel géodésique de l'aviation ?", "Le WGS84 (World Geodetic System 1984) : géocentrique, c'est aussi celui du GPS.", '', None),
('terre', "Les 3 façons d'écrire une coordonnée ?", "DMS (degrés, minutes, secondes : format AIP), DM décimales (format FMS et avions d'armes), degrés décimaux (logiciels, SIG).", '', None),
('terre', "1' de latitude vaut combien ?", "1 NM.", '0,01\' ≈ 18,5 m et 1" ≈ 31 m.', '1 NM'),
('terre', "Que vaut 0,01' de latitude ?", "≈ 18,5 m", '', '18,5 m'),
('terre', "Que vaut 1\" de latitude ?", "≈ 31 m", '', '31 m'),
('terre', "Précision d'une coordonnée en DM à 2 décimales ?", "Environ 20 m. Pour un désignateur d'armement, on passe à 3 décimales.", '', '20 m'),
('terre', "Qu'est-ce que le MGRS ?", "La grille UTM sur WGS84 avec un adressage alphanumérique : un carré de 100 km désigné par deux lettres, puis les chiffres Est et Nord. C'est le format OTAN au sol (JTAC, 9-line).", '', None),
('terre', "MGRS : précision avec 4, 6, 8 et 10 chiffres ?", "4 chiffres = 1 km, 6 = 100 m, 8 = 10 m, 10 = 1 m.", '', None),
('terre', "Qu'est-ce qu'un grand cercle ?", "Un cercle dont le centre est celui de la Terre. C'est l'orthodromie : le plus court chemin entre deux points.", '', None),
('terre', "Longueur d'un grand cercle ?", "21 600 NM (60 × 360).", 'Un demi-grand cercle = 10 800 NM, un quart = 5 400 NM.', '21 600 NM'),
('terre', "Nœuds et vertex d'un grand cercle ?", "Nœuds : là où il coupe l'équateur (latitude 0°). Vertex : sa latitude maximale. 90° de longitude séparent un nœud du vertex.", '', None),
('terre', "Qu'est-ce qu'un petit cercle ?", "Un cercle dont le centre n'est pas celui de la Terre. Ce n'est pas le plus court chemin.", '', None),
('terre', "Qu'est-ce que l'orthodromie ?", "Le plus court chemin entre deux points : un arc de grand cercle. Son cap change tout le long du trajet ; sur Mercator c'est une courbe.", '', None),
('terre', "Qu'est-ce que la loxodromie ?", "Une route à cap constant, qui coupe tous les méridiens sous le même angle. Plus longue (sauf sur l'équateur ou un méridien), mais simple à suivre ; droite sur Mercator.", '', None),
('terre', "Orthodromie ou loxodromie pour un vol long-courrier ?", "Orthodromie : c'est la plus courte. La loxodromie sert au cap constant sur courtes et moyennes distances.", '', None),
('terre', "1 NM = combien de mètres ?", "1 852 m : une minute d'arc de grand cercle.", '', '1 852 m'),
('terre', "Conversion rapide NM → km ?", "X NM ≈ 2 × X km − 10 %. Dans l'autre sens : Y km ≈ Y/2 NM + 10 %.", '', None),
('terre', "Circonférence de la Terre ?", "≈ 40 000 km = 21 600 NM.", '', '40 000 km'),
('terre', "1 ft = combien de mètres ?", "0,3048 m (et 1 m = 3,2808 ft).", '', '0,3048 m'),
('terre', "1 km = combien de pieds ?", "3 281 ft", '', '3 281 ft'),
('terre', "1 NM = combien de pieds ?", "6 076 ft (≈ 6 000 ft).", '', '6 076 ft'),
('terre', "Conversion rapide ft → m ?", "X ft ≈ 0,3 × X m. Dans l'autre sens : Y m ≈ 3 × Y ft + 10 %.", '', None),
('terre', "1 inch et 1 statute mile (SM) ?", "1 inch = 2,54 cm ; 1 SM = 1 609 m.", '', None),
('terre', "Que donne la règle (1) 1 9 9 8 6 5 3 2 (0) ?", "Les cosinus de 0° à 90°, de 10° en 10°, arrondis au dixième. Le 1er chiffre après (1) correspond à 10°.", 'Pour les sinus, on la lit à l\'envers : sin(angle) = cos(90° − angle).', None),
('terre', "cos 45° de tête ?", "≈ 0,7 (entre 0,8 et 0,6).", '', '0,7'),
('terre', "sin 30° ?", "0,5 (= cos 60°)", '', '0,5'),
('terre', "sin 70° ?", "0,9 (= cos 20°)", '', '0,9'),
('terre', "cos 20° ?", "0,9", '', '0,9'),
('terre', "cos 50° ?", "0,6", '', '0,6'),
# ---------- II · Les cartes ----------
('cartes', "Pourquoi a-t-on besoin d'une projection ?", "Une sphère ne peut pas se mettre à plat sans déformation. Chaque projection choisit ce qu'elle conserve et ce qu'elle sacrifie.", '', None),
('cartes', "Les 3 propriétés possibles d'une projection ?", "Conformité (angles conservés), équivalence (surfaces conservées), équidistance (distances justes dans certaines directions).", '', None),
('cartes', "Quelle propriété ont toutes les cartes de navigation ?", "Elles sont conformes : le pilote doit mesurer des routes justes.", '', None),
('cartes', "Une projection peut-elle être conforme et équivalente ?", "Non, jamais.", '', None),
('cartes', "Définition de l'échelle ?", "E = distance sur la carte / distance réelle, sans dimension (convertir avant). Elle s'écrit 1/N.", '', None),
('cartes', "1 cm sur la carte = 5 km : quelle échelle ?", "1/500 000", '', '500 000'),
('cartes', "Grande échelle ou petite échelle : laquelle montre le plus de détails ?", "La grande échelle : petit dénominateur (1:50 000), petite zone, beaucoup de détails. La petite échelle (1:5 000 000) montre une grande zone avec peu de détails.", '', None),
('cartes', "Les 4 étapes de conception d'une carte ?", "Réduire la sphère, plaquer une surface dépliable autour, projeter la sphère dessus, déplier la surface.", '', None),
('cartes', "Mercator : quelle surface de projection ?", "Un cylindre tangent à l'équateur (cylindrique directe).", '', None),
('cartes', "Mercator : allure des méridiens et des parallèles ?", "Des droites perpendiculaires ; les parallèles s'écartent de plus en plus en montant en latitude.", '', None),
('cartes', "Mercator : comment varie l'échelle ?", "Exacte à l'équateur, puis elle augmente en 1/cos(latitude). À 60°, tout est agrandi deux fois.", '', None),
('cartes', "Mercator : allure de la loxodromie et de l'orthodromie ?", "Loxodromie = droite (son grand atout). Orthodromie = courbe dont le creux est tourné vers l'équateur.", '', None),
('cartes', "Mercator : comment mesurer une distance ?", "Avec l'échelle des latitudes à la latitude du trajet (1' = 1 NM), jamais avec une échelle fixe.", '', None),
('cartes', "Mercator : usage et limite ?", "Zones équatoriales et tropicales, navigation maritime, traversées océaniques à cap constant. Inutilisable aux hautes latitudes (pôles à l'infini).", '', None),
('cartes', "Mercator : entre quelles latitudes est-elle quasi orthodromique ?", "Entre S 20° et N 20°. Elle existe jusqu'à 72°.", '', '20°'),
('cartes', "Lambert : quelle surface de projection ?", "Un cône qui coupe la Terre le long de deux parallèles standards (conique conforme).", '', None),
('cartes', "Lambert : allure des méridiens et des parallèles ?", "Méridiens = droites qui convergent vers le pôle ; parallèles = arcs de cercles concentriques.", '', None),
('cartes', "Lambert : allure de l'orthodromie et de la loxodromie ?", "Orthodromie ≈ droite (son grand atout). Loxodromie = courbe dont le creux est tourné vers le pôle.", '', None),
('cartes', "Lambert : où mesurer une route, et pourquoi ?", "Au milieu du trajet, sur le méridien du milieu, à cause de la convergence des méridiens.", '', None),
('cartes', "Lambert : échelle ?", "Quasi constante : exacte sur les deux parallèles standards, légèrement trop petite entre eux, trop grande à l'extérieur.", '', None),
('cartes', "Lambert : usage ?", "Latitudes moyennes : la majorité des cartes aéro (OACI 1:500 000, ONC, TPC, radionavigation).", '', None),
('cartes', "Lambert : entre quelles latitudes l'utilise-t-on ?", "Entre 4° et 72° de latitude Nord ou Sud.", '', '4 72'),
('cartes', "Stéréographique polaire : principe et usage ?", "Un plan tangent au pôle ; méridiens rayonnants, parallèles en cercles concentriques. Pour les régions polaires (au-delà de 70-75°).", 'Convergence = écart de longitude.', None),
('cartes', "Mercator transverse / UTM : principe ?", "Un cylindre tangent à un méridien. La Terre est découpée en 60 fuseaux de 6° de longitude.", 'Usage : cartes topographiques à grande échelle et carroyage MGRS.', None),
('cartes', "UTM : combien de fuseaux, de quelle largeur ?", "60 fuseaux de 6° de longitude.", '', '60 6'),
('cartes', "Quelles projections utilise-t-on en aéronautique ?", "Les trois directes (stéréographique polaire, Mercator, Lambert) et le Mercator transverse.", '', None),
('cartes', "Carte OACI 1:500 000 : contenu et mise à jour ?", "Carte VFR (SIA et IGN) : relief, obstacles, espaces aériens, aérodromes, balises. Mise à jour annuelle.", 'À compléter avec les NOTAM et les SUP AIP.', None),
('cartes', "À quoi sert une carte VAC ?", "Visual Approach Chart : l'arrivée et le départ à vue d'un aérodrome. Une fiche par terrain, publiée par le SIA.", '', None),
('cartes', "Les 4 parties d'une carte VAC ?", "APP (approche à vue, ≈ 1:250 000), ATT (atterrissage, 1:25 000 à 1:50 000), SOL (mouvements au sol), TXT (pages texte).", '', None),
('cartes', "VAC : le sens du tour de piste s'applique-t-il en contrôlé ?", "Non : il vaut en non contrôlé. En contrôlé, les instructions ATC priment.", '', None),
('cartes', "À quel rythme sont mises à jour les cartes IFR ?", "Cycle AIRAC de 28 jours.", '', '28'),
('cartes', "Que montre une ERC ?", "Carte de radionavigation en route (basse ou haute altitude) : airways, points de report, espaces, fréquences. Pas de relief en général.", '', None),
('cartes', "Échelle d'une GNC ?", "1:5 000 000 (planification globale, convoyages).", '', '5 000 000'),
('cartes', "Échelle d'une JNC ?", "1:2 000 000 (haute altitude, grande vitesse).", '', '2 000 000'),
('cartes', "Échelle d'une ONC ?", "1:1 000 000 (moyenne et basse altitude).", '', '1 000 000'),
('cartes', "Échelle d'une TPC ?", "1:500 000 (navigation tactique basse altitude).", '', '500 000'),
('cartes', "Échelle d'une JOG ?", "1:250 000 (basse altitude détaillée, appui au sol, carroyage MGRS).", '', '250 000'),
('cartes', "Qu'est-ce que la MEF ?", "Maximum Elevation Figure : sur les ONC et TPC, l'altitude du point le plus haut de la case, obstacles compris.", '', None),
('cartes', "Carte raster : principale limite ?", "Zoomer n'ajoute aucun détail, ça grossit les pixels ; la carte reste figée à la date du scan.", '', None),
('cartes', "Carte vectorielle : limites ?", "Dépend de l'énergie et du matériel, vision « tunnel », une erreur dans la base passe inaperçue, système géodésique à garder cohérent (WGS84).", '', None),
('cartes', "Les pièges classiques avec les cartes ?", "Échelle fixe sur Mercator, route mesurée au départ sur Lambert, confusion vrai / magnétique, carte périmée, mélange de systèmes géodésiques.", '', None),
('cartes', "Jeppesen 10-9 ?", "La carte d'aérodrome. 10-2 = STAR, 10-3 = SID, 11-x = approches aux instruments.", '', None),
('cartes', "Les 5 zones d'une carte d'approche Jeppesen, de haut en bas ?", "En-tête, briefing strip, plan view, profile view, minima.", '', None),
('cartes', "Où trouve-t-on la MSA sur une carte d'approche Jeppesen ?", "Dans le briefing strip, en haut à droite.", '', None),
# ---------- III · Le temps ----------
('temps', "Rotation et révolution de la Terre : que définissent-elles ?", "La rotation sur son axe définit le jour ; la révolution autour du Soleil définit l'année.", '', None),
('temps', "Distance moyenne Terre - Soleil ?", "≈ 150 millions de km (147 au plus près, 152 au plus loin).", '', '150'),
('temps', "Que dit la 1re loi de Kepler ?", "L'orbite de chaque planète est une ellipse dont le Soleil est un foyer.", '', None),
('temps', "Date du périhélie (Terre au plus près du Soleil) ?", "Vers le 4 janvier.", 'Aphélie (au plus loin) vers le 4 juillet.', '4 janvier'),
('temps', "Inclinaison de l'axe de rotation de la Terre ?", "23,5° par rapport à la perpendiculaire à l'écliptique (66,5° avec le plan de l'écliptique).", '', '23,5'),
('temps', "Que provoque l'inclinaison de l'axe ?", "Les saisons et la variation de la durée du jour et de la nuit.", '', None),
('temps', "Dates des équinoxes ?", "Vers le 21 mars et le 21 septembre : ensoleillement semblable partout.", '', None),
('temps', "Dates des solstices ?", "Vers le 21 juin (Soleil sur le tropique du Cancer, été dans l'hémisphère nord) et le 21 décembre (tropique du Capricorne).", '', None),
('temps', "Solstices et périhélie : même cause ?", "Non. Les solstices viennent de l'inclinaison de l'axe, le périhélie et l'aphélie de la forme de l'orbite. Leurs dates proches sont une coïncidence.", '', None),
('temps', "Qu'est-ce que le TU (UT1) ?", "Le temps fondé sur la rotation de la Terre, héritier du GMT. UT1 est la référence. Il n'est pas uniforme (la Terre tourne irrégulièrement).", '', None),
('temps', "Qu'est-ce que l'UTC ?", "Le temps des horloges atomiques (BIPM), recalé par des secondes intercalaires pour rester à moins de 0,9 s de UT1.", '', None),
('temps', "Écart maximal toléré entre UT1 et UTC ?", "0,9 s", '', '0,9 s'),
('temps', "Avance actuelle du TAI sur l'UTC ?", "37 s (27 secondes intercalaires depuis 1972, la dernière fin 2016).", '', '37 s'),
('temps', "Quand s'arrêtent les secondes intercalaires ?", "Le 20 mai 2027 : l'UTC devient continu.", '', '20 mai 2027'),
('temps', "Quelle heure utilise-t-on en aviation ?", "L'UTC, le « Z » (Zulu), en heures et minutes sur 24 h.", 'Règlement SERA.3401.', None),
('temps', "Qu'est-ce que la LMT ?", "L'heure solaire moyenne d'un lieu : LMT = UTC + longitude ÷ 15 (Est en plus, Ouest en moins).", '', None),
('temps', "1° de longitude correspond à combien de minutes de temps ?", "4 min (la Terre tourne de 15° par heure).", '', '4 min'),
('temps', "LMT à Salon-de-Provence (005°06' E) ?", "≈ UTC + 20 min.", '', '20 min'),
('temps', "Qu'est-ce que l'équation du temps ?", "L'écart entre l'heure solaire vraie (cadran solaire) et la LMT : jusqu'à environ 16 min.", '', '16 min'),
('temps', "Heure légale en France ?", "UTC+1 en hiver, UTC+2 en été (du dernier dimanche de mars au dernier dimanche d'octobre, à 01:00 UTC).", '', None),
('temps', "Qui établit l'heure légale en France ?", "L'Observatoire de Paris.", '', None),
('temps', "Où se trouve la ligne de changement de date ?", "Vers le méridien 180° (E/W 180°).", '', '180'),
('temps', "Salon, 12:00Z un jour de novembre : heure légale ?", "13:00 (UTC+1). En été, 14:00.", '', '13'),
('temps', "Définition de l'aube et du crépuscule civils ?", "Centre du Soleil à 6° sous l'horizon : ≈ 30 min en France, 21 min minimum à l'équateur.", '', '6°'),
('temps', "Nuit aéronautique en France (EASA) ?", "Du coucher du Soleil + 30 min au lever du Soleil − 30 min. Aux tropiques : ± 15 min.", '', '30 min'),
('temps', "En altitude, le jour aéronautique est-il plus long ou plus court ?", "Plus long (et le crépuscule plus court).", '', None),
# ---------- V · Orientation ----------
('orient', "Les 3 éléments d'un repère spatial en navigation ?", "Une origine (l'avion), une référence horizontale (un Nord), un sens (horaire, de 000° à 360°).", '', None),
('orient', "Comment annonce-t-on un cap de 90° ?", "« Cap zéro neuf zéro », sur 3 chiffres.", '', None),
('orient', "Quel Nord donnent le compas, et la centrale inertielle ou le GPS ?", "Compas magnétique : Nord magnétique (Nord compas). Centrale inertielle, GPS : Nord vrai.", '', None),
('orient', "Définition du cap ?", "Angle orienté du Nord vers l'axe longitudinal de l'avion : sa direction dans la masse d'air.", '', None),
('orient', "Définition de la route ?", "Angle orienté du Nord vers la trajectoire sol (prévue ou suivie).", '', None),
('orient', "Définition de la dérive ?", "Angle orienté du cap vers la route : droite > 0, gauche < 0. Route = Cap + X.", '', None),
('orient', "Définition du relèvement ?", "Angle orienté du Nord vers la direction d'un repère (sol, balise, astre).", '', None),
('orient', "Définition du gisement ?", "Angle orienté de l'axe de l'avion vers le repère : droite > 0, gauche < 0. En heures : 1 h = 30°.", '', None),
('orient', "Relation entre relèvement, cap et gisement ?", "Z = C + Gt, donc Gt = Z − C.", '', None),
('orient', "Combien de degrés vaut « 1 heure » en gisement ?", "30°", '', '30'),
('orient', "QDM ?", "Relèvement magnétique de la station vu de l'avion : la route magnétique pour la rejoindre.", '', None),
('orient', "QDR ?", "Relèvement magnétique de l'avion vu de la station. QDR = QDM ± 180°.", '', None),
('orient', "QUJ ?", "Relèvement vrai de la station vu de l'avion.", '', None),
('orient', "QTE ?", "Relèvement vrai de l'avion vu de la station : la radiale vraie.", '', None),
('orient', "Qu'est-ce que l'inclinaison magnétique ?", "L'angle des lignes de champ avec l'horizontale : +90° au pôle Nord magnétique, 0° à l'équateur magnétique, −90° au pôle Sud.", '', None),
('orient', "D'où vient le champ magnétique terrestre ?", "Du noyau externe liquide (fer, nickel) en mouvement : une dynamo auto-entretenue.", '', None),
('orient', "Intensité du champ magnétique en surface ?", "≈ 25 à 65 µT", '', '25 65'),
('orient', "À quelle vitesse dérive le pôle Nord magnétique ?", "≈ 36 km/an (2025), vers la Sibérie.", '', '36'),
('orient', "Le « pôle Nord magnétique » est physiquement quel pôle d'aimant ?", "Un pôle sud : les lignes de champ y entrent.", '', None),
('orient', "Quelle composante du champ oriente l'aiguille du compas ?", "La composante horizontale H.", '', None),
('orient', "Sous quelle valeur de H le compas devient-il inutilisable ?", "≈ 6 µT (inclinaison ≈ 83°) ; « blackout » sous 2 µT.", '', '6 µT'),
('orient', "Nord vrai, magnétique, compas : définitions ?", "Vrai : vers le pôle géographique. Magnétique : composante horizontale du champ. Compas : indiqué par le compas, faussé par l'avion.", '', None),
('orient', "Définition de la déclinaison magnétique ?", "Angle orienté du Nord vrai vers le Nord magnétique : Est > 0, Ouest < 0.", '', None),
('orient', "Isogone et agonique ?", "Isogones : lignes d'égale déclinaison. Agonique : la ligne où Dm = 0.", '', None),
('orient', "Déclinaison magnétique à Salon-de-Provence ?", "≈ 3° E (2025-2026).", '', '3'),
('orient', "Définition de la déviation compas ?", "Angle orienté du Nord magnétique vers le Nord compas : Est > 0, Ouest < 0. Elle varie avec le cap.", '', None),
('orient', "Compensation et régulation du compas ?", "Compensation : aimants compensateurs, réglage sur aire neutre. Régulation : l'erreur résiduelle est relevée cap par cap sur la planchette.", '', None),
('orient', "Planchette de régulation : FOR et STEER ?", "FOR = cap magnétique voulu ; STEER = cap compas à afficher.", '', None),
('orient', "Comment passer du compas au vrai ?", "On ajoute : V = C + d + Dm (Est +, Ouest −). Du vrai vers le compas, on soustrait.", '', None),
('orient', "Cc 157°, d 3° W, Dm 2° E, dérive 7° gauche : route vraie ?", "149° (Cm 154°, Cv 156°, Rv 149°).", '', '149'),
('orient', "Convention d'annonce du vent ?", "D'où il vient, par rapport au Nord vrai (au Nord magnétique dans l'ATIS et les infos tour).", '', None),
('orient', "Vent effectif et vent traversier : formules ?", "Vd = V × cos θ (face −, arrière +) ; Vt = V × sin θ, avec θ l'angle entre le vent et la route.", '', None),
('orient', "Formule du facteur de base ?", "Fb = 60 / Vp", '', None),
('orient', "Formule de la dérive ?", "X ≈ Fb × Vt (et inversement Vt = X / Fb).", 'Fiable jusqu\'à 15-20° de dérive.', None),
('orient', "Pourquoi utilise-t-on Vp et pas Vs pour calculer la dérive ?", "C'est la vitesse propre qui contre le vent traversier ; Vs n'en est que le résultat.", '', None),
('orient', "Règle du 1/60 ?", "Angle (°) ≈ 60 × écart / distance (1 radian = 57,3°, arrondi à 60°).", 'Elle surestime d\'environ 5 %, sans conséquence sous 20°.', None),
('orient', "Dérive en secondes de vol ?", "X° = écart (s) / temps écoulé (min).", '', None),
('orient', "Correction pour revenir sur la route ?", "Y° = écart (s) / temps restant (min), en plus de X. Une fois sur la route, on garde le cap corrigé de X seul.", '', None),
('orient', "Repère prévu à 30 s sur la gauche au chrono 04:00 : dérive ?", "≈ 7° à droite (30 / 4) : on corrige le cap de 7° à gauche.", '', '7'),
('orient', "Recalage en temps : méthode ?", "ΔT = chrono réel − chrono prévu ; ΔT / temps écoulé = avance ou retard par minute, reporté sur toute la branche.", '', None),
('orient', "Qu'est-ce que le bullseye ?", "Un point de référence commun à tous les amis. L'AWACS annonce chaque groupe en QDR / distance depuis le bullseye.", '', None),
('orient', "Déclinaison par défaut dans les exercices d'orientation ?", "2° E", '', '2'),
('orient', "Facteur de base d'un SR20 (120 kt) ?", "0,5", '', '0,5'),
('orient', "Facteur de base d'un CN235 (240 kt) ?", "0,25", '', '0,25'),
('orient', "Facteur de base d'un A400M (300 kt) ?", "0,2", '', '0,2'),
('orient', "Facteur de base d'un Mirage 2000 (480 kt) ?", "0,125", '', '0,125'),
# ---------- VI · Vitesses ----------
('vit', "1 nœud = ?", "1 NM/h = 1,852 km/h.", '', '1,852'),
('vit', "1 000 ft/min ≈ combien de m/s ?", "≈ 5 m/s", '', '5'),
('vit', "Vitesse air et vitesse sol : par rapport à quoi ?", "Vitesse air : par rapport à la masse d'air (anémomètre, machmètre, centrale). Vitesse sol : par rapport au sol (GPS, centrale inertielle).", '', None),
('vit', "Principe de l'anémomètre ?", "Pitot (pression totale) − statique = pression dynamique = ½ ρ V². Il affiche Vi.", '', None),
('vit', "Pourquoi Vi n'est-elle exacte qu'au sol ?", "L'anémomètre est étalonné en atmosphère standard au niveau de la mer ; en altitude l'air est moins dense.", '', None),
('vit', "Comment passe-t-on de Vi à Vc ?", "Vc = Ki × Vi : correction des erreurs d'instrument et de position (CAS).", '', None),
('vit', "Comment passe-t-on de Vc à Vp ?", "Vp = K × Vc : correction de la compressibilité et de la densité de l'air (TAS).", '', None),
('vit', "En examen, si Ki n'est pas donné ?", "On prend Vc = Vi.", '', None),
('vit', "Plus haut, plus chaud : Vp plus grande ou plus petite que Vc ?", "Plus grande (Vp > Vc).", '', None),
('vit', "Règle de tête pour Vp ?", "Vp ≈ Vc + 2 % par 1 000 ft (règle majorante). Un air plus chaud que le standard ajoute encore.", '', None),
('vit', "FL100, Vc 250 kt : Vp par la règle ? (valeur exacte 289 kt)", "300 kt", '', '300'),
('vit', "Vc 300 kt en ISA : Vp au FL300 ?", "466 kt (Mach 0,79).", '', '466'),
('vit', "Définition du nombre de Mach ?", "M = Vp / a, avec a la vitesse du son locale.", '', None),
('vit', "De quoi dépend la vitesse du son ?", "De la température statique seulement : a ≈ 38,94 × √T (kt, T en kelvins).", '', None),
('vit', "Vitesse du son au sol en ISA ?", "≈ 661 kt", '', '661'),
('vit', "Vitesse du son au FL350 en ISA ?", "≈ 576 kt", '', '576'),
('vit', "Vitesse du son au-dessus de la tropopause (ISA) ?", "≈ 573 kt, constante.", '', '573'),
('vit', "M 0,80 au FL350 ISA : Vp ?", "≈ 461 kt (0,80 × 576).", '', '461'),
('vit', "Quand utilise-t-on Mach plutôt que Vc ?", "Le Mach en haute altitude, la Vc en basse altitude.", '', None),
('vit', "Atmosphère standard au niveau de la mer ?", "15 °C, 1 013,25 hPa, 1,225 kg/m³.", '', '15 1013,25'),
('vit', "Gradient de température ISA ?", "−2 °C par 1 000 ft (−6,5 °C/km) jusqu'à la tropopause.", '', '2'),
('vit', "Altitude de la tropopause ISA, et température au-dessus ?", "36 089 ft (11 km), puis −56,5 °C constante.", '', '36 089'),
('vit', "Formule de la température ISA ?", "T ISA ≈ 15 − 2 × FL / 10", '', None),
('vit', "FL350 à −50 °C : écart à l'ISA ?", "ISA + 5", '', '5'),
('vit', "En montée à Vc constante : que font Vp et Mach ?", "Ils augmentent tous les deux.", '', None),
('vit', "En montée à Mach constant : que font Vp et Vc ?", "Elles diminuent toutes les deux.", '', None),
('vit', "En montée à Vp constante : que font Mach et Vc ?", "Le Mach augmente, la Vc diminue.", '', None),
('vit', "En descente à Mach constant : que font Vp et Vc ?", "Elles augmentent toutes les deux.", '', None),
('vit', "Profil de montée type ?", "Vc constante (ex. 300 kt), puis Mach constant (ex. M 0,78) une fois le Mach visé atteint.", '', None),
('vit', "Au-dessus de la tropopause, Mach constant équivaut à quoi ?", "À Vp constante (la température ne change plus).", '', None),
('vit', "Formule de la vitesse sol ?", "Vs ≈ Vp + Vd (Vd > 0 vent arrière, < 0 vent de face).", 'Valable tant que la dérive reste faible (< 10°).', None),
('vit', "Combien d'éléments relie le triangle des vitesses ?", "6 : cap et Vp (vecteur air), direction et force du vent, route et Vs (vecteur sol). Quatre connus donnent les deux autres.", '', '6'),
('vit', "Vent du 300 : vers où pointe la flèche du vent ?", "Vers 120 : le vent est annoncé d'où il vient.", '', '120'),
('vit', "Montée : à quel niveau lire Vp et vent moyens ?", "Niveau de départ + 2/3 de l'écart d'altitude.", '', None),
('vit', "Descente : à quel niveau lire Vp et vent moyens ?", "Au milieu : niveau de départ − 1/2 de l'écart.", '', None),
('vit', "Montée du FL060 au FL330 : niveau de lecture ?", "FL240 (60 + 2/3 × 270).", '', '240'),
('vit', "Descente du FL380 au FL100 : niveau de lecture ?", "FL240 (380 − 1/2 × 280).", '', '240'),
('vit', "TOC et TOD ?", "TOC : Top Of Climb (fin de montée). TOD : Top Of Descent (début de descente).", '', None),
('vit', "Pente en degrés : formule ?", "Pente (°) ≈ ΔFL / D (D en NM). Base : 1° ≈ 100 ft par NM.", '', None),
('vit', "Pente en % : formule ?", "Pente (%) ≈ Δalt (ft) / (60 × D)", '', None),
('vit', "Passer de la pente en % à la pente en degrés ?", "Pente (°) ≈ 0,6 × pente (%) : 3° ≈ 5 %.", '', None),
('vit', "Combien de pieds perd-on par NM sur une pente de 3° ?", "≈ 300 ft par NM", '', '300'),
('vit', "Descente du FL300 au FL050 sur 3° : distance du TOD ?", "≈ 83 NM (250 / 3).", '', '83'),
('vit', "Vz avec la pente en % ?", "Vz (ft/min) ≈ Vs (kt) × pente (%)", '', None),
('vit', "Vz avec la pente en degrés ?", "Vz ≈ (Vs / 60) × pente (°) × 100", '', None),
('vit', "ILS 3°, Vs 140 kt : Vz ?", "≈ 700 ft/min", '', '700'),
('vit', "Rafale à 420 kt sur 3° : Vz ?", "2 100 ft/min (7 × 3 × 100).", '', '2 100'),
('vit', "Distance parcourue en 6 min ?", "Vs / 10", '', None),
('vit', "Sur 3° exacts, la Vz vraie est-elle plus forte ou plus faible que la règle ?", "Environ 5 % plus forte (3° = 5,2 %) : 740 ft/min à 140 kt.", '', None),
# ---------- VII · AAF 51 ----------
('aaf', "Principe du recto de l'AAF 51 ?", "Une règle à calcul circulaire à échelles logarithmiques : le produit en croix (vitesse, temps, distance, conversions, Vp, Mach).", '', None),
('aaf', "Principe du verso de l'AAF 51 ?", "Le triangle des vitesses sur une grille : dérive, Vs, cap ou vent sans calcul.", '', None),
('aaf', "À quoi correspond l'index « 1H » ?", "60 minutes, sur la couronne fixe (le temps).", '', '60'),
('aaf', "Règle d'or de l'AAF 51 ?", "La règle ne donne pas la virgule : toujours estimer l'ordre de grandeur avant de lire.", '', None),
('aaf', "23 NM en 17 min : Vs ?", "≈ 81 kt", '', '81'),
('aaf', "450 kt pendant 7 min : distance ?", "52,5 NM", '', '52,5'),
('aaf', "730 NM en km ?", "≈ 1 352 km", '', '1 352'),
('aaf', "Quelle fenêtre pour calculer Vp ?", "« Calcul Vp anémo et altitude densité » : niveau face à la température statique, puis Vp lue face à Vc.", '', None),
('aaf', "5 000 ft, +5 °C, Vc 170 kt : Vp ?", "≈ 183 kt", '', '183'),
('aaf', "8 000 ft indiqués, +15 °C : altitude vraie ?", "≈ 8 500 ft", '', '8 500'),
('aaf', "Ts −25 °C, M 0,84 : Vp ?", "≈ 516 kt", '', '516'),
('aaf', "Température d'impact Ti et température statique Ts ?", "Ti est réchauffée par la vitesse ; Ts = Ti − correction (à 300 kt : Ts = Ti − 12 °C).", '', '12'),
('aaf', "Verso : comment trouver route et Vs à partir du cap ?", "Centre sur Vp, direction du vent à l'index et point vent marqué, puis cap à l'index : lire la Vs sur les arcs et la dérive sur le faisceau.", '', None),
('aaf', "Vent 195/25, cap 230, Vp 180 kt : Vs, dérive, route ?", "Vs 160 kt, dérive 5° droite, route 235°.", '', '160 5 235'),
('aaf', "Vp 150 kt, vent 245/40, route 210° : cap à prendre ?", "218° (dérive 8° gauche, Vs ≈ 116 kt), trouvé par itération.", '', '218'),
('aaf', "Trouver le vent avec deux dérives ?", "Tracer une ligne de dérive pour chaque cap : le vent est à leur intersection.", '', None),
('aaf', "Cap 108°, Vp 480 kt, route 109°, Vs 530 kt : vent ?", "298/50", '', '298 50'),
]

LEX = [
('Vi / IAS', "Vitesse indiquée, lue sur l'anémomètre", 'VI'), ('Vc / CAS', "Vitesse conventionnelle : Vi corrigée des erreurs d'instrument et de position", 'VI'),
('Vp / TAS', "Vitesse propre : vitesse par rapport à la masse d'air", 'VI'), ('Vs / GS', "Vitesse sol", 'VI'),
('Vd', "Vent effectif (composante de face ou arrière)", 'V'), ('Vt', "Vent traversier", 'V'), ('Vz', "Vitesse verticale", 'VI'),
('Fb', "Facteur de base = 60 / Vp", 'V'), ('X', "Dérive", 'V'), ('Gt', "Gisement", 'V'), ('Z', "Relèvement", 'V'),
('Dm', "Déclinaison magnétique", 'V'), ('d', "Déviation compas", 'V'), ('Nv', "Nord vrai", 'V'), ('Nm', "Nord magnétique", 'V'), ('Nc', "Nord compas", 'V'),
('Cv', "Cap vrai", 'V'), ('Cm', "Cap magnétique", 'V'), ('Cc', "Cap compas", 'V'), ('Rv', "Route vraie", 'V'), ('Rm', "Route magnétique", 'V'),
('QDM', "Relèvement magnétique de la station vu de l'avion", 'V'), ('QDR', "Relèvement magnétique de l'avion vu de la station", 'V'),
('QUJ', "Relèvement vrai de la station vu de l'avion", 'V'), ('QTE', "Relèvement vrai de l'avion vu de la station (radiale vraie)", 'V'),
('TOC', "Top Of Climb : fin de montée", 'VI'), ('TOD', "Top Of Descent : début de descente", 'VI'), ('ISA', "Atmosphère standard OACI", 'VI'),
('M', "Nombre de Mach = Vp / a", 'VI'), ('a', "Vitesse du son locale", 'VI'),
('WGS84', "Référentiel géodésique de l'aviation et du GPS", 'I'), ('MGRS', "Grille UTM militaire, adressage alphanumérique (format OTAN au sol)", 'I'),
('UTM', "Mercator transverse universelle : 60 fuseaux de 6°", 'II'), ('NM', "Mile nautique (1 852 m)", 'I'), ('SM', "Statute mile (1 609 m)", 'I'),
('UTC', "Temps universel coordonné, l'heure « Z » de l'aviation", 'III'), ('UT1', "Temps universel lié à la rotation de la Terre (TU)", 'III'),
('TAI', "Temps atomique international", 'III'), ('LMT', "Heure solaire moyenne du lieu", 'III'), ('LOC', "Heure légale", 'III'),
('BIPM', "Bureau international des poids et mesures, qui établit l'UTC", 'III'), ('LS / CS', "Lever et coucher du Soleil", 'III'),
('AIRAC', "Cycle de mise à jour de 28 jours", 'II'), ('VAC', "Carte d'approche et d'atterrissage à vue", 'II'), ('ERC', "Carte de radionavigation en route", 'II'),
('SID', "Départ normalisé aux instruments", 'II'), ('STAR', "Arrivée normalisée aux instruments", 'II'), ('IAC', "Carte d'approche aux instruments", 'II'),
('ADC', "Carte d'aérodrome", 'II'), ('GNC', "Global Navigation Chart, 1:5 000 000", 'II'), ('JNC', "Jet Navigation Chart, 1:2 000 000", 'II'),
('ONC', "Operational Navigation Chart, 1:1 000 000", 'II'), ('TPC', "Tactical Pilotage Chart, 1:500 000", 'II'), ('JOG', "Joint Operations Graphic, 1:250 000", 'II'),
('MEF', "Maximum Elevation Figure : point le plus haut d'une case, obstacles compris", 'II'), ('RTBA', "Réseau très basse altitude", 'II'),
('EFB', "Electronic Flight Bag : tablette de cartes vectorielles", 'II'), ('MSA', "Altitude minimale de secteur", 'II'),
('JTAC', "Contrôleur au sol de l'appui aérien (donne les positions en MGRS)", 'I'), ('BRA', "Bearing, Range, Altitude : relèvement, distance, altitude d'une menace", 'V'),
('AWACS', "Avion radar de détection et de contrôle (E-3F)", 'V'), ('PT', "Point tournant", 'V'),
]

T = []
def tab(d, title, head, rows):
    code = next(c['code'] for c in CH if c['k'] == d)
    T.append(dict(id=f't-{d}-{len(T)}', d=d, code=code, title=title, head=head, rows=rows))

tab('terre', 'Points cardinaux', ['Point', 'Cap'], [['N', '000°'], ['NE', '045°'], ['E', '090°'], ['SE', '135°'], ['S', '180°'], ['SW', '225°'], ['W', '270°'], ['NW', '315°']])
tab('terre', 'Orthodromie et loxodromie', ['Caractéristique', 'Orthodromie', 'Loxodromie'], [
    ['Distance', 'La plus courte', 'Plus longue (selon la latitude)'], ['Cap', 'Variable tout le long', 'Constant'],
    ['Sur une carte Mercator', 'Courbe', 'Droite'], ['Usage', 'Long-courriers, grandes traversées', 'Cap constant sur courtes et moyennes distances']])
tab('terre', 'Unités à connaître', ['Unité', 'Valeur'], [
    ['1 NM', '1 852 m'], ['1 NM en pieds', '6 076 ft (≈ 6 000 ft)'], ['Circonférence de la Terre', '40 000 km = 21 600 NM'], ['1 ft', '0,3048 m'],
    ['1 m', '3,2808 ft'], ['1 km', '3 281 ft'], ['1 inch', '2,54 cm'], ['1 SM', '1 609 m'], ["1' de latitude", '1 NM']])
tab('terre', 'Conversions rapides', ['De → vers', 'Règle'], [['NM → km', '× 2, puis − 10 %'], ['km → NM', '÷ 2, puis + 10 %'], ['ft → m', '× 0,3'], ['m → ft', '× 3, puis + 10 %']])
tab('terre', 'La règle 19986532', ['Angle', 'cos', 'sin'], [
    ['0°', '1', '0'], ['10°', '1', '0,2'], ['20°', '0,9', '0,3'], ['30°', '0,9', '0,5'], ['40°', '0,8', '0,6'], ['50°', '0,6', '0,8'],
    ['60°', '0,5', '0,9'], ['70°', '0,3', '0,9'], ['80°', '0,2', '1'], ['90°', '0', '1']])
tab('terre', 'Coordonnées : formats et précision', ['Format', 'Exemple ou valeur'], [
    ['DMS (format AIP)', 'N43°26\'11" E005°12\'54"'], ['DM décimales (FMS, avions d\'armes)', "N43°26.18' E005°12.90'"], ['Degrés décimaux (logiciels, SIG)', '43.4364 / 5.2150'],
    ["0,01' de latitude", '≈ 18,5 m'], ['1" de latitude', '≈ 31 m'], ['DM à 2 décimales', 'Précision ≈ 20 m']])
tab('terre', 'MGRS : précision', ['Nombre de chiffres', 'Précision'], [['4', '1 km'], ['6', '100 m'], ['8', '10 m'], ['10', '1 m']])
tab('terre', 'Le grand cercle', ['Élément', 'Valeur'], [['Grand cercle', '21 600 NM'], ['Demi-grand cercle', '10 800 NM'], ['Quart de grand cercle', '5 400 NM'],
    ['Nœuds', 'Latitude 0°'], ['Vertex', 'Latitude maximale'], ['Nœud → vertex', '90° de longitude']])
tab('cartes', 'Propriétés d\'une projection', ['Propriété', 'Ce qui est conservé'], [['Conformité', 'Les angles (routes justes) : toutes les cartes de navigation'],
    ['Équivalence', 'Les surfaces (non utilisée en aéronautique)'], ['Équidistance', 'Les distances, dans certaines directions seulement']])
tab('cartes', 'Projections utilisées', ['Projection', 'Nom courant', 'Usage'], [
    ['Plane directe', 'Stéréographique polaire', 'Régions polaires'], ['Cylindrique directe', 'Mercator', 'Zones équatoriales, routes loxodromiques'],
    ['Conique directe', 'Lambert', 'Latitudes moyennes, la majorité des cartes aéro'], ['Cylindrique transverse', 'Mercator transverse / UTM', 'Cartes topo, JOG 1:250 000, MGRS']])
tab('cartes', 'Synthèse des projections', ['Projection', 'Surface', 'Méridiens', 'Loxodromie', 'Orthodromie', 'Échelle', 'Zone d\'emploi'], [
    ['Mercator', 'Cylindre (équateur)', 'Droites parallèles', 'Droite', 'Courbe', 'Varie en 1/cos L', 'Équateur'],
    ['Lambert', 'Cône sécant', 'Droites convergentes', 'Courbe', '≈ droite', 'Quasi constante', 'Latitudes moyennes'],
    ['Stéréo polaire', 'Plan (pôle)', 'Droites rayonnantes', 'Courbe', '≈ droite', 'Croît depuis le pôle', 'Pôles'],
    ['UTM', 'Cylindre (méridien)', 'Courbes (sauf méridien central)', 'Courbe', '≈ droite sur petite distance', 'Quasi constante dans un fuseau', 'Grande échelle, toutes latitudes']])
tab('cartes', 'Cartes militaires (OTAN)', ['Carte', 'Échelle', 'Usage'], [
    ['GNC', '1:5 000 000', 'Planification globale, convoyages'], ['JNC', '1:2 000 000', 'Haute altitude, grande vitesse'], ['ONC', '1:1 000 000', 'Moyenne et basse altitude'],
    ['TPC', '1:500 000', 'Navigation tactique basse altitude'], ['JOG', '1:250 000', 'Basse altitude détaillée, appui au sol, MGRS'], ['Cartes topographiques', '1:50 000 et plus', 'Ciblage, attaque, reconnaissance']])
tab('cartes', 'Les 4 parties d\'une VAC', ['Partie', 'Contenu'], [['APP', 'Approche à vue (≈ 1:250 000) : espaces, points de report, itinéraires, altitudes, fréquences'],
    ['ATT', 'Atterrissage à vue (1:25 000 à 1:50 000) : pistes, QFU, tour de piste, zones à éviter'], ['SOL', 'Mouvements au sol : voies, points d\'arrêt, parkings'], ['TXT', 'Pages texte : statut, horaires, consignes, avitaillement, péril animalier']])
tab('cartes', 'Cartes Jeppesen', ['Numéro', 'Carte'], [['10-9 / 10-9A', "Carte d'aérodrome"], ['10-2', 'Arrivées (STAR)'], ['10-3', 'Départs (SID)'], ['11-1, 11-2…', 'Approches aux instruments'], ['ENROUTE', 'Cartes de croisière']])
tab('cartes', 'Carte d\'approche, de haut en bas', ['Zone', 'Contenu'], [['1 · En-tête', 'Ville, aérodrome, code OACI, procédure, dates'],
    ['2 · Briefing strip', 'Fréquences, axe final, altitudes clés, approche interrompue, MSA en haut à droite'], ['3 · Plan view', 'Vue de dessus : trajectoire, navaids'],
    ['4 · Profile view', 'Vue en coupe : FAF, paliers, MAPt'], ['5 · Minima', 'DA(H) ou MDA(H), visibilité ou RVR par catégorie']])
tab('cartes', 'Formats de cartes', ['Format', 'Avantages', 'Limites'], [
    ['Papier', 'Fiable, sans panne, vision d\'ensemble, annotable', 'Encombrant, se périme, mise à jour manuelle'],
    ['Numérique raster', 'Même rendu que le papier, position de l\'avion affichée', 'Zoomer n\'ajoute pas de détail ; figée à la date du scan'],
    ['Numérique vectoriel', 'Affichage adapté au zoom, filtres, mise à jour AIRAC, alertes', 'Dépend de l\'énergie, vision tunnel, erreur de base inaperçue, datum à surveiller']])
tab('temps', 'Les dates de l\'année', ['Événement', 'Date'], [['Équinoxe de printemps (point vernal)', '≈ 21 mars'], ['Solstice d\'été (tropique du Cancer)', '≈ 21 juin'],
    ['Équinoxe d\'automne', '≈ 21 septembre'], ['Solstice d\'hiver (tropique du Capricorne)', '≈ 21 décembre'], ['Périhélie (147 millions de km)', '≈ 4 janvier'], ['Aphélie (152 millions de km)', '≈ 4 juillet']])
tab('temps', 'Les différentes heures', ['Heure', 'Définition', 'À retenir'], [
    ['TU (UT1)', 'Rotation de la Terre, héritier du GMT', 'Pas uniforme'], ['UTC (« Z »)', 'Horloges atomiques, recalée sur UT1', 'Écart max 0,9 s ; TAI = UTC + 37 s ; fin des recalages le 20 mai 2027'],
    ['LMT', 'Heure solaire moyenne du lieu', 'UTC + longitude ÷ 15 ; 4 min par degré'], ['Heure légale (LOC)', 'Fixée par la loi', 'France : UTC+1 en hiver, UTC+2 en été']])
tab('temps', 'Salon, un jour de novembre à 12:00Z', ['Heure', 'Valeur'], [['UTC', '12:00Z'], ['TU (UT1)', '≈ 12:00'], ["LMT (005°06' E)", '≈ 12:20'], ['Heure légale (UTC+1)', '13:00'], ['Heure légale en été', '14:00']])
tab('temps', 'Jour et nuit aéronautiques', ['Élément', 'Valeur'], [['Aube, crépuscule civil', 'Centre du Soleil à 6° sous l\'horizon'], ['Durée en France', '≈ 30 min'],
    ['Durée minimale (équateur)', '21 min'], ['Nuit aéronautique (France, EASA)', 'Coucher + 30 min jusqu\'au lever − 30 min'], ['Aux tropiques', '± 15 min']])
tab('orient', 'Cap, route, relèvement, gisement', ['Angle', 'Mesuré de… vers…', 'Signe'], [['Cap (C)', 'Nord → axe de l\'avion', '000 à 360°'], ['Route (R)', 'Nord → trajectoire sol', '000 à 360°'],
    ['Dérive (X)', 'Cap → route', 'Droite +, gauche −'], ['Relèvement (Z)', 'Nord → repère', '000 à 360°'], ['Gisement (Gt)', 'Axe de l\'avion → repère', 'Droite +, gauche − (1 h = 30°)']])
tab('orient', 'Les codes Q', ['Code', 'Relèvement', 'Vu de…', 'Utilité'], [['QDM', 'Magnétique de la station', "L'avion", 'Route magnétique pour rejoindre la station'],
    ['QUJ', 'Vrai de la station', "L'avion", 'Même chose en vrai'], ['QDR', "Magnétique de l'avion", 'La station', 'QDR = QDM ± 180°'], ['QTE', "Vrai de l'avion", 'La station', 'Radiale vraie']])
tab('orient', 'Les Nords', ['Nord', 'Définition', 'Qui l\'utilise'], [['Vrai (Nv)', 'Méridien vers le pôle géographique', 'Cartes, centrale inertielle, GPS'],
    ['Magnétique (Nm)', 'Composante horizontale du champ terrestre', 'Méridien magnétique du lieu'], ['Compas (Nc)', 'Indiqué par le compas, faussé par l\'avion', 'Compas de bord'], ['Grille', 'Réseau de droites parallèles', 'Navigation polaire']])
tab('orient', 'Les signes', ['Grandeur', 'Positif', 'Négatif', 'Mesurée de… vers…'], [['Déclinaison Dm', 'Est', 'Ouest', 'Nv → Nm'], ['Déviation d', 'Est', 'Ouest', 'Nm → Nc'],
    ['Dérive X', 'Droite', 'Gauche', 'Cap → route'], ['Gisement Gt', 'Droite', 'Gauche', 'Axe avion → repère']])
tab('orient', 'Passer du compas au vrai', ['Étape', 'Formule'], [['Compas → magnétique', 'Cm = Cc + d'], ['Magnétique → vrai', 'Cv = Cm + Dm'], ['Cap → route', 'R = C + X'],
    ['Cap → relèvement', 'Z = C + Gt'], ['Du vrai vers le compas', 'On soustrait']])
tab('orient', 'Le champ magnétique', ['Élément', 'À retenir'], [['Origine', 'Noyau externe liquide (fer, nickel) : dynamo'], ['Intensité', '≈ 25 à 65 µT'],
    ['Inclinaison', '+90° au pôle Nord magnétique, 0° à l\'équateur magnétique, −90° au pôle Sud'], ['Dérive du pôle Nord magnétique', '≈ 36 km/an vers la Sibérie'],
    ['Compas inutilisable', 'H < 6 µT (inclinaison ≈ 83°), blackout sous 2 µT'], ['Dm à Salon', '≈ 3° E']])
tab('orient', 'Le vent', ['Élément', 'Formule ou règle'], [['Convention', 'Donné d\'où il vient, par rapport au Nord vrai'], ['Vent effectif', 'Vd = V × cos θ (face −, arrière +)'],
    ['Vent traversier', 'Vt = V × sin θ'], ['Facteur de base', 'Fb = 60 / Vp'], ['Dérive', 'X ≈ Fb × Vt (fiable jusqu\'à 15-20°)'], ['Vent traversier à partir de la dérive', 'Vt = X / Fb']])
tab('orient', 'Le facteur de base par avion', ['Avion', 'Vp', 'NM/min', 'Fb', '1 NM =', 'X pour 20 kt de travers'], [
    ['Cirrus SR20', '120 kt', '2', '0,5', '30 s', '10°'], ['Cirrus SR22', '150 kt', '2,5', '0,4', '24 s', '8°'], ['Pilatus PC-7', '180 kt', '3', '≈ 0,33', '20 s', '≈ 7°'],
    ['CASA CN235', '240 kt', '4', '0,25', '15 s', '5°'], ['A400M', '300 kt', '5', '0,2', '12 s', '4°'], ['Alphajet', '360 kt', '6', '≈ 0,17', '10 s', '≈ 3°'],
    ['Rafale', '420 kt', '7', '≈ 0,14', '≈ 8,6 s', '≈ 3°'], ['Mirage 2000', '480 kt', '8', '0,125', '7,5 s', '2,5°']])
tab('orient', 'Règle du 1/60 et corrections', ['Règle', 'Formule'], [['1/60', 'Angle (°) ≈ 60 × écart / distance'], ['Dérive en secondes', 'X° = écart (s) / temps écoulé (min)'],
    ['Retour sur la route', 'Y° = écart (s) / temps restant (min)'], ['Recalage en temps', 'Retard par minute = ΔT / temps écoulé, reporté sur la branche']])
tab('vit', 'Les vitesses air', ['Vitesse', 'Sigle anglais', 'Comment on l\'obtient'], [['Vi', 'IAS', 'Lue sur l\'anémomètre'], ['Vc', 'CAS', 'Vc = Ki × Vi (erreurs d\'instrument et de position)'],
    ['Vp', 'TAS', 'Vp = K × Vc (compressibilité, densité)'], ['Vs', 'GS', 'Vitesse sol : Vs ≈ Vp + Vd']])
tab('vit', 'Vc 300 kt en atmosphère standard', ['Niveau', 'Vp', 'Mach'], [['Sol', '300 kt', '0,45'], ['FL100', '345 kt', '0,54'], ['FL200', '400 kt', '0,65'], ['FL300', '466 kt', '0,79'], ['FL360', '511 kt', '0,89']])
tab('vit', 'Vitesse du son', ['Où', 'a'], [['Au sol, ISA (15 °C)', '≈ 661 kt'], ['FL350, ISA (−54 °C)', '≈ 576 kt'], ['Au-dessus de la tropopause (−56,5 °C)', '≈ 573 kt, constante'], ['Formule', 'a ≈ 38,94 × √T (T en kelvins)']])
tab('vit', 'Atmosphère standard (ISA)', ['Paramètre', 'Valeur'], [['Température au niveau de la mer', '15 °C'], ['Pression au niveau de la mer', '1 013,25 hPa'], ['Masse volumique', '1,225 kg/m³'],
    ['Gradient', '−2 °C par 1 000 ft (−6,5 °C/km)'], ['Tropopause', '36 089 ft (11 km)'], ['Au-dessus de la tropopause', '−56,5 °C constante'], ['Formule', 'T ISA ≈ 15 − 2 × FL / 10']])
tab('vit', 'En montée', ['À… constante', 'Vp', 'Mach', 'Vc'], [['Vc', 'Augmente', 'Augmente', 'Constante'], ['Mach', 'Diminue', 'Constant', 'Diminue'], ['Vp', 'Constante', 'Augmente', 'Diminue']])
tab('vit', 'En descente', ['À… constante', 'Vp', 'Mach', 'Vc'], [['Vc', 'Diminue', 'Diminue', 'Constante'], ['Mach', 'Augmente', 'Constant', 'Augmente'], ['Vp', 'Constante', 'Diminue', 'Augmente']])
tab('vit', 'Valeurs moyennes en montée et en descente', ['Phase', 'Niveau de lecture', 'Exemple'], [['Montée (jusqu\'au TOC)', 'Départ + 2/3 de l\'écart', 'FL060 → FL330 : FL240'],
    ['Descente (depuis le TOD)', 'Départ − 1/2 de l\'écart (le milieu)', 'FL380 → FL100 : FL240']])
tab('vit', 'Pente et vitesse verticale', ['Grandeur', 'Formule'], [['Pente en degrés', 'Pente (°) ≈ ΔFL / D'], ['Base', '1° ≈ 100 ft par NM'], ['Pente en %', 'Pente (%) ≈ Δalt (ft) / (60 × D)'],
    ['Degrés et %', 'Pente (°) ≈ 0,6 × pente (%) ; 3° ≈ 5 %'], ['Vz avec la pente en %', 'Vz ≈ Vs × pente (%)'], ['Vz avec la pente en degrés', 'Vz ≈ (Vs / 60) × pente (°) × 100']])
tab('vit', 'Vz sur une pente de 3°', ['Vs', 'Vz'], [['120 kt', '600 ft/min'], ['140 kt', '700 ft/min'], ['180 kt', '900 ft/min'], ['240 kt', '1 200 ft/min'], ['300 kt', '1 500 ft/min'], ['420 kt', '2 100 ft/min']])
tab('vit', 'Vitesse et NM par minute', ['Vitesse', 'NM/min'], [['120 kt', '2'], ['180 kt', '3'], ['240 kt', '4'], ['300 kt', '5'], ['360 kt', '6'], ['420 kt', '7'], ['480 kt', '8'], ['540 kt', '9']])
tab('vit', 'Le triangle des vitesses', ['Vecteur', 'Direction', 'Longueur'], [['Air', 'Cap', 'Vp'], ['Vent', 'Là où il souffle (vent du 300 → flèche vers 120)', 'Force du vent'], ['Sol', 'Route', 'Vs']])
tab('vit', 'Ce qu\'on cherche avec le triangle', ['On connaît', 'On trouve', 'Quand'], [['Cap, Vp, vent', 'Route, Vs', 'Suivi en vol'], ['Route, Vp, vent', 'Cap, Vs', 'Préparation'], ['Cap, Vp, route, Vs', 'Le vent', 'En vol, avec le GPS']])
tab('aaf', 'Les deux faces de l\'AAF 51', ['Face', 'Ce qu\'on y calcule'], [['Recto', 'Proportions : vitesse, temps, distance, consommation, conversions ; Vp, altitude vraie, Mach'], ['Verso', 'Le vent : dérive, Vs, cap, route ou vent']])
tab('aaf', 'Exemples du cours (recto)', ['Données', 'Résultat'], [['23 NM en 17 min', 'Vs ≈ 81 kt'], ['450 kt pendant 7 min', '52,5 NM'], ['730 NM', '≈ 1 352 km'], ['5 000 ft, +5 °C, Vc 170 kt', 'Vp ≈ 183 kt'],
    ['8 000 ft, +15 °C', 'Altitude vraie ≈ 8 500 ft'], ['Ts −25 °C, M 0,84', 'Vp ≈ 516 kt'], ['Vp 300 kt', 'Ts = Ti − 12 °C']])
tab('aaf', 'Exemples du cours (verso)', ['Données', 'Résultat'], [['Vent 195/25, cap 230, Vp 180', 'Vs 160 kt, X 5° D, route 235°'], ['Vp 150, vent 245/40, route 210', 'Cap 218°, X 8° G, Vs ≈ 116 kt'],
    ['Cap 108, Vp 480, route 109, Vs 530', 'Vent 298/50'], ['Vp 180 ; cap 100 → X 8° G ; cap 185 → X 4° D', 'Vent ≈ 162/26']])

cards = []; cnt = {}
for d, q, a, e, n in C:
    cnt[d] = cnt.get(d, 0) + 1
    c = dict(id=f'{d}-{cnt[d]}', d=d, q=q, a=a, e=e)
    if n: c['n'] = n
    cards.append(c)
lex = [dict(id='sg-' + ''.join(ch for ch in s if ch.isalnum()) + ('-min' if s in ('d', 'a') else ''), s=s, def_=df, p=p) for s, df, p in LEX]
for l in lex: l['def'] = l.pop('def_')
assert len({l['id'] for l in lex}) == len(lex), 'ids de sigles en double'
meta = dict(key='nav_coeur_v1', title='Par cœur · Navigation', intro="Les questions de cours de NAV (chapitres I à VII) à apprendre par cœur.",
            lexWord='sigles et symboles', nSub='Tu tapes la valeur : conversions, facteurs de base, vitesses du son, Vz, exemples du cours',
            sIcon='🔤', sTitle='Sigles', sSub='On te donne la définition, tu tapes le sigle ou le symbole', sPlaceholder='Le sigle ou le symbole', sCaps=False,
            lexLabel='Sigle', note='Tiré du cours de navigation 2027 (CNE Pinaud). Le chapitre IV et le VIII sont des exercices : entraîne-toi dessus avec Mission NAV.')
json.dump(dict(meta=meta, chapters=CH, cards=cards, lex=lex, tables=T), open(os.path.join(HERE, 'data_nav.json'), 'w'), ensure_ascii=False)
print(len(cards), 'cartes', sum(1 for c in cards if c.get('n')), 'chiffres', len(lex), 'sigles', len(T), 'tableaux')
