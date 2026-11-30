window.DUNGEONS_FR = window.DUNGEONS_FR || {};
window.DUNGEONS_FR["ruins-of-lordaeron"] = {
  "id": "ruins-of-lordaeron", "lastChecked": "2026-11-23",
  "name": "Ruines de Lordaeron",
  "subtitle": "Les restes du Fléau hantent la capitale brisée au-dessus de Fossoyeuse",
  "faction": "Both",
  "zone": "Clairières de Tirisfal (Ruines de Lordaeron, au-dessus de Fossoyeuse)",
  "entrance": "1) Rendez-vous dans les Clairières de Tirisfal. Horde : prenez le zeppelin d'Orgrimmar pour Tirisfal (les Taurens et les Éolides prennent d'abord les zeppelins de Mulgore), ou descendez à cheval vers le sud depuis Brill ; le point de vol le plus proche est Fossoyeuse. 2) Entrez dans les ruines à la surface, devant Fossoyeuse. Ne prenez pas les ascenseurs de Fossoyeuse : le donjon se trouve en surface. 3) Le portail est derrière une herse en fer, du côté est de la grande cour, en haut des escaliers sur la gauche après la porte principale de Fossoyeuse (vers 70-72, 11 sur la carte de Fossoyeuse, soit environ 62.7, 67.2 sur la carte des Clairières de Tirisfal ; /way Undercity 70 10 fonctionne). Alliance : prenez le bateau du port de Hurlevent pour Auberdine, puis le bateau pour Port de Menethil, et restez à bord jusqu'à Austrivage (les Éolides peuvent aussi prendre le portail de la tour des Mages de Hurlevent vers Dalaran). Remontez vers le nord par les Contreforts de Hautebrande, contournez Dalaran et traversez la Forêt des Pins-Argentés, traversez le lac Lordamere à la nage vers le nord jusqu'à Tirisfal, puis suivez la route qui fait le tour de Fossoyeuse. Les joueurs de l'Alliance sont marqués JcJ près de la ville et les gardiens des âmes sont rares : formez votre groupe avant de partir et entrez directement. Le capitaine Truman se tient juste après le portail, sur la gauche.",
  "levels": { "min": 15, "max": 22, "recommended": "16-19" },
  "players": 5,
  "estimatedClear": null,
  "overview": "Un vaste donjon à ciel ouvert dans les rues dévastées de l'ancienne capitale humaine. Ce n'est pas un couloir : le groupe progresse le long d'une boucle grossièrement en U faite de ruelles, de cours, de tours et de cimetières. Le danger vient surtout des packs de trash denses et serrés et des patrouilles, plus que de mécaniques de boss complexes. Quatre boss se trouvent à découvert et deux autres sont invoqués par des événements à vagues : Viktor le Vil dans la cheminée d'une maison incendiée et L'Abandonné près d'une statue du marché. Le donjon se termine par le nécromancien Rath'mael, dans le cimetière.",
  "lore": "La cité de Lordaeron est tombée lorsque le prince Arthas est rentré chez lui et a assassiné son père ; les Réprouvés ont ensuite bâti Fossoyeuse dans les cryptes royales sous les ruines. En surface, la ville en ruine grouille toujours du Fléau : goules, abominations, banshees et squelettes sans repos. Aujourd'hui, les Réprouvés veulent reprendre la surface, tandis que des soldats de l'Alliance qui n'ont jamais oublié le royaume s'infiltrent en terre hostile à la recherche de leurs morts et des reliques de l'ancienne couronne.",
  "tips": [
    "Pullez prudemment. Les packs sont collés les uns aux autres et les patrouilles se déplacent vite : un pull imprudent attire souvent deux ou trois groupes d'un coup.",
    "Tuez les Banshees hurlantes en priorité. Stridence assourdissante réduit un joueur au silence pendant 4 secondes, et un soigneur silencé est la cause de wipe la plus fréquente.",
    "Prévoyez de quoi guérir les poisons. Croc-Flétri, Viktor et les araignées appliquent tous des poisons, et les goules peuvent propager la Peste de goule, un débuff de 30 minutes qui vous ralentit et réduit vos dégâts. Dissipez-la immédiatement.",
    "Les Golems de chair frappent fort et projettent les joueurs. Ramenez-les sur une zone déjà nettoyée pour que personne ne soit projeté dans un pack frais.",
    "Ne lancez les événements de Viktor (cheminée) et de L'Abandonné (statue) qu'avec toute votre vie et tout votre mana, car il y a peu de temps mort entre les vagues. Laisser en vie un instant le dernier add d'une vague permet aux lanceurs de sorts de boire.",
    "Les Guetteurs de pierre (des gargouilles qui ressemblent à des statues dans les étages) utilisent Léthargie de pierre, qui les rend insensibles aux dégâts physiques pendant qu'ils se soignent. Passez aux sorts ou changez de cible jusqu'à la fin de l'effet.",
    "Dissipez l'Armure de givre des Mages squelettes pour les tuer plus vite.",
    "Fouillez les tours à la recherche de l'Écu de Lordaeron avant de partir. Il change de place d'une instance à l'autre et n'a aucun marqueur sur la mini-carte.",
    "Les joueurs de la Horde devraient prendre les quatre quêtes de ville (Fossoyeuse, Tirisfal, Pins-Argentés) avant d'entrer. Les guides conseillent d'y aller au niveau 16-17, car les ruines sont rudes en dessous du niveau 17."
  ],
  "quests": [
    {
      "name": "La colère de Rath’mael",
      "faction": "Horde",
      "giver": "Nécrogarde Kristof",
      "location": "Clairières de Tirisfal, sur la route entre Brill et Fossoyeuse (vers 65.2, 60.1). Nécessite d'avoir terminé la suite de quêtes Patrouille d’arrière-garde.",
      "objective": "Tuer Rath'mael, le dernier boss des Ruines de Lordaeron.",
      "rewards": ["Au choix : Bardiche des Réprouvés ou Bâton noueux de nécromancien", "4 600 PX", "150 points de réputation auprès de Fossoyeuse"]
    },
    {
      "name": "Une requête apeurée",
      "faction": "Horde",
      "giver": "Tabitha Tissecœur (parfois orthographiée Tabetha)",
      "location": "Le Sépulcre, Forêt des Pins-Argentés (vers 44.6, 42.9)",
      "objective": "Retrouver le corps d'Edward Tissecœur dans le donjon. Il gît du côté ouest du cimetière de Rath'mael, près d'un pack de goules.",
      "rewards": ["Au choix : Couteau d’Edward ou Crispins de Tabitha", "4 600 PX", "150 points de réputation auprès de Fossoyeuse"]
    },
    {
      "name": "Justice de la Lumière",
      "faction": "Horde",
      "giver": "Morbin Plaie-lumineuse",
      "location": "Fossoyeuse (vers 57.8, 89.7)",
      "objective": "Récupérer 25 Membres intacts sur les morts-vivants du donjon.",
      "rewards": ["Au choix : La Raccommodeuse ou Manchettes de pièces détachées", "45 pièces d'argent", "4 600 PX", "150 points de réputation auprès de Fossoyeuse"]
    },
    {
      "name": "La peste nouvelle",
      "faction": "Horde",
      "giver": "Theodore Griffs",
      "location": "L'Apothicarium, Fossoyeuse (vers 46.7, 71.9). Nécessite la suite de quêtes Une recette mortelle, qui commence auprès de l'apothicaire Renferrel au Sépulcre.",
      "objective": "Récupérer la Souche hautement toxique sur Croc-Flétri.",
      "rewards": ["Au choix : Croc-de-peste ou Gants chancreux", "5 450 PX"]
    },
    {
      "name": "Tourment interminable",
      "faction": "Horde",
      "giver": "Tête abominable (butin du baron, environ 41 % selon une source)",
      "location": "Commence dans le donjon. À rendre au maître apothicaire Faranell, à l'Apothicarium de Fossoyeuse.",
      "objective": "Apporter la Tête abominable à Faranell. Ensuite, réunir de la Cloquette (une plante en pot derrière les herboristes de Fossoyeuse), du Calot toxique (vendu par Tawny Grisette, dans la partie haute du quartier Marchand) et de l'Essence d'agonie (vendue par Ezekiel Graves, au quartier des Voleurs). Utilisez le Sérum sifflant sur le corps depuis la rambarde à l'étage de l'Apothicarium, puis revenez faire votre rapport.",
      "rewards": ["Au choix : Fendoir monstrueux, Voile sépulcral ou Chevalière du baron abattu", "3 450 PX (environ 5 100 PX pour toute la suite)"]
    },
    {
      "name": "Écu de Lordaeron",
      "faction": "Both",
      "giver": "Écu de Lordaeron (objet cliquable dans le donjon, emplacement aléatoire)",
      "location": "Emplacements possibles : en haut de la tour près de la cour des araignées ; derrière la porte de la cour des araignées, près de la crypte à la fontaine, gardé par une banshee ; en haut de la tour après L'Abandonné ; au sol de la salle de l'escalier verrouillée, en face de la cour de Bjork ; sur le mur derrière le pavillon de Bjork ou derrière le petit temple après lui. À rendre à Oran Snakewrithe (quartier de la Magie, Fossoyeuse) pour la Horde, ou à Dame Dena Kennedy (Galerie royale, donjon de Hurlevent) pour l'Alliance.",
      "objective": "Ramasser l'Écu et le remettre au PNJ de votre faction.",
      "rewards": ["Petit sac de gemmes", "5 450 PX (Horde) / 6 200 PX (Alliance)"]
    },
    {
      "name": "Abominables créatures",
      "faction": "Alliance",
      "giver": "Capitaine Truman",
      "location": "Dans le donjon ; tournez à gauche juste après l'entrée.",
      "objective": "Récupérer la Tête du Baron sur le baron et la rapporter au capitaine Truman.",
      "rewards": ["Au choix : Fendoir monstrueux, Voile sépulcral ou Chevalière du baron abattu", "3 900 PX"]
    },
    {
      "name": "Insigne ensanglanté",
      "faction": "Alliance",
      "giver": "Insigne ensanglanté (butin des squelettes et autres morts-vivants des ruines)",
      "location": "Commence dans le donjon. À rendre au général Marcus Jonathan, à Hurlevent (Vallée des Héros, vers 69.0, 82.8).",
      "objective": "Récupérer 10 Insignes ensanglantés sur les morts-vivants des ruines.",
      "rewards": ["Au choix : Jambières liées par le devoir ou Armure du souvenir", "45 pièces d'argent", "6 200 PX"]
    },
    {
      "name": "N’oublie pas que je t’aime",
      "faction": "Alliance",
      "giver": "Papier froissé / Lettre tachée de sang, à côté du corps d'Edward Tissecœur",
      "location": "Dans le cimetière, près de Rath'mael. À rendre à la directrice de l'orphelinat Nightingale, place de la Cathédrale, Hurlevent (les sources divergent ; voir les notes).",
      "objective": "Remettre la Lettre tachée de sang. Une quête suivante donne le collier.",
      "rewards": ["Médaillon terni (via la quête suivante)", "6 200 PX"]
    }
  ],
  "map": {
    "description": "Une carte de ville ouverte, sur plusieurs niveaux, et non un couloir. Le portail vous dépose au nord-est, derrière la herse du côté est de l'ancienne cour, où le capitaine Truman attend sur la gauche. Des marches descendent vers l'est jusqu'à la cour des araignées et l'extrémité nord de l'allée du Roi, où patrouille Croc-Flétri, sous des tours qui dominent la rue. De là, l'itinéraire longe le mur est vers le sud, passe devant un groupe de Citoyens fantomatiques, puis bifurque vers l'ouest par un passage jusqu'au baron, qui garde une brèche dans un mur effondré. Au-delà, le chemin débouche sur le cimetière de Lordaeron, clôturé et noyé dans la brume, avec son cercle d'invocation au centre de la carte, où attend Rath'mael. Le sud-ouest est occupé par le belvédère de Lordamere, où patrouille un Golem de chair, avec la maison incendiée de Viktor le Vil tout au fond, au sud-ouest. Au nord du belvédère, la rue du Marché (la place du marché et sa statue) mène à l'événement de L'Abandonné. Une salle d'escalier étroite et une fenêtre donnent accès à la cour de Bjork, avec un pavillon et un petit temple, au nord-ouest. Des chemins de ronde sur les toits et des sommets de tours au nord, gardés par des gargouilles Guetteurs de pierre, relient les niveaux supérieurs. Le groupe termine en redescendant vers le sud-est jusqu'au cimetière pour tuer Rath'mael.",
    "areas": [
      { "id": "ruins-gate", "name": "Porte des ruines", "x": 830, "y": 30, "w": 150, "h": 90, "description": "L'entrée de l'instance, derrière la herse en fer. Le capitaine Truman (donneur de quête de l'Alliance) se tient sur la gauche.", "danger": "low" },
      { "id": "spider-courtyard", "name": "Cour des araignées et allée du Roi (nord)", "x": 790, "y": 150, "w": 190, "h": 170, "description": "Une cour couverte de toiles et l'extrémité nord de l'allée du Roi, remplies de patrouilles d'araignées rapides. Croc-Flétri patrouille ici. Des tours la surplombent, et une porte de la cour mène à un recoin gardé par une banshee près de la crypte à la fontaine (emplacements possibles de l'Écu).", "danger": "medium" },
      { "id": "kings-alley", "name": "Allée du Roi (sud)", "x": 760, "y": 350, "w": 220, "h": 130, "description": "La longue rue qui descend vers le sud le long du mur est. Des Banshees hurlantes y patrouillent, et trois Citoyens fantomatiques marquent le virage vers l'ouest en direction du baron.", "danger": "medium" },
      { "id": "baron-breach", "name": "La brèche du baron", "x": 530, "y": 470, "w": 210, "h": 140, "description": "Une petite arène devant une brèche dans un mur effondré, gardée par le baron et des packs de trois Soldats squelettes et Mages squelettes. Escaladez le pilier brisé et le muret derrière lui pour continuer.", "danger": "high" },
      { "id": "lordaeron-graveyard", "name": "Cimetière de Lordaeron", "x": 400, "y": 250, "w": 250, "h": 180, "description": "Un cimetière clôturé et noyé dans la brume, avec un cercle d'invocation au milieu de la carte. Rath'mael y attend, et le corps d'Edward Tissecœur ainsi que le Papier froissé se trouvent du côté ouest, près d'un pack de goules.", "danger": "high" },
      { "id": "lordamere-overlook", "name": "Belvédère de Lordamere", "x": 190, "y": 470, "w": 310, "h": 140, "description": "Une terrasse dégagée au-dessus du lac Lordamere. Un Golem de chair qui frappe fort y patrouille, et des packs de goules denses s'y serrent les uns contre les autres.", "danger": "high" },
      { "id": "burned-house", "name": "Maison incendiée", "x": 20, "y": 560, "w": 160, "h": 120, "description": "Une maison en ruine tout au fond, au sud-ouest. Allumer le feu dans sa cheminée lance l'événement en cinq vagues de Viktor le Vil.", "danger": "high" },
      { "id": "market-street", "name": "Rue du Marché", "x": 40, "y": 270, "w": 260, "h": 160, "description": "L'ancienne rue commerçante et la place du marché, accessibles depuis le belvédère de Lordamere. Sa statue lance l'événement en trois vagues de L'Abandonné. Le rare Capitaine de Lordaeron peut errer dans les rues ouest voisines.", "danger": "high" },
      { "id": "stair-room", "name": "Salle de l'escalier", "x": 80, "y": 160, "w": 170, "h": 90, "description": "Un bâtiment étroit avec un escalier, en face de la cour de Bjork, avec une porte verrouillée et une fenêtre par laquelle on saute dans la zone de Bjork. Emplacement possible de l'Écu au sol.", "danger": "medium" },
      { "id": "bjork-courtyard", "name": "Cour de Bjork", "x": 30, "y": 20, "w": 330, "h": 120, "description": "Une cour au nord-ouest avec un pavillon et un petit temple. Bjork y patrouille, près de packs de goules. Emplacements possibles de l'Écu sur les murs derrière le pavillon et le temple.", "danger": "medium" },
      { "id": "rooftop-walks", "name": "Tours et chemins de ronde", "x": 400, "y": 30, "w": 360, "h": 110, "description": "Des passerelles dans les étages et des sommets de tours gardés par des gargouilles Guetteurs de pierre. Plusieurs emplacements possibles de l'Écu de Lordaeron se trouvent aux extrémités.", "danger": "medium" }
    ],
    "connections": [
      ["ruins-gate", "spider-courtyard"],
      ["spider-courtyard", "kings-alley"],
      ["spider-courtyard", "rooftop-walks"],
      ["kings-alley", "baron-breach"],
      ["baron-breach", "lordaeron-graveyard"],
      ["baron-breach", "lordamere-overlook"],
      ["lordaeron-graveyard", "lordamere-overlook"],
      ["lordamere-overlook", "burned-house"],
      ["lordamere-overlook", "market-street"],
      ["market-street", "stair-room"],
      ["stair-room", "bjork-courtyard"],
      ["bjork-courtyard", "rooftop-walks"],
      ["bjork-courtyard", "lordaeron-graveyard"]
    ],
    "entrance": "ruins-gate"
  },
  "route": [
    { "step": 1, "area": "ruins-gate", "title": "Préparation à la porte", "instructions": "Alliance : tournez à gauche vers le capitaine Truman et prenez Abominables créatures. Vérifiez que tout le monde a ses quêtes de ville, puis rebuffez. Les joueurs de l'Alliance qui ont retiré leur équipement pour traverser les terres de la Horde peuvent se rééquiper maintenant." },
    { "step": 2, "area": "spider-courtyard", "title": "Araignées et Croc-Flétri", "instructions": "Descendez les marches vers l'est. Vous pouvez sauter par la fenêtre sur la droite pour éviter une partie du trash. Nettoyez les packs d'araignées (Veuves des profondeurs, Rôdeuses venimeuses, Araignées, Rejetons) par petits pulls et surveillez les patrouilles rapides. Croc-Flétri patrouille dans l'allée avec une Araignée et deux Rejetons. Elle n'attire pas les packs voisins : un pull à distance permet de l'isoler. Horde : ramassez la Souche hautement toxique. Fouillez le sommet de la tour voisine et le recoin de la banshee derrière la porte de la cour pour trouver l'Écu." },
    { "step": 3, "area": "kings-alley", "title": "Vers le sud par l'allée du Roi", "instructions": "Longez le mur de gauche (est) vers le sud. Tuez les Banshees hurlantes qui patrouillent après l'emplacement de Croc-Flétri dès qu'elles apparaissent. Quand vous atteignez trois Citoyens fantomatiques, tournez à droite dans le passage qui part vers l'ouest." },
    { "step": 4, "area": "baron-breach", "title": "Le baron", "instructions": "Nettoyez les packs de Soldats squelettes et de Mages squelettes (groupes de trois) devant le baron. Combattez-le avec le tank dos à un mur et les distances écartés. Ramassez sa tête pour votre quête (Tête abominable pour la Horde, Tête du Baron pour l'Alliance). Escaladez ensuite le pilier brisé et le muret derrière lui ; les chasseurs et les démonistes doivent d'abord renvoyer leur familier pour qu'il ne parte pas dans d'autres packs." },
    { "step": 5, "area": "lordaeron-graveyard", "title": "Longer le cimetière", "instructions": "Dirigez-vous vers le cimetière clôturé et son cercle d'invocation, mais ne nettoyez que son côté droit (sud) pour l'instant. Rath'mael est gardé pour la fin. Continuez vers le sud-ouest en direction du belvédère." },
    { "step": 6, "area": "lordamere-overlook", "title": "Belvédère de Lordamere", "instructions": "Nettoyez les packs de goules (3 ou 4 goules chacun, tuez la Goule décharnée en premier) un par un. Ramenez le Golem de chair qui patrouille sur une zone nettoyée pour que sa projection n'envoie personne dans un pack frais. Tuez toute Monstruosité vivante isolément." },
    { "step": 7, "area": "burned-house", "title": "Viktor le Vil (événement)", "instructions": "Reposez-vous jusqu'à être au maximum, puis allumez le feu dans la cheminée de la maison incendiée. Cinq vagues d'adds arrivent avec peu de temps mort, puis Viktor entre en jeu à la vague 6. Tankez chaque vague et focalisez une cible à la fois. Les soigneurs gardent leur mana pour Viktor, qui frappe fort et utilise Poison de sangsue. Facultatif, mais le butin en vaut la peine." },
    { "step": 8, "area": "market-street", "title": "L'Abandonné (événement)", "instructions": "Partez vers le nord depuis le belvédère jusqu'à la rue du Marché, nettoyez la rue et reposez-vous. Utilisez la statue aux yeux verts lumineux pour lancer l'événement : trois vagues de morts-vivants, puis L'Abandonné à la vague 4. Interrompez ou étourdissez Drain de vie et écartez-vous pour Nova de givre. Fouillez la tour après cette zone pour trouver l'Écu. Si le rare Capitaine de Lordaeron est présent dans les rues ouest, tuez-le ici (Horde uniquement ; voir Rares)." },
    { "step": 9, "area": "stair-room", "title": "Salle de l'escalier", "instructions": "Traversez le bâtiment étroit avec l'escalier (regardez au sol de la salle verrouillée pour l'Écu) et sautez par la fenêtre dans la zone de Bjork." },
    { "step": 10, "area": "bjork-courtyard", "title": "Bjork", "instructions": "Nettoyez d'abord les packs de goules près de la patrouille de Bjork, puis pullez-le seul et placez-le dos à un mur. Les lanceurs de sorts arrêtent d'incanter pendant les 3 secondes de son Bouclier antimagie. Fouillez les murs derrière le pavillon et le petit temple pour trouver l'Écu." },
    { "step": 11, "area": "rooftop-walks", "title": "Tours et toits (facultatif)", "instructions": "Si vous n'avez toujours pas trouvé l'Écu, vérifiez les extrémités des chemins sur les toits et les sommets des tours. Utilisez des sorts sur les Guetteurs de pierre pendant Léthargie de pierre. Les Guetteurs de pierre peuvent aussi laisser tomber les Gants de soigneur de pourriture." },
    { "step": 12, "area": "lordaeron-graveyard", "title": "Rath'mael", "instructions": "Redescendez vers le sud jusqu'au cimetière brumeux. Nettoyez la plateforme et le pack de goules du côté ouest, où se trouvent le corps d'Edward Tissecœur et le Papier froissé (Une requête apeurée / N’oublie pas que je t’aime). Pullez Rath'mael, gardez les CàC écartés autour de lui, interrompez ou étourdissez Choc de flammes et sortez immédiatement du feu au sol. Sa mort termine le donjon." }
  ],
  "trash": [
    { "name": "Veuve des profondeurs / Veuve de couvée, Rôdeuse venimeuse, Araignée, Tarentule, Rejeton", "area": "spider-courtyard", "notes": "Poisons et toiles. Chaque araignée est faible, mais les patrouilles sont rapides et les gros pulls accumulent beaucoup de poison. Pullez de petits groupes et guérissez les poisons." },
    { "name": "Banshee hurlante / Banshee gémissante", "area": "kings-alley", "notes": "À tuer en premier. Stridence assourdissante réduit un joueur au silence pendant 4 secondes, et une malédiction réduit les chances de toucher de la cible. Ne la laissez jamais atteindre le soigneur pendant un combat de boss." },
    { "name": "Citoyen fantomatique", "area": "kings-alley", "notes": "Un groupe de trois marque le virage vers l'ouest en direction du baron." },
    { "name": "Soldat squelette", "area": "baron-breach", "notes": "Des packs de trois gardent le baron et infligent des dégâts physiques constants au tank. Les squelettes laissent tomber l'Insigne ensanglanté (Alliance) et les Manchettes de la mort." },
    { "name": "Mage squelette", "area": "baron-breach", "notes": "Lance Armure de givre sur lui-même. Dissipez-la pour le tuer plus vite." },
    { "name": "Golem de chair", "area": "lordamere-overlook", "notes": "Patrouille sur le belvédère. Frappe fort et projette les joueurs. Combattez-le sur une zone nettoyée." },
    { "name": "Monstruosité vivante", "area": "lordamere-overlook", "notes": "Frappe très fort. Tuez-la rapidement et ne la pullez jamais avec d'autres monstres." },
    { "name": "Goule / Goule décharnée / Goule pestilentielle", "area": "lordamere-overlook", "notes": "Des packs de 3 ou 4 qui infligent de lourds dégâts et se tiennent serrés. Tuez la Goule décharnée en premier. Elles peuvent appliquer la Peste de goule (débuff de 30 minutes qui ralentit et réduit les dégâts) : dissipez-la immédiatement. Les goules laissent tomber l'Épée des déchus." },
    { "name": "Mort-vivant décérébré / Berserker déchu / Squelette", "area": "market-street", "notes": "Le trash générique du Fléau dans les rues ouest et les vagues des événements. Le trash du Fléau peut laisser tomber la Tenue et l'Écharpe de soigneur de pourriture." },
    { "name": "Guetteur de pierre", "area": "rooftop-walks", "notes": "Des gargouilles déguisées en statues dans les étages. Léthargie de pierre les rend insensibles aux dégâts physiques pendant qu'elles régénèrent : utilisez des sorts ou changez de cible. Elles laissent tomber les Gants de soigneur de pourriture (environ 8 %)." }
  ],
  "rares": [
    {
      "name": "Capitaine de Lordaeron",
      "area": "market-street",
      "notes": "Fantôme humain élite rare de niveau 19 qui erre dans les rues ouest ou nord-ouest lors de certaines instances. Utilise Apparition (invisibilité inférieure) et Posture de combat ; à part ça, c'est un simple combat statique. Ne pullez pas les adds restants avec lui. Un guide affirme que les joueurs de l'Alliance ne peuvent pas le tuer et qu'il n'est hostile qu'à la Horde. Le wiki indique qu'il peut être tué par les deux factions.",
      "loot": [
        { "name": "Lame de hantise", "quality": "rare", "slot": "Deux mains", "type": "Épée", "armor": null, "damage": "68 - 102", "speed": 3.8, "dps": 22.4, "stats": [], "effects": ["Équipé : augmente les soins d’un maximum de 33 et les dégâts d’un maximum de 11 pour tous les sorts et effets magiques."], "reqLevel": 22, "itemLevel": 27, "dropRate": null, "wowheadId": 6641, "iconHint": "inv_sword_17", "icon": "inv_sword_17" },
        { "name": "Armure fantôme", "quality": "rare", "slot": "Torse", "type": "Mailles", "armor": 208, "damage": null, "speed": null, "dps": null, "stats": ["+3 Force", "+12 Endurance", "+5 Esprit"], "effects": [], "reqLevel": 22, "itemLevel": 27, "dropRate": null, "wowheadId": 6642, "iconHint": "inv_chest_chain_05", "icon": "inv_chest_chain_05" }
      ]
    }
  ],
  "bosses": [
    {
      "id": "witherfang", "order": 1, "name": "Croc-Flétri", "title": null, "area": "spider-courtyard", "level": "17 Élite", "optional": false,
      "creature": "Une énorme araignée gris-vert boursouflée, aux pattes segmentées et desséchées et aux crochets dégoulinants, qui arpente l'allée couverte de toiles avec quelques petits rejetons.",
      "summary": "Une araignée géante en patrouille, escortée d'une Araignée et de deux Rejetons. Sa seule vraie menace est un poison drainant sur le tank.",
      "abilities": [
        { "name": "Poison de sangsue", "description": "Draine 15 points de vie à la cible toutes les 5 secondes pendant 40 secondes et les transfère à Croc-Flétri. Peut être dissipé.", "important": true, "role": "healer", "icon": "spell_nature_nullifypoison" }
      ],
      "strategy": {
        "tank": "Pullez-la à distance avant que sa patrouille n'atteigne d'autres packs d'araignées. Elle n'attire pas les groupes voisins. Gardez-la avec ses adds.",
        "healer": "Dissipez Poison de sangsue quand vous le pouvez. Sinon, ce sont des dégâts légers et constants sur le tank.",
        "dps": "Les guides ne s'accordent pas sur l'ordre : l'un conseille de tuer Croc-Flétri d'abord puis les adds, un autre de tuer les adds d'abord. Les deux fonctionnent. Concentrez-vous sur le boss si votre soigneur est en difficulté.",
        "general": "Nettoyez les patrouilles d'araignées voisines avant d'engager. Les joueurs de la Horde ramassent la Souche hautement toxique pour La peste nouvelle."
      },
      "loot": [
        { "name": "Ceinturon atrophique", "quality": "rare", "slot": "Taille", "type": "Mailles", "armor": 104, "damage": null, "speed": null, "dps": null, "stats": ["+3 Force", "+7 Endurance"], "effects": [], "reqLevel": 15, "itemLevel": 20, "dropRate": "~26%", "wowheadId": 271201, "iconHint": "inv_belt_21", "icon": "inv_belt_21" },
        { "name": "Patte d’araignée segmentée", "quality": "rare", "slot": "Deux mains", "type": "Bâton", "armor": null, "damage": "50 - 76", "speed": 3.6, "dps": 17.5, "stats": ["+9 Agilité", "+5 Esprit"], "effects": [], "reqLevel": 15, "itemLevel": 20, "dropRate": "~31%", "wowheadId": 271203, "iconHint": "inv_staff_09", "icon": "inv_staff_09" },
        { "name": "Brassards de flétrimorsure", "quality": "rare", "slot": "Poignets", "type": "Cuir", "armor": 37, "damage": null, "speed": null, "dps": null, "stats": ["+4 Agilité"], "effects": ["Équipé : augmente les dégâts et les soins des sorts et effets magiques de 5 au maximum."], "reqLevel": 15, "itemLevel": 20, "dropRate": "~29%", "wowheadId": 271202, "iconHint": "inv_bracer_07", "icon": "inv_bracer_07" }
      ]
    },
    {
      "id": "the-baron", "order": 2, "name": "Le baron", "title": null, "area": "baron-breach", "level": "17 Élite", "optional": false,
      "creature": "Une abomination massive faite de morceaux recousus, à la chair pâle et pourrissante, aux coutures grossières et armée d'un crochet de boucher, coincée dans une brèche d'un mur de la ville.",
      "summary": "Une abomination qui frappe fort et garde la brèche. Sa Mise KO peut retirer environ la moitié de la vie du tank, puis le projette et l'étourdit.",
      "abilities": [
        { "name": "Mise KO", "description": "Un coup puissant qui inflige des dégâts supplémentaires (près de la moitié de la vie du tank selon les guides), projette la cible et l'étourdit pendant 6 secondes.", "important": true, "role": "tank", "icon": "inv_gauntlets_05" },
        { "name": "Piétiner", "description": "Inflige les dégâts de mêlée plus un léger bonus à tous les ennemis proches.", "important": false, "role": "dps", "icon": "spell_nature_natureswrath" }
      ],
      "strategy": {
        "tank": "Restez dos à un mur pour que Mise KO ne vous envoie pas dans d'autres packs. Reprenez l'aggro rapidement après chaque étourdissement.",
        "healer": "Gardez le tank presque full vie en permanence. Une Mise KO sur un tank à moitié de sa vie peut le tuer.",
        "dps": "Les CàC subiront les dégâts de Piétiner. Les distances s'écartent. Il peut être étourdi : utilisez vos étourdissements pour gagner du temps de soin.",
        "general": "Nettoyez d'abord les packs de trois squelettes. Ramassez sa tête pour Tourment interminable (Horde) ou Abominables créatures (Alliance)."
      },
      "loot": [
        { "name": "Tranchoir grancrochet", "quality": "rare", "slot": "Une main", "type": "Dague", "armor": null, "damage": "17 - 32", "speed": 1.8, "dps": 13.6, "stats": ["+5 Endurance"], "effects": [], "reqLevel": 15, "itemLevel": 20, "dropRate": null, "wowheadId": 271204, "iconHint": "inv_misc_monsterfang_01", "icon": "inv_misc_monsterfang_01" },
        { "name": "Os d’abomination", "quality": "rare", "slot": "Torse", "type": "Mailles", "armor": 184, "damage": null, "speed": null, "dps": null, "stats": ["+8 Force", "+5 à la résistance Ombre"], "effects": [], "reqLevel": 15, "itemLevel": 20, "dropRate": "~29%", "wowheadId": 271205, "iconHint": "inv_chest_chain_15", "icon": "inv_chest_chain_15" },
        { "name": "Restes de peau d’abomination", "quality": "rare", "slot": "Torse", "type": "Tissu", "armor": 37, "damage": null, "speed": null, "dps": null, "stats": ["+9 Esprit"], "effects": ["Équipé : augmente les dégâts des sorts et effets magiques d’ombre d’un maximum de 7."], "reqLevel": 15, "itemLevel": 20, "dropRate": "~31%", "wowheadId": 271206, "iconHint": "inv_chest_cloth_46", "icon": "inv_chest_cloth_46" }
      ]
    },
    {
      "id": "viktor-the-vile", "order": 3, "name": "Viktor le Vil", "title": null, "area": "burned-house", "level": "19 Élite", "optional": true,
      "creature": "Une grande goule voûtée à la peau gris-vert pourrissante, aux longues griffes et à la gueule béante, qui surgit des cendres d'une maison incendiée.",
      "summary": "Un boss d'événement à vagues. Allumer la cheminée fait venir cinq vagues d'adds, puis Viktor lui-même à la vague 6. C'est un combat statique : il frappe fort et utilise le même poison que Croc-Flétri.",
      "abilities": [
        { "name": "Vagues d'adds", "description": "Cinq vagues de morts-vivants arrivent avant Viktor, avec très peu de temps pour récupérer entre elles.", "important": true, "role": "all", "icon": "spell_shadow_raisedead", "iconGuess": true },
        { "name": "Poison de sangsue", "description": "Draine 15 points de vie à la cible toutes les 5 secondes pendant 40 secondes et soigne Viktor. Peut être dissipé.", "important": false, "role": "healer", "icon": "spell_nature_nullifypoison" }
      ],
      "strategy": {
        "tank": "Récupérez chaque vague dès son arrivée et construisez une aggro solide sur Viktor, car il frappe fort.",
        "healer": "Commencez avec tout votre mana et gardez-le pour la vague du boss. Dissipez Poison de sangsue quand vous avez un temps de recharge global libre.",
        "dps": "Focalisez une cible à la fois pendant les vagues. Laissez brièvement en vie le dernier add d'une vague si les lanceurs de sorts doivent boire.",
        "general": "Facultatif. N'allumez la cheminée que lorsque tout le groupe a toute sa vie et tout son mana."
      },
      "loot": [
        { "name": "Cimeterre vilsang", "quality": "rare", "slot": "Une main", "type": "Épée", "armor": null, "damage": "26 - 50", "speed": 2.6, "dps": 14.6, "stats": ["+5 Esprit"], "effects": [], "reqLevel": 17, "itemLevel": 22, "dropRate": "~32%", "wowheadId": 271218, "iconHint": "inv_sword_16", "icon": "inv_sword_16" },
        { "name": "Protège-torse ensanglanté", "quality": "rare", "slot": "Torse", "type": "Cuir", "armor": 89, "damage": null, "speed": null, "dps": null, "stats": ["+7 Agilité", "+9 Esprit"], "effects": [], "reqLevel": 17, "itemLevel": 22, "dropRate": "~33%", "wowheadId": 271212, "iconHint": "inv_misc_bandage_14", "icon": "inv_misc_bandage_14" },
        { "name": "Vils brodequins", "quality": "rare", "slot": "Pieds", "type": "Mailles", "armor": 131, "damage": null, "speed": null, "dps": null, "stats": ["+7 Force", "+5 Endurance"], "effects": [], "reqLevel": 17, "itemLevel": 22, "dropRate": "~35%", "wowheadId": 271211, "iconHint": "inv_boots_chain_08", "icon": "inv_boots_chain_08" }
      ]
    },
    {
      "id": "the-abandoned", "order": 4, "name": "L'Abandonné", "title": null, "area": "market-street", "level": "18 Élite", "optional": false,
      "creature": "Un grand spectre bleu pâle au linceul fantomatique en lambeaux qui se perd dans la brume, entouré d'une aura de givre, qui s'élève de la statue du marché.",
      "summary": "Un spectre lanceur de sorts de givre invoqué par la statue du marché après trois vagues de morts-vivants. Interrompez son Drain de vie et restez écartés pour Nova de givre.",
      "abilities": [
        { "name": "Vagues d'adds", "description": "Trois vagues de morts-vivants arrivent avant que L'Abandonné n'apparaisse à la vague 4.", "important": true, "role": "all", "icon": "spell_shadow_raisedead", "iconGuess": true },
        { "name": "Drain de vie", "description": "Une incantation de 2 secondes qui draine environ 206 points de vie à la cible, généralement le tank, et soigne le lanceur. Interrompez-la, ou étourdissez-le au début de l'incantation.", "important": true, "role": "dps", "icon": "spell_shadow_lifedrain02" },
        { "name": "Nova de givre", "description": "Inflige des dégâts de Givre aux ennemis proches et les immobilise pendant 8 secondes au maximum.", "important": true, "role": "all", "icon": "spell_frost_frostnova" },
        { "name": "Transi", "description": "Les attaquants au corps à corps sont ralentis de 30 % et leur vitesse d'attaque est réduite de 25 %.", "important": false, "role": "tank", "icon": "spell_frost_frostarmor02" },
        { "name": "Armure de givre", "description": "Un buff personnel qui ne peut pas être dissipé (selon un guide).", "important": false, "role": "dps", "icon": "spell_frost_frostarmor02" }
      ],
      "strategy": {
        "tank": "Gardez-le dans une zone dégagée, loin des distances et du soigneur, pour que Nova de givre ne touche que les CàC.",
        "healer": "Restez à distance pour éviter Nova de givre. Attendez-vous à des pics de dégâts quand un Drain de vie passe.",
        "dps": "Mettez en place une rotation d'interruptions ou d'étourdissements pour Drain de vie. Les distances restent écartés.",
        "general": "Reposez-vous jusqu'à être au maximum avant de toucher la statue. Certains guides le qualifient de boss caché ou secret, car il n'apparaît qu'après l'événement."
      },
      "loot": [
        { "name": "Sceptre de l’Abandonné", "quality": "rare", "slot": "Main droite", "type": "Masse", "armor": null, "damage": "17 - 33", "speed": 2.6, "dps": 9.6, "stats": ["+5 à la résistance Ombre"], "effects": ["Équipé : augmente les dégâts et les soins des sorts et effets magiques de 24 au maximum."], "reqLevel": 17, "itemLevel": 22, "dropRate": "~34%", "wowheadId": 271216, "iconHint": "inv_misc_bone_dwarfskull_01", "icon": "inv_misc_bone_dwarfskull_01" },
        { "name": "Poigne de la peur", "quality": "rare", "slot": "Mains", "type": "Mailles", "armor": 119, "damage": null, "speed": null, "dps": null, "stats": ["+6 Force", "+6 Intelligence"], "effects": [], "reqLevel": 17, "itemLevel": 22, "dropRate": "~32%", "wowheadId": 271208, "iconHint": "inv_gauntlets_04", "icon": "inv_gauntlets_04" },
        { "name": "Jambières de soigneur de pourriture", "quality": "rare", "slot": "Jambes", "type": "Tissu", "armor": 35, "damage": null, "speed": null, "dps": null, "stats": ["+5 Endurance"], "effects": ["Équipé : rend 4 points de mana toutes les 5 secondes.", "Ensemble : Grande tenue de soigneur de pourriture"], "reqLevel": 17, "itemLevel": 22, "dropRate": "~34%", "wowheadId": 271207, "iconHint": "inv_pants_cloth_05", "icon": "inv_pants_cloth_05" }
      ]
    },
    {
      "id": "bjork", "order": 5, "name": "Bjork", "title": null, "area": "bjork-courtyard", "level": "19 Élite", "optional": false,
      "creature": "Un nécrophage grand et décharné en armure rouillée, à la peau blanche comme l'os, au visage pourvu de défenses ou semblable à un crâne et entouré d'une faible lueur antimagie, qui patrouille autour d'un pavillon en ruine.",
      "summary": "Un nécrophage en patrouille, surtout un combat statique. Il projette le tank et se protège brièvement contre la magie.",
      "abilities": [
        { "name": "Bouclier antimagie", "description": "Rend Bjork insensible à la magie pendant 3 secondes.", "important": true, "role": "dps", "icon": "spell_shadow_antimagicshell" },
        { "name": "Coup puissant", "description": "Un coup lourd qui inflige des dégâts supplémentaires et projette la cible.", "important": false, "role": "tank", "icon": "inv_gauntlets_05" }
      ],
      "strategy": {
        "tank": "Éloignez-le des packs de goules voisins et restez dos à un mur face à Coup puissant.",
        "healer": "Soins réguliers sur le tank. Vos soins ne sont pas bloqués, car le bouclier ne protège que Bjork.",
        "dps": "Les lanceurs de sorts retiennent leurs sorts pendant les 3 secondes du Bouclier antimagie. Les dégâts physiques continuent.",
        "general": "Nettoyez les goules autour de sa patrouille avant d'engager."
      },
      "loot": [
        { "name": "Coupe-cadavre", "quality": "rare", "slot": "Deux mains", "type": "Hache", "armor": null, "damage": "52 - 79", "speed": 3.6, "dps": 18.2, "stats": [], "effects": ["Utiliser : vous fendez en deux un cadavre humanoïde ou mort-vivant, ce qui vous rend 150 points de vie, 150 points de mana et 15 points de rage."], "reqLevel": 16, "itemLevel": 21, "dropRate": "~33%", "wowheadId": 271217, "iconHint": "inv_axe_21", "icon": "inv_axe_21" },
        { "name": "Jambières de rouille osseuse", "quality": "rare", "slot": "Jambes", "type": "Mailles", "armor": 164, "damage": null, "speed": null, "dps": null, "stats": ["+4 Force", "+9 Agilité"], "effects": [], "reqLevel": 16, "itemLevel": 21, "dropRate": "~33%", "wowheadId": 271209, "iconHint": "inv_pants_mail_01", "icon": "inv_pants_mail_01" },
        { "name": "Ceinture en brochebande", "quality": "rare", "slot": "Taille", "type": "Tissu", "armor": 22, "damage": null, "speed": null, "dps": null, "stats": ["+5 Esprit"], "effects": ["Équipé : augmente les dégâts et les soins des sorts et effets magiques de 6 au maximum."], "reqLevel": 16, "itemLevel": 21, "dropRate": "~34%", "wowheadId": 271210, "iconHint": "inv_belt_26", "icon": "inv_belt_26" }
      ]
    },
    {
      "id": "rathmael", "order": 6, "name": "Rath'mael", "title": null, "area": "lordaeron-graveyard", "level": "20 Élite", "optional": false,
      "creature": "Un mage-nécromancien squelettique en robe sombre en lambeaux, aux orbites luisantes et armé d'un bâton, enveloppé d'un bouclier de flammes, qui se dresse dans un cimetière clôturé et brumeux.",
      "summary": "Le boss final, un mage squelette du Fléau qui fait tomber des Chocs de flammes et porte un Bouclier de feu. Pas très difficile si le groupe reste hors du feu.",
      "abilities": [
        { "name": "Choc de flammes", "description": "Invoque un pilier de feu sur une zone, généralement autour du tank, puis brûle toutes les personnes à l'intérieur toutes les 2 secondes pendant 8 secondes. Interrompez ou étourdissez l'incantation, et quittez la zone immédiatement.", "important": true, "role": "all", "icon": "spell_fire_selfdestruct" },
        { "name": "Bouclier de feu", "description": "Un buff personnel de feu qui inflige des dégâts aux attaquants.", "important": false, "role": "dps", "icon": "spell_fire_firearmor" }
      ],
      "strategy": {
        "tank": "Sortez-le de chaque Choc de flammes et déplacez-le sur un sol dégagé.",
        "healer": "Restez à distance. Soignez rapidement quiconque tarde à sortir du feu.",
        "dps": "Les CàC s'écartent autour de lui au lieu de se packer sur le tank. Utilisez interruptions et étourdissements sur Choc de flammes.",
        "general": "Nettoyez d'abord la plateforme et le pack de goules du côté ouest. Le corps d'Edward Tissecœur et le Papier froissé se trouvent du côté ouest du cimetière. Sa mort valide La colère de Rath’mael. Il peut aussi laisser tomber Plan : fermenteur (~8 %, Alchimie 140) et Plan : récupérateur arcanique (Enchantement 140)."
      },
      "loot": [
        { "name": "Miroir de Rath’mael", "quality": "rare", "slot": "Main gauche", "type": "Bouclier", "armor": 547, "damage": null, "speed": null, "dps": null, "stats": ["Bloquer : 11", "+5 Force"], "effects": ["Équipé : augmente vos chances de bloquer les attaques avec un bouclier de 1 %."], "reqLevel": 19, "itemLevel": 24, "dropRate": "~37%", "wowheadId": 271213, "iconHint": "inv_shield_02", "icon": "inv_shield_02" },
        { "name": "Bâton flèchefroide", "quality": "rare", "slot": "Deux mains", "type": "Bâton", "armor": null, "damage": "43 - 66", "speed": 3.6, "dps": 15.1, "stats": ["+13 à la résistance Givre"], "effects": ["Équipé : augmente les dégâts des sorts et effets magiques de givre d’un maximum de 32."], "reqLevel": 19, "itemLevel": 24, "dropRate": "~33%", "wowheadId": 271215, "iconHint": "inv_staff_07", "icon": "inv_staff_07" },
        { "name": "Bottines de soigneur de pourriture", "quality": "rare", "slot": "Pieds", "type": "Tissu", "armor": 29, "damage": null, "speed": null, "dps": null, "stats": ["+7 Endurance"], "effects": ["Équipé : augmente les soins d’un maximum de 15 et les dégâts d’un maximum de 5 pour tous les sorts et effets magiques.", "Ensemble : Grande tenue de soigneur de pourriture"], "reqLevel": 19, "itemLevel": 24, "dropRate": "~30%", "wowheadId": 271214, "iconHint": "inv_boots_05", "icon": "inv_boots_05" }
      ]
    }
  ],
  "sets": [
    {
      "name": "Grande tenue de soigneur de pourriture",
      "pieces": [
        "Tenue de soigneur de pourriture (Torse, Armure : 41, +10 Intelligence, +11 aux soins / +4 aux dégâts des sorts ; niveau d'objet 23, niveau 18 requis ; lié quand équipé, trash du Fléau)",
        "Écharpe de soigneur de pourriture (Taille, Armure : 22, +6 Intelligence, +6 Endurance ; niveau d'objet 22, niveau 17 requis ; lié quand équipé, trash)",
        "Gants de soigneur de pourriture (Mains, Armure : 25, +3 Intelligence, +8 Esprit ; niveau d'objet 22, niveau 17 requis ; lié quand équipé, Guetteur de pierre ~8 %)",
        "Jambières de soigneur de pourriture (Jambes ; L'Abandonné)",
        "Bottines de soigneur de pourriture (Pieds ; Rath'mael)"
      ],
      "bonuses": [
        "(2) +5 à la résistance à l'Ombre.",
        "(3) +10 en Intelligence.",
        "(4) Lorsque votre mana passe sous 15 %, vous récupérez 200 points de mana en 10 sec. Vous récupérez deux fois plus de mana dans les zones hantées et désertiques. Cet effet ne peut se produire qu’une fois toutes les 5 min.",
        "(5) Vos sorts de soins ont une chance de rendre 40 points de vie supplémentaires toutes les 3 s pendant 15 sec."
      ]
    }
  ],
  "sources": [
    "https://www.method.gg/wow-forever/dungeons/ruins-of-lordaeron",
    "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron/",
    "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron-quests/",
    "https://rankedboost.com/world-of-warcraft/forever/dungeons/ruins-of-lordaeron/",
    "https://wow.gg/guides/ruins-of-lordaeron",
    "https://conquestcapped.com/guides/wow-forever/wow-forever-ruins-of-lordaeron-guide/",
    "https://www.magicgameworld.com/?p=149465",
    "https://timesaver.gg/tools/wow-forever/dungeon-loot/ruins-of-lordaeron",
    "https://wowtbc.gg/warcraftforever/loot-tables/dungeons/ruins-of-lordaeron/",
    "https://warcraft.wiki.gg/wiki/Ruins_of_Lordaeron_(instance)",
    "https://warcraft.wiki.gg/wiki/Rotmender%27s_Raiment",
    "https://warcraft.wiki.gg/wiki/Witherfang",
    "https://warcraft.wiki.gg/wiki/The_Baron",
    "https://warcraft.wiki.gg/wiki/Viktor_the_Vile",
    "https://warcraft.wiki.gg/wiki/The_Abandoned",
    "https://warcraft.wiki.gg/wiki/Bjork",
    "https://warcraft.wiki.gg/wiki/Rath%27mael",
    "https://warcraft.wiki.gg/wiki/Lordaeron_Captain",
    "https://warcraft.wiki.gg/wiki/Coldspire_Staff",
    "https://warcraft.wiki.gg/wiki/Segmented_Spider_Leg",
    "https://warcraft.wiki.gg/wiki/Meathook_Slicer",
    "https://warcraft.wiki.gg/wiki/Vileblood_Scimitar",
    "https://warcraft.wiki.gg/wiki/Scepter_of_the_Abandoned",
    "https://warcraft.wiki.gg/wiki/Corpse_Chopper",
    "https://warcraft.wiki.gg/wiki/Mirror_of_Rath%27mael",
    "https://warcraft.wiki.gg/wiki/Haunting_Blade",
    "https://warcraft.wiki.gg/wiki/Phantom_Armor"
  ],
  "notes": "Fourchette de niveaux : method.gg, Warcraft Tavern et warcraft.wiki.gg indiquent 15-22, Rankedboost, Conquest Capped et magicgameworld 15-20, timesaver.gg 15-19, et wow.gg donne des niveaux de quête de 21-22. Le wiki donne des niveaux de boss de 17 à 20 (Croc-Flétri 17, le baron 17, L'Abandonné 18, Viktor 19, Bjork 19, Rath'mael 20, Capitaine de Lordaeron élite rare 19). Les coordonnées de l'entrée varient un peu selon les sources : 72.4, 11.6 (Warcraft Tavern), 71.6, 11.4 (magicgameworld), 70.4, 11.4 (wiki) et /way 70 10 (wow.gg), toutes sur la carte de Fossoyeuse (environ 62.7, 67.2 sur la carte des Clairières de Tirisfal). Toutes s'accordent sur le fait qu'elle se trouve en surface, du côté est de la grande cour au-dessus de Fossoyeuse. Nombre et ordre des boss : la plupart des sources listent 6 boss dans l'ordre Croc-Flétri, le baron, Viktor, L'Abandonné, Bjork, Rath'mael. Rankedboost en liste 7 (en ajoutant le Capitaine de Lordaeron comme facultatif) dans l'ordre Croc-Flétri, L'Abandonné, Rath'mael, Capitaine, Viktor, Bjork, le baron. Viktor et L'Abandonné sont les boss « cachés » invoqués par des événements, et method.gg indique explicitement que Viktor est facultatif. Rare : le wiki et la plupart des guides l'appellent Capitaine de Lordaeron, mais wowtbc.gg range son butin sous « Capitaine Ligemort » (le PNJ du donjon d'Ombrecroc qui partage les butins Lame de hantise / Armure fantôme). La vitesse de la Lame de hantise dans Forever n'est donnée nulle part (son DPS suggère environ 3,8) et ses lignes de caractéristiques n'étaient pas affichées. Warcraft Tavern affirme que l'Alliance ne peut pas tuer le Capitaine, alors que le wiki indique qu'il peut être tué par les deux factions. L'ordre de mise à mort de Croc-Flétri (boss d'abord ou adds d'abord) diffère entre method.gg et wow.gg. Le plan de la carte a été reconstitué à partir des descriptions d'itinéraire ; aucune coordonnée exacte n'était disponible, donc les positions des zones sont approximatives. Les PX des quêtes varient (Écu côté Horde 5 450 contre 6 200 ; Tourment interminable 3 450 contre 5 100 pour toute la suite). wow.gg indique 150 points de réputation auprès de Fossoyeuse sur la quête d'Alliance N’oublie pas que je t’aime, ce qui est probablement une erreur. Warcraft Tavern désigne la directrice de l'orphelinat Nightingale comme PNJ de rendu, mais son texte mentionne Avette Fellwood à Sombre-Comté. Le rendu d'Insigne ensanglanté est indiqué à la fois dans le quartier commerçant et dans la Vallée des Héros. Patrouille d’arrière-garde (prérequis de La colère de Rath’mael) est donnée par le garde noir Linnea au Rempart selon Conquest Capped, ou par le PNJ à côté de Kristof selon Warcraft Tavern. Tous les butins de boss sont de qualité Rare selon Rankedboost et les catégories du wiki. Les taux de butin sont des chiffres approximatifs provenant uniquement de Conquest Capped. La Tenue, l'Écharpe et les Gants de soigneur de pourriture n'avaient pas d'identifiant d'objet ni d'icône confirmés. Icy Veins, Mobalytics et Overgear ont bloqué la lecture automatique (403) et n'ont donc pas été utilisés. La plupart des pages du wiki sont signalées comme possiblement obsolètes (période bêta, patch 1.60.1), et aucune source n'indiquait de durée estimée. Traduction française : les noms de boss, PNJ, objets, ensemble, quêtes, sorts, zones et monstres proviennent de la version française de Wowhead (base WoW Forever). Les noms suivants n'ont pas de nom français officiel trouvé et ont été traduits librement : les zones internes du donjon (Porte des ruines, Cour des araignées, Allée du Roi, La brèche du baron, Cimetière de Lordaeron, Belvédère de Lordamere, Maison incendiée, Rue du Marché, Salle de l'escalier, Cour de Bjork, Tours et chemins de ronde), la capacité « Vagues d'adds », et les sous-zones de ville non vérifiées (quartier de la Magie, quartier des Voleurs, quartier Marchand et L'Apothicarium à Fossoyeuse ; Galerie royale, place de la Cathédrale, quartier commerçant, tour des Mages et port de Hurlevent ; Le Sépulcre, Le Rempart, Port de Menethil, lac Lordamere)."
};
