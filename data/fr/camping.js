// Camping (FR) : même structure que data/camping.js. Les clés "bp", "dungeon", "boss", "skill" restent en anglais.
window.CAMPING_FR = {
  "lastChecked": "2026-11-26",
  "lead": "Un cuisinier allume un feu, chacun pose un objet de son métier, et après une minute de repos tout le groupe repart avec une heure de bonus. Aucun métier n'est nécessaire pour en profiter.",
  "intro": "Le camping est une nouveauté de WoW Forever. Un camp commence par un feu de camp issu de la Cuisine. Tous les autres métiers, Secourisme et Pêche compris, ont un objet à poser autour. À 20 points de compétence, chaque objet donne un bonus, une version plus faible d'un bonus de classe. À 140 et 300 points, il devient un atelier ou un service et garde ce bonus. Quiconque se repose une minute près du feu reçoit les bonus de tous les objets du camp, quels que soient ses propres métiers.",
  "glance": [
    { "k": "Objets par camp", "v": "3 · 5 · 10", "note": "Feu de camp simple, de compagnon ou de spécialiste" },
    { "k": "Repos pour les bonus", "v": "1 min", "note": "Assis, allongé, à genoux ou en artisanat près du feu" },
    { "k": "Durée des bonus", "v": "1 heure", "note": "Deux fois plus avec le talent Permanence" },
    { "k": "Objets par joueur", "v": "1", "note": "Un temps de recharge commun d'une heure pour tous les métiers" },
    { "k": "Paliers d'objets", "v": "20 · 140 · 300", "note": "Compétence de métier ; les paliers 2 et 3 demandent un plan" }
  ],
  "steps": [
    { "title": "Allumer un feu", "text": "Cuisinez un kit de feu de camp et utilisez-le à l'endroit du camp. Le Kit de feu de camp simple demande Cuisine 1, un Bois simple et un Silex à briquet, qui n'est pas consommé. Un feu ne se pose qu'en extérieur et hors combat, jamais en donjon, en raid ou en arène, et chaque feu déclenche un temps de recharge de 5 minutes." },
    { "title": "Ajouter les objets", "text": "À partir de 20 points, chaque joueur pose un objet d'un de ses métiers. L'objet est consommé quand on le pose. Chaque personnage ne contribue qu'un objet à la fois : tous les objets de camp partagent un temps de recharge d'une heure, même avec deux métiers." },
    { "title": "Se reposer une minute", "text": "Près du feu, vous recevez Feu de camp à proximité. Reposez-vous une minute (assis, allongé, à genoux, sur un sac de couchage ou en artisanat) et Feu de camp accueillant devient Avantages du camp : un seul bonus qui réunit tous les effets du camp. Vous pouvez lancer des sorts et donner des bonus pendant l'attente. Reposez-vous à nouveau pour profiter des objets posés ensuite." },
    { "title": "Repartir renforcé", "text": "Les bonus durent une heure et suivent le niveau de votre personnage. Survolez Avantages du camp pour voir vos effets. Chaque bonus de camp est exclusif avec son bonus de classe : n'apportez que les objets que votre groupe ne peut pas déjà lancer." }
  ],
  "fires": [
    { "id": "basic", "name": "Feu de camp simple", "learn": "Maître de cuisine", "place": 1, "wood": "Bois simple", "slots": 3, "bp": null },
    { "id": "journeyman", "name": "Feu de camp de compagnon", "learn": "Plan, Cuisine 90", "place": 140, "wood": "Bois étoilé", "slots": 5, "bp": "Blueprint: Journeyman Campfire" },
    { "id": "expert", "name": "Feu de camp de spécialiste", "learn": "Plan, Cuisine 200", "place": 220, "wood": "Bûches épaisses", "slots": 10, "bp": "Blueprint: Expert Campfire" }
  ],
  "firesNote": "Chaque kit demande aussi un Silex à briquet. Les grands feux affichent deux niveaux : l'un pour apprendre le plan, un plus élevé pour poser le kit. Le nombre d'emplacements limite les objets, pas les visiteurs : tout le monde peut se reposer au camp.",
  "professions": [
    {
      "id": "fishing", "name": "Pêche", "icon": "trade_fishing",
      "buff": { "stat": "Toutes les caractéristiques", "value": "+8 % à toutes les caractéristiques", "range": "Identique à tous les niveaux" },
      "clash": { "name": "Bénédiction des rois", "icon": "spell_magic_magearmor", "by": "Paladin, niveau 20", "note": "" },
      "tiers": [
        { "skill": 20, "name": "Bocal à poissons", "effect": "Les cinq caractéristiques augmentent de 8 %. Le meilleur objet seul quand aucun Paladin n'est là.", "mats": ["Petit poisson brillant cru", "Fiole vide"], "bp": null },
        { "skill": 140, "name": "Râtelier de pêche", "effect": "Permet de pêcher des poissons peu communs pendant une heure et fournit des appâts.", "mats": ["2 Bois simple", "Fiole de cristal", "2 Truite tête-de-mithril crue"], "bp": "Blueprint: Fishing Rack" },
        { "skill": 300, "name": "Cabane de pêche", "effect": "Permet de pêcher des poissons rares pendant une heure et fournit des appâts.", "mats": ["5 Bois simple", "2 Rouleau d'étoffe runique", "Steaks de poisson de saison"], "bp": "Blueprint: Fishing Hut" }
      ]
    },
    {
      "id": "skinning", "name": "Dépeçage", "icon": "inv_misc_pelt_wolf_01",
      "buff": { "stat": "Coup critique", "value": "+2 % de chances de coup critique", "range": "Identique à tous les niveaux, attaques et sorts" },
      "clash": { "name": "Aura de sélénien", "icon": "spell_nature_moonglow", "by": "Druide Équilibre, niveau 40", "note": "Membres du groupe à moins de 45 mètres uniquement. Chef de la meute ne se cumule pas non plus avec lui." },
      "tiers": [
        { "skill": 20, "name": "Chaise de camp", "effect": "+2 % de critique pour tout le camp. C'est une vraie chaise : on peut s'y asseoir plutôt que par terre.", "mats": ["3 Cuir léger", "2 Bois simple"], "bp": null },
        { "skill": 140, "name": "Guide de terrain", "effect": "Se lit pour obtenir Pistage des bêtes.", "mats": ["3 Cuir moyen", "2 Écaille de murloc gluante", "Fil fin"], "bp": "Blueprint: Field Guide" },
        { "skill": 300, "name": "Établi de trappeur", "effect": "Contient un piège. On ne sait pas encore à quoi il sert.", "mats": ["2 Bois simple", "4 Cuir lourd", "Barre de fer"], "bp": "Blueprint: Trapper's Workbench" }
      ]
    },
    {
      "id": "first-aid", "name": "Secourisme", "icon": "spell_holy_sealofsacrifice",
      "buff": { "stat": "Endurance", "value": "+3 à +56 Endurance", "range": "Suit le niveau (+21 au niveau 30)" },
      "clash": { "name": "Mot de pouvoir : Robustesse", "icon": "spell_holy_wordfortitude", "by": "Prêtre, niveau 1", "note": "" },
      "tiers": [
        { "skill": 20, "name": "Trousse de premiers soins", "effect": "Ceux qui se reposent au camp gagnent de l'Endurance.", "mats": ["3 Bandage en lin", "Eau de source rafraîchissante"], "bp": null },
        { "skill": 140, "name": "Étude des toxines", "effect": "Un coffre de potions de soins et d'anti-venins.", "mats": ["Anti-venin", "2 Bandage en tisse-mage", "2 Bois simple"], "bp": "Blueprint: Toxin Study" },
        { "skill": 300, "name": "Laboratoire de médecin de peste", "effect": "Fournit des potions de soins et des cataplasmes.", "mats": ["2 Bois simple", "2 Anti-venin puissant", "5 Bandage épais en étoffe runique"], "bp": "Blueprint: Plague Doctor's Laboratory" }
      ]
    },
    {
      "id": "enchanting", "name": "Enchantement", "icon": "trade_engraving",
      "buff": { "stat": "Armure, caractéristiques et résistances", "value": "+28 à +308 Armure", "range": "Ajoute toutes les caractéristiques dès le niveau 10 et toutes les résistances dès le niveau 30 (+163 Armure, +7 caractéristiques, +6 résistances au niveau 30)" },
      "clash": { "name": "Marque du fauve", "icon": "spell_nature_regeneration", "by": "Druide, niveau 1", "note": "" },
      "tiers": [
        { "skill": 20, "name": "Luth enchanté", "effect": "De l'armure pour tout le camp, puis des caractéristiques et des résistances aux niveaux plus élevés.", "mats": ["Bois simple", "Poussière étrange"], "bp": null },
        { "skill": 140, "name": "Récupérateur arcanique", "effect": "Un nouveau poste de désenchantement. On ne sait pas encore exactement ce qu'il améliore.", "mats": ["2 Poussière de vision", "Essence du néant inférieure", "Outil : Bâtonnet runique en vrai-argent"], "bp": "Blueprint: Arcane Salvager" },
        { "skill": 300, "name": "Forge arcanique", "effect": "Atelier exigé par certaines formules.", "mats": ["Étincelle d'invention", "2 Grand éclat brillant", "4 Essence éternelle supérieure"], "bp": "Blueprint: Arcane Forge" }
      ]
    },
    {
      "id": "mining", "name": "Minage", "icon": "trade_mining",
      "buff": { "stat": "Puissance d'attaque en mêlée", "value": "+12 à +90 puissance d'attaque en mêlée", "range": "Suit le niveau (+32 au niveau 30)" },
      "clash": { "name": "Bénédiction de puissance", "icon": "spell_holy_fistofjustice", "by": "Paladin, niveau 4", "note": "" },
      "tiers": [
        { "skill": 20, "name": "Pierre d'aimant", "effect": "Ceux qui se reposent au camp gagnent de la puissance d'attaque en mêlée.", "mats": ["Pierre brute", "Barre de cuivre"], "bp": null },
        { "skill": 140, "name": "Jardin de rocaille", "effect": "Fait lentement apparaître un filon de minerai commun.", "mats": ["2 Pierre lourde", "Minerai de fer", "Barre d'argent"], "bp": "Blueprint: Rock Garden" },
        { "skill": 300, "name": "Fonderie en fusion", "effect": "Atelier exigé par certaines fontes.", "mats": ["5 Barre de thorium", "2 Pierre dense", "Barre de vrai-argent"], "bp": "Blueprint: Molten Foundry" }
      ]
    },
    {
      "id": "blacksmithing", "name": "Forge", "icon": "trade_blacksmithing",
      "buff": { "stat": "Force", "value": "+6 à +34 Force", "range": "Suit le niveau (+11 au niveau 30)" },
      "clash": { "name": "Totem de Force de la Terre", "icon": "spell_nature_earthbindtotem", "by": "Chaman, niveau 10", "note": "Membres du groupe à moins de 30 mètres uniquement, et seulement tant que le totem est posé." },
      "tiers": [
        { "skill": 20, "name": "Meule", "effect": "Ceux qui se reposent au camp gagnent de la Force.", "mats": ["Pierre brute", "Barre de cuivre"], "bp": null },
        { "skill": 140, "name": "Enclume", "effect": "Sert d'enclume : on peut forger au camp.", "mats": ["5 Barre de bronze", "2 Pierre à aiguiser grossière", "2 Cuir moyen"], "bp": "Blueprint: Anvil" },
        { "skill": 300, "name": "Forge magistrale", "effect": "Atelier exigé par certains plans.", "mats": ["Cœur de golem", "5 Barre de thorium", "2 Cuir robuste"], "bp": "Blueprint: Master Forge" }
      ]
    },
    {
      "id": "alchemy", "name": "Alchimie", "icon": "trade_alchemy",
      "buff": { "stat": "Régénération de mana", "value": "+10 à +29 points de mana toutes les 5 s", "range": "Suit le niveau (+15 au niveau 30)" },
      "clash": { "name": "Bénédiction de sagesse", "icon": "spell_holy_sealofwisdom", "by": "Paladin, niveau 14", "note": "" },
      "tiers": [
        { "skill": 20, "name": "Puits de mana", "effect": "Ceux qui se reposent au camp régénèrent leur mana plus vite.", "mats": ["Pacifique", "Fiole vide"], "bp": null },
        { "skill": 140, "name": "Fermenteur", "effect": "Atelier pour fabriquer certains composants au camp.", "mats": ["Fiole plombée", "Sang-royal", "Chardonnier"], "bp": "Blueprint: Fermenter" },
        { "skill": 300, "name": "Laboratoire d'alchimie", "effect": "Atelier exigé par certaines recettes.", "mats": ["Index de liche", "Fiole de cristal", "2 Feuillerêve"], "bp": "Blueprint: Alchemy Laboratory" }
      ]
    },
    {
      "id": "herbalism", "name": "Herboristerie", "icon": "trade_herbalism",
      "buff": { "stat": "Intelligence", "value": "+2 à +25 Intelligence", "range": "Suit le niveau (+12 au niveau 30)" },
      "clash": { "name": "Intelligence des Arcanes", "icon": "spell_holy_magicalsentry", "by": "Mage, niveau 1", "note": "" },
      "tiers": [
        { "skill": 20, "name": "Bougie d'encens", "effect": "Ceux qui se reposent au camp gagnent de l'Intelligence.", "mats": ["Pacifique", "Feuillargent"], "bp": null },
        { "skill": 140, "name": "Serre", "effect": "Fait pousser des herbes à partir des graines que vous plantez.", "mats": ["2 Bois simple", "Larmes d'Arthas", "Lotus pourpre"], "bp": "Blueprint: Greenhouse" },
        { "skill": 300, "name": "Hybrideur de graines", "effect": "Multiplie les graines ou les croise en graines plus rares. Depuis la mise à jour du 19 novembre, il peut échouer et n'accepte plus les Graines d'herbe rares.", "mats": ["4 Sauge-argent des montagnes", "Fiole de cristal", "2 Étoffe runique"], "bp": "Blueprint: Seed Hybridizer" }
      ]
    },
    {
      "id": "tailoring", "name": "Couture", "icon": "trade_tailoring",
      "buff": { "stat": "Esprit", "value": "+14 à +32 Esprit", "range": "Suit le niveau ; seuls les joueurs de la faction de la bannière en profitent" },
      "clash": { "name": "Esprit divin", "icon": "spell_holy_divinespirit", "by": "Prêtre, niveau 30", "note": "Tous les Prêtres l'apprennent au niveau 30 dans Forever, sans talent." },
      "tiers": [
        { "skill": 20, "name": "Bannière de faction", "effect": "De l'Esprit pour les membres de votre faction. La bannière porte les couleurs de votre faction.", "mats": ["Rouleau d'étoffe de lin", "Fil grossier"], "bp": null },
        { "skill": 140, "name": "Rouet", "effect": "Atelier pour fabriquer certains matériaux au camp.", "mats": ["2 Bois simple", "5 Rouleau d'étoffe de soie", "3 Fil fin"], "bp": "Blueprint: Spinning Wheel" },
        { "skill": 300, "name": "Métier à tisser", "effect": "Atelier exigé par certains patrons.", "mats": ["Cris en bouteille", "4 Rouleau d'étoffe runique", "4 Bois simple"], "bp": "Blueprint: Loom" }
      ]
    },
    {
      "id": "leatherworking", "name": "Travail du cuir", "icon": "inv_misc_armorkit_17",
      "buff": { "stat": "Expérience de repos", "value": "XP de repos jusqu'à 5 % d'un niveau", "range": "Sans effet si vous en avez déjà plus" },
      "clash": null,
      "tiers": [
        { "skill": 20, "name": "Tente de camp", "effect": "Remonte votre expérience de repos jusqu'à 5 % d'un niveau, puis donne Repos renforcé pendant une heure, pendant laquelle aucune tente ne peut en ajouter. C'est de l'XP de repos, pas un bonus d'XP permanent.", "mats": ["5 Cuir léger"], "bp": null },
        { "skill": 140, "name": "Chevalet de tannage", "effect": "Atelier pour fabriquer certains matériaux au camp.", "mats": ["5 Cuir moyen", "3 Fil fin", "2 Bois simple"], "bp": "Blueprint: Tanning Rack" },
        { "skill": 300, "name": "Machine à coudre", "effect": "Atelier exigé par certains patrons.", "mats": ["Moteur de la non-mort", "5 Cuir robuste", "Fil runique"], "bp": "Blueprint: Sewing Machine" }
      ]
    },
    {
      "id": "engineering", "name": "Ingénierie", "icon": "trade_engineering",
      "buff": null,
      "clash": null,
      "tiers": [
        { "skill": 20, "name": "Robot à composants", "effect": "Pas de bonus : un petit marchand qui vend des composants et rachète vos objets.", "mats": ["Poignée de boulons en cuivre", "Tube en cuivre"], "bp": null },
        { "skill": 140, "name": "Robot réparateur", "effect": "Vend des composants, rachète vos objets et répare votre équipement. Le seul objet qui répare.", "mats": ["2 Bidule vrombissant en bronze", "Tube en bronze", "Cuir lourd", "Outil : Clé plate"], "bp": "Blueprint: Repair Bot" },
        { "skill": 300, "name": "Établi d'anarchiste", "effect": "Atelier exigé par certains schémas. Sa description ne promet ni le marchand ni les réparations des robots.", "mats": ["Essence d'anarchie", "2 Gadget en thorium", "Outil : Clé plate"], "bp": "Blueprint: Anarchist's Workbench" }
      ]
    },
    {
      "id": "cooking", "name": "Cuisine", "icon": "inv_misc_food_15",
      "buff": null,
      "clash": null,
      "tiers": [
        { "skill": 1, "name": "Feu de camp simple", "effect": "Le feu lui-même, avec 3 emplacements. Les feux de compagnon (Cuisine 140) et de spécialiste (Cuisine 220) en ont 5 et 10.", "mats": ["Bois simple", "Outil : Silex à briquet"], "bp": null },
        { "skill": 140, "name": "Festin de Macaron", "effect": "Dresse un repas qui donne un bonus d'Endurance. Sa taille et sa durée ne sont pas indiquées.", "mats": ["2 Viande mystère", "Viande de kodo lourde", "Épices apaisantes"], "bp": "Blueprint: Cookie's Feast" },
        { "skill": 300, "name": "Four en fer", "effect": "Atelier pour les recettes de cuisine les plus avancées.", "mats": ["10 Farine simple", "5 Eau de source rafraîchissante", "4 Épices apaisantes"], "bp": "Blueprint: Iron Oven" }
      ]
    }
  ],
  "tiersNote": "Un objet de palier 2 ou 3 garde l'effet de palier 1 de son métier et y ajoute quelque chose. On peut le poser par-dessus un objet inférieur du même métier dans le même camp sans attendre le temps de recharge. Le Festin de Macaron et le Four en fer comptent comme votre objet ; ils n'ajoutent pas d'emplacement au feu.",
  "moreSources": [
    { "bp": "Blueprint: Journeyman Campfire", "dungeon": "deadmines", "boss": null, "where": "", "rate": "" },
    { "bp": "Blueprint: Fermenter", "dungeon": "ruins-of-lordaeron", "boss": "rathmael", "where": "", "rate": "~8%" },
    { "bp": "Blueprint: Alchemy Laboratory", "dungeon": "scholomance", "boss": "ras-frostwhisper", "where": "", "rate": "" },
    { "bp": "Blueprint: Trapper's Workbench", "dungeon": "upper-blackrock-spire", "boss": "the-beast", "where": "", "rate": "" },
    { "bp": "Blueprint: Fishing Rack", "dungeon": null, "boss": null, "where": "Repêché dans les bancs de poissons", "rate": "" }
  ],
  "dropsNote": "Les taux de butin sont ceux de nos guides de donjon. Les sources divergent pour l'Établi de trappeur : notre guide de la Bibliothèque du Monastère écarlate le donne au Maître-chien Loksey, alors que wowforever.be cite La Bête au sommet du pic Rochenoire.",
  "perks": [
    { "name": "Guide de terrain", "tree": "Aventure", "ranks": "3 rangs", "text": "Réduit de 8 %, 17 % ou 25 % le temps de recharge des objets de camp. Au rang 3, cela retire 15 minutes à l'heure d'attente." },
    { "name": "Permanence", "tree": "Ingéniosité", "ranks": "2 rangs", "text": "Les bonus de camp, et les longs bonus de groupe et de raid de votre classe, durent 50 % ou 100 % plus longtemps. Le repos prend toujours une minute." },
    { "name": "Économie de composants", "tree": "Ingéniosité", "ranks": "1 rang", "text": "Les objets de camp de palier 1 ne coûtent aucun matériau, et vos sorts de classe n'exigent plus de composants vendus par les marchands." }
  ],
  "rules": [
    "Les bonus de camp ne se cumulent jamais avec leur jumeau de classe. Une Bénédiction des rois rend le Bocal à poissons inutile pour qui l'a reçue : gardez les emplacements pour ce que votre groupe ne peut pas lancer.",
    "Un feu ne se pose qu'en extérieur, hors combat et hors forme de métamorphose, jamais en donjon, en raid ou en arène. Les développeurs ont aussi évoqué des limites en ville et une distance minimale entre les camps.",
    "Être au camp ne vous protège pas. Depuis le 1er octobre, un feu de camp ne peut plus brûler les personnages de moins de niveau 5 et inflige moins de dégâts sous 90 % de vie.",
    "Un feu brûle environ 10 à 15 minutes : un premier entretien parlait de 10, les données du jeu indiquent 15. Les bonus reçus durent leur heure complète après son extinction.",
    "Les objets s'échangent, mais celui qui en pose un doit avoir le métier et la compétence demandés.",
    "Seul le Robot réparateur répare. Le feu, le Robot à composants et les ateliers ne le font pas.",
    "Le Bien reposé du Sac de couchage douillet et le bonus d'expérience de la plupart des plats cuisinés se cumulent avec les bonus de camp."
  ],
  "firstQuest": {
    "name": "Le grand air",
    "text": "Au niveau 4, un donneur de quête près de votre zone de départ vous envoie vous reposer près de son Feu de camp simple jusqu'à l'apparition de Repos renforcé. C'est une quête de niveau 6 qui rapporte 410 points d'expérience, et votre premier camp.",
    "givers": [
      { "zone": "Forêt d'Elwynn", "npc": "Sam Sarsaparilla", "faction": "Alliance", "at": "44.8, 63.2" },
      { "zone": "Dun Morogh", "npc": "Eric Brighthammer", "faction": "Alliance", "at": "46.6, 53.8" },
      { "zone": "Teldrassil", "npc": "Lyreena Duskblade", "faction": "Alliance", "at": "57.4, 56.6" },
      { "zone": "Durotar", "npc": "Brakk", "faction": "Horde", "at": "52.0, 47.4" },
      { "zone": "Clairières de Tirisfal", "npc": "Eleanor Shackleton", "faction": "Horde", "at": "57.2, 55.4" },
      { "zone": "Mulgore", "npc": "Kaga Wildhoof", "faction": "Horde", "at": "46.2, 67.2" },
      { "zone": "Île de Zephras", "npc": "Raan Wildwind", "faction": "Both", "at": "41.6, 44.8" }
    ]
  },
  "banner": {
    "name": "Bannière écarlate",
    "text": "Un objet de camp qui ne demande aucun métier. On le dresse près d'un feu de camp, il partage le temps de recharge d'une heure et ne donne aucun bonus : il est purement décoratif. On l'obtient grâce à quatre tombes et à une énigme de statues dans la Bibliothèque du Monastère écarlate.",
    "echoes": [
      { "name": "Écho d'Arathi", "where": "Hautes-terres d'Arathi, derrière la grange de la ferme de Go'shek (62.2, 54.5)" },
      { "name": "Écho de Theramore", "where": "Marécage d'Âprefange, le cimetière de l'autre côté du pont de l'île de Theramore (63.7, 42.4)" },
      { "name": "Écho du marais", "where": "Marais des Chagrins, près d'un arbre à la jonction de Splinterspear, vers le défilé de Deuillevent (16.8, 53.6)" },
      { "name": "Écho du cimetière", "where": "Cimetière du Monastère écarlate, dans le coin du fond près du mausolée, côté sud" }
    ],
    "statues": [
      { "statue": "Blake Godwyn, Guerrier", "echo": "Écho du marais" },
      { "statue": "Primwell Skye, Mage", "echo": "Écho d'Arathi" },
      { "statue": "Janet Kaitway, Paladin", "echo": "Écho de Theramore" },
      { "statue": "Frère Paxwell, Prêtre", "echo": "Écho du cimetière" }
    ],
    "after": "Cliquez sur la tombe de chaque lieu pour récupérer son Écho. Dans la Bibliothèque, se tenir près d'une statue donne un bonus qui nomme la personne représentée. Utilisez les Échos sur les statues dans cet ordre. Une erreur oblige à réinitialiser le donjon et à recommencer ; après le quatrième, la bannière est dans vos sacs. Une seule de nos sources décrit ce parcours."
  },
  "sources": [
    "https://wowforever.be/guides/camping/",
    "https://foreverwow.com/professions/camping/"
  ]
};
