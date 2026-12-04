# Planning MAR · Réa / Endoscopie

Application web (un seul fichier `index.html`, sans serveur) pour le roulement des MAR entre réanimation et endoscopie.

## Règles intégrées

- **À partir du lundi 5 avril 2027** (`REA_ONLY_FROM`), seule la rotation de la réa est planifiée : relais, 1re et 2e semaines, renfort en réa, échanges et absences en 1re semaine. Les MAR hors réa ne sont plus affectés : plus d'endoscopie, de consultations ni de bloc, ni les alertes et propositions correspondantes. Les règles ci-dessous sur l'endoscopie et les consultations ne valent que jusqu'au 4 avril 2027.

- Cycle de 10 semaines (cycles A et B), démarrant le lundi 4 janvier 2027 (semaine 1, cycle A). La date reste modifiable dans Paramètres.
- Réa : 3 postes = 2 MAR du roulement + 1 MAR extérieur fixe. Endoscopie : 3 MAR du roulement.
- Chaque MAR du roulement fait 2 semaines de réa (relais d'un MAR par semaine) et 3 semaines d'endoscopie. Les 2 semaines de réa n'ont pas à se suivre quand un échange l'impose.
- On évite qu'un MAR enchaîne 3 semaines de réa ou plus. Les échanges et rééquilibrages proposés choisissent d'abord les solutions qui ne le font pas ; sinon, la proposition le signale.
- Aucune absence n'est possible pendant la 1re des deux semaines de réa.
  - Un temps partiel, une récupération, une formation ou une autre absence y sont refusés à la saisie.
  - Un congé, une garde ou une maladie sont acceptés, et le planning propose une alternative.
    - De préférence, la semaine 1 de l'absent est échangée avec la semaine 2 du MAR qui entrait en réa la semaine suivante. Ce MAR entre une semaine plus tôt et l'absent une semaine plus tard ; chacun garde ses 2 semaines, donc il n'y a aucun déséquilibre.
    - Sinon, un MAR en endoscopie et disponible fait la seule semaine 1 de l'absent, qui garde sa semaine 2. Si l'absence continue la semaine 2, il fait les 2 semaines. On choisit de préférence celui dont les consultations et blocs tombent le moins sur les jours d'absence, et l'absent reprend son planning d'endoscopie.
    - Le bouton **Appliquer** valide l'échange, **Annuler** revient en arrière.
  - Rééquilibrage sur l'année : après un échange, le planning propose à l'absent de reprendre une 1re semaine de réa du remplaçant dans l'année. La semaine retenue est celle qui l'enchaîne le moins longtemps en réa. Un encadré *Équilibre sur l'année* décompte uniquement les 1res semaines de réa et les consultations lib de chaque MAR sur l'année (semaines ISO). Il les compare au cycle sans échange, indépendamment du temps de travail, et signale tout écart, ainsi que les séries de 3 semaines de réa d'affilée. Le rééquilibrage proposé après un échange rend une 1re semaine de réa dans l'année.
- Consultations l'après-midi : lundi ×2, mardi ×1, mercredi ×1, jeudi ×2.
- Consultations lib (consultation du mardi et l'une des deux du jeudi) : le consultant du mardi est au bloc le lundi après-midi suivant, celui du jeudi le mardi après-midi suivant.
- MAR : CS (100 %), RW et SG (90 %), MS et JC (80 %), Extérieur réa (fixe en réa), Extérieur renfort (ajouté automatiquement en réa ou en endoscopie quand un poste manque, la réa en priorité), AFR (MAR d'appoint : endoscopie uniquement, consultations lib comprises avec le bloc qui suit ; jamais placé d'office, seulement proposé en cas de blocage — endoscopie incomplète ou consultation lib sans remplaçant — et à valider avec **Appliquer**).
- Une consultation lib ne se fait jamais sans le bloc qui suit. Un même praticien ne fait pas les deux consultations lib (mardi et jeudi) d'une même semaine : les remplacements et rééquilibrages proposés l'évitent, et le cas est signalé s'il se présente. Le planning vérifie chaque bloc du lundi et du mardi, et signale en rouge un bloc sans sa consultation lib, ou l'inverse. Si le consultant ne peut pas assurer ce bloc (indisponible, ou en réa après un échange), la consultation passe à un MAR qui le pourra. Celui-ci est de préférence en endoscopie le jour du bloc ; sinon, il fait le bloc et sa consultation simple est confiée à un extérieur.
- Consultation impossible à cause d'une indisponibilité :
  - consultation simple (lundi, mercredi, jeudi) : le planning indique qu'elle est à confier à un MAR extérieur ;
  - consultation lib (mardi, ou jeudi *) : le planning propose un remplaçant du roulement. Ce remplaçant est en endoscopie ce jour-là et libre pour le bloc de l'après-midi suivant. On choisit de préférence un MAR en endoscopie ce jour-là ; sinon un MAR dont la consultation simple de ce jour-là passera à un extérieur. En dernier recours, deux possibilités sont proposées : le MAR en 2e semaine de réa, ou AFR. La page simule les deux et recommande celle qui laisse le moins d'alertes. Pour le MAR en 2e semaine de réa : il fait la consultation l'après-midi, le renfort prend sa place en réa s'il est libre (sinon la réa est à 2 l'après-midi, avec une alerte), et il assure le bloc qui suit la semaine suivante. Le bouton **Appliquer** valide la proposition : le planning est modifié, consultation et bloc compris. **Annuler** revient en arrière.
- Temps partiels (0,9 : 2 jours off en cycle A, 3 en cycle B ; 0,8 : 5 jours off par cycle) : les jours off ne sont pas placés automatiquement. Chaque MAR les saisit dans les **Indisponibilités** (Planning › Service complet) avec le motif « Temps partiel ». Le planning signale alors le poste à compenser (renfort extérieur, consultation ou bloc à réattribuer).

## Code d'accès

Un code d'accès (lettres et chiffres, majuscules ou minuscules indifférentes) est demandé à l'ouverture. Il est mémorisé 30 jours sur chaque appareil, ou jusqu'au clic sur **Se déconnecter**. Pour le changer, calculez l'empreinte SHA-256 de `planning-mar:<NOUVEAU CODE EN MAJUSCULES>` et remplacez `ACCESS_HASH` dans `index.html`.

Ce code évite un accès fortuit, mais ce n'est pas une vraie sécurité. Le site est statique et le dépôt public, donc le contenu de `index.html` reste lisible sur GitHub, et un code simple peut être deviné à partir de son empreinte. N'y mettez aucune donnée sensible (la page ne contient que les initiales des MAR, les saisies restant dans chaque navigateur).

## Onglets

Le site a 4 onglets : **Planning** (vues par MAR, par poste et **service complet**, où se trouvent aussi les indisponibilités de tout le service, et les desiderata de réa 1 et réa 2), **Vue annuelle**, **Récapitulatifs** (par praticien, consultations, trame service Excel) et **Paramètres**.

- **Planning**, vue **par MAR** : semaines réelles avec dates, chaque jour divisé en matin et après-midi (consultations et blocs l'après-midi), effectifs réa / endo, consultations, et alertes (réa réduite, endoscopie incomplète, consultation à réattribuer avec les MAR disponibles). Bouton **Régénérer le planning** : après une mise à jour des indisponibilités, il retire les remplacements et échanges devenus inutiles, puis applique toutes les propositions dans l'ordre chronologique, sur au moins un an à partir de la date affichée. Export CSV du planning détaillé, et **« Exporter réa 1 et réa 2 (CSV) »** : une ligne par semaine de la période affichée, avec le MAR en 1re semaine de réa (REA 1), celui en 2e semaine, l'extérieur réa, les absences pendant la réa et les échanges. Impression.
- **Récupération en un clic** : dans *Planning* (vue par MAR), un clic sur la case d'un MAR ajoute une récupération ce jour-là, après confirmation. Un nouveau clic la retire. Les règles s'appliquent : refus en 1re semaine de réa.
- **Planning**, vue **par poste** : même période et mêmes alertes, présentées en récapitulatif : une ligne par demi-journée, les colonnes Réa, Endoscopie, Consultation, Consultation lib, Bloc et Absents, avec les noms des MAR dans les cases.
- **Jours off et de récupération proposés** (Planning › Service complet, temps partiels RW, SG, MS, JC). À 80 % (MS, JC), la page propose un jour par semaine, en « Temps partiel » par défaut. À 90 % (RW, SG), elle propose 2 jours sur les 5 semaines du cycle A et 3 sur celles du cycle B, en « Récupération » par défaut, sur des semaines différentes ; le motif reste modifiable. Chaque jour retenu est celui qui pèse le moins sur le planning. Elle simule chaque jour possible (endoscopie, ou réa en 2e semaine, jamais un jour de consultation ou de bloc) et retient celui qui ajoute le moins d'alertes. Les jours sont proposés en endoscopie ou en 2e semaine de réa, jamais en 1re semaine de réa ; à 80 %, le jour est alors reporté à la semaine suivante (au plus 2 jours par semaine). Les jours cochés s'ajoutent avec le motif choisi.
- **Agenda iPhone** (Vue annuelle, « Ajouter à l'agenda (iPhone) ») : pour le MAR choisi, génère un fichier calendrier (.ics) avec ses semaines de R1 et, en option, de R2 de l'année affichée. Chaque semaine est un événement sur la journée entière, du lundi au vendredi, avec le nom de l'autre MAR en réa. Sur iPhone, le fichier s'ouvre dans l'app Calendrier avec « Tout ajouter ». Sur ordinateur, il se télécharge et s'importe dans Google Agenda, Outlook ou Calendrier. Après une modification du planning, il faut réimporter le fichier : supprimez d'abord les anciens événements pour éviter les doublons.
- **Vue annuelle** (bouton « Exporter réa 1 et réa 2 (CSV) » pour toute l'année affichée, avec les R1/R2 imposés manuellement) : toutes les semaines de l'année en colonnes, une ligne par MAR du roulement : R1 / R2 pour la 1re / 2e semaine de réa, E pour l'endoscopie, motif pour une absence d'une semaine entière, nombre de jours pour une absence partielle. Elle affiche aussi le MAR « REA 1 » et le nombre d'alertes critiques de chaque semaine. Un clic sur la case d'un MAR ouvre un menu pour ajouter ou retirer un desiderata de réa 1, ou ouvrir la semaine dans le planning ; un clic sur les lignes REA 1 et Alertes ouvre directement la semaine. Sous la grille, un bilan de l'année par MAR donne les 1res semaines de réa, les semaines de réa, les consultations lib, les séries de 3 semaines et les jours d'absence. Le bouton **Imprimer** sort l'année entière, avec son bilan, sur une page A4 paysage. Impression possible.
- **Récapitulatifs > Par praticien** : choix d'un MAR et d'une période. La page affiche son planning semaine par semaine, en matin et après-midi, avec la mention 1re ou 2e semaine de réa. Elle donne aussi ses totaux : semaines et demi-journées de réa, demi-journées d'endoscopie, consultations, consultations lib, blocs, et jours d'absence par motif. Impression possible.
- **Récapitulatifs > Consultations** : récapitulatif jour par jour sur la période choisie. Pour chaque jour, il donne les consultations assurées et la consultation lib, avec la date du bloc qui suit. Il indique aussi les consultations à confier à un extérieur, et une consultation lib non assurée. Totaux par MAR (consultations, consultations lib). Impression possible.
- **Récapitulatifs > Trame service (Excel)** : planning hebdomadaire du service d'anesthésie, sur le modèle de la trame habituelle (blocs, réanimation, endoscopies, consultations, absents, gardes, infos). Réanimation, endoscopies, consultations d'endoscopie, absents et infos sont pré-remplis depuis le planning des MAR. Les autres cases se complètent dans la page, et ces saisies sont conservées. Export Excel avec une feuille par semaine, à la mise en forme de la trame ; il nécessite une connexion internet pour charger la bibliothèque Excel. Impression possible.
- **Import d'indisponibilités** (Planning › Service complet, bouton « Importer un fichier (CSV ou Excel) ») : ajoute des absences à celles déjà saisies, pour tout le service (les 5 MAR du roulement, l'extérieur, l'AFR et l'équipe), sans rien remplacer. Le fichier, CSV ou Excel (.xlsx), suit le format `MAR;Du;Au;Motif;Commentaire` (en Excel : une colonne par champ, toutes les feuilles sont lues), avec des dates Excel ou au format AAAA-MM-JJ ou JJ/MM/AAAA ; les doublons sont ignorés. La lecture d'un fichier Excel demande une connexion internet. Les absences tombant en 1re semaine de réa sont signalées.
- **Grille annuelle des gardes** (export Excel du classeur maître, ex. « Gardes_2027_export… .xlsx ») : reconnue automatiquement à l'import (ligne « MAR » suivie des numéros de jour, une ligne par MAR, un code par jour). Codes repris : V et VA → Congé, CL → Congé (congé long), F → Formation, TP → Temps partiel, R → Récupération, RG → Récupération (repos de garde), A → Autre (absent de jour), G → Garde ; G2 et 18 h ne sont pas des absences. Les week-ends sont ignorés et les jours consécutifs regroupés. Réimporter une nouvelle version de la grille remplace les absences de l'import précédent sur la même période (les saisies manuelles sont conservées). Le planning réa reste figé : les absences en 1re semaine de réa sont seulement signalées.
- **Indisponibilités** (Planning › Service complet, une seule liste pour tout le service ; celles des 5 MAR du roulement s'appliquent aussi au planning réa / endoscopie) : saisie des jours de temps partiel, congés, formations, maladies… pour chaque MAR, sur une date ou une période. Un **compteur annuel** indique, pour chaque MAR et chaque année, les jours ouvrés saisis par motif, ainsi que les jours de temps partiel posés, le quota annuel (10 % des jours ouvrés pour 0,9, 20 % pour 0,8) et le reste à poser.
- **Desiderata de réa 1 et réa 2** (Planning › Service complet, ou clic sur la case d'un MAR dans la **Vue annuelle**) : une semaine (ou une suite de semaines) où un MAR souhaite être, ou ne pas être, REA 1 ou REA 2. **Le planning réa est figé** : un desiderata est seulement affiché comme respecté ou non (liste, alertes du planning, case encadrée en bleu ou en rouge dans la vue annuelle). Il ne déclenche aucun échange ; pour le satisfaire, faire un échange manuel dans la Vue annuelle. Retirer un desiderata ne modifie pas le planning.
- **Au plus 3 semaines de R1 sur 10** : un MAR ne fait jamais plus de 3 premières semaines de réa (R1) sur 10 semaines consécutives. Les échanges proposés (absences, desiderata, rééquilibrages) respectent cette règle ; si aucune autre solution n'existe, l'échange est proposé avec un avertissement mais « Régénérer » ne l'applique pas. Un dépassement est signalé en alerte critique, et le bilan de la vue annuelle donne le maximum de R1 sur 10 semaines de chaque MAR.
- **Planning de réa 1 figé** : le planning de réa 1 n'est plus généré ni optimisé, et « Régénérer le planning » ne modifie plus les R1 ; il ne traite que les consultations, blocs et appoints. Pour changer un R1, utilisez les changements manuels de la **Vue annuelle**, en cliquant sur la case d'un MAR :
  - **« Échanger ce R1 avec une autre semaine »**, puis clic sur la case R1 d'un autre MAR : les deux MAR échangent leurs semaines de R1, et les autres semaines ne bougent pas ;
  - **« Mettre en R1 (manuel) »** et **« Mettre en R2 (manuel) »** : remplacement direct pour cette seule semaine.

  Les règles (absence en R1, semaines d'affilée, maximum de R1 sur 10 semaines, plafonds) restent contrôlées et signalées en alerte. Les propositions d'échange affichées dans le planning s'appliquent toujours d'un clic.
- **Part des semaines de R1** (Paramètres) : par défaut, chaque MAR fait la même part des 1res semaines de réa, quel que soit son temps de travail. Un MAR coché « au prorata » (MS par défaut, à sa demande) a une part proportionnelle à son temps de travail : à 80 %, 0,8 part contre 1 pour les autres, soit environ 8,7 R1 sur 2027 contre 10,8 pour chacun des autres. Ces parts servent de repère dans le bilan de la vue annuelle. Le planning de réa 1 étant figé, elles ne modifient plus les R1.
- **Plafond annuel de R1** (Paramètres, « max R1/an ») : nombre maximal de 1res semaines de réa par année ISO pour un MAR. Par défaut, MS en a au plus 8. Les R1 en trop sont répartis entre les autres MAR. Le positionnement libre respecte ce plafond, et un échange qui le dépasserait est proposé avec un avertissement mais n'est pas appliqué par « Régénérer ». Pour ce MAR, la limite de semaines d'affilée sans R1 est élargie en conséquence : 6 pour 8 R1 par an.
- **Répartition homogène des R1** : au plus 3 R1 sur 10 semaines et au plus 4 semaines d'affilée sans R1 pour chaque MAR. Pour un MAR au prorata, la limite est proportionnelle : 5 semaines à 80 %. Une semaine où le MAR est absent 3 jours ou plus ne compte pas comme semaine sans R1. Le positionnement libre des R1 la recherche, après les absences, les règles de réa et les desiderata. L'optimisation affiche les semaines sans R1 en trop. Le bilan de la vue annuelle donne, pour chaque MAR, la plus longue suite de semaines sans R1.
- **3 semaines de réa pour un desiderata** : pour respecter un desiderata, un échange peut faire enchaîner 3 semaines de réa d'affilée (jamais 4). Un tel échange est appliqué par « Régénérer » et n'est pas compté comme série à éviter. Pour « être REA 1 », le planning peut aussi faire faire au MAR la seule semaine demandée, puis proposer un rééquilibrage.
- **R1 imposé manuellement** : dans la **Vue annuelle**, un clic sur la case d'un MAR puis « Mettre en R1 (manuel) » le place en 1re semaine de réa cette semaine-là. Seule cette semaine change. Le R1 imposé est marqué R1* ; « Retirer le R1 imposé » enlève ce marquage. Deux semaines de R1 de suite pour un même MAR sont signalées en alerte critique.
- **R2 imposé manuellement** : dans la Vue annuelle, un clic sur la case d'un MAR puis « Mettre en R2 (manuel) » le place en 2e semaine de réa (R2) cette semaine-là, avec le R1. Le R1 de la semaine précédente, qui aurait été R2, ne fait alors qu'une semaine de réa et reprend l'endoscopie. Le planning passe en positionnement libre, et les R1 voisins ne sont ajustés que si une règle l'exige : pas R1 la même semaine, éviter 3 semaines de réa d'affilée. Un R2 imposé, marqué R2*, n'est jamais déplacé par les échanges. « Retirer le R2 imposé » le libère.
- **Positionnement libre des R1** : le MAR en 1re semaine de réa est choisi semaine par semaine, sans roulement, par une optimisation (recuit simulé) qui respecte : aucune absence en R1, les desiderata, au plus 3 R1 sur 10 semaines, pas 3 semaines de réa d'affilée, les desiderata « être REA 1 » en priorité (avant l'équilibre), des R1 et des consultations lib répartis à parts égales, le moins d'absences possible en 2e semaine de réa. Le R1 fait sa 2e semaine (R2) la semaine suivante. Les 3 MAR en endoscopie reçoivent les trames de la semaine (consultations, bloc) en respectant au mieux l'enchaînement consultation lib puis bloc, et en évitant de donner une consultation lib à un MAR absent ce jour-là ou le jour du bloc.
- **Paramètres** : date de la semaine 1 du cycle, noms des MAR, récapitulatif de toutes les règles du planning, export / import des données.

## Planning du service complet (Planning > Service complet)

Cet écran génère, semaine par semaine et à la journée, le planning de tout le service à partir des indisponibilités de chacun.

- **Équipe** : saisie dans l'écran ou importée en CSV ou Excel (`MAR;Quotité;Secteurs;Spécificités`). Pour chaque MAR, on indique ses secteurs possibles (réanimation, endoscopies, viscéral, ortho, ORL/ophtalmo, cardio/radio inter., maternité, pédiatrie) et ses spécificités (ex. « Pédia »). Un secteur peut exiger une spécificité : la pédiatrie exige « Pédia » par défaut.
- **Salles et consultations** : nombre de salles (ou de postes) par jour et par secteur, et nombre de salles par MAR (sécurité au bloc : 1 MAR pour 2 salles ; réa, endoscopie et maternité : 1 MAR par poste). Par défaut : viscéral 5 salles, ortho 2, ORL 2, cardio/radio 1, endoscopie 3, maternité 1, réa 3. Consultations par jour avec leur horaire (vide = après-midi ; « matin » ou « 10h-12h » = le matin). Par défaut :
  - viscéral : 2 le lundi, 1 du mardi au jeudi ;
  - endoscopie : 2 le lundi, 1 le mardi et le mercredi, 2 le jeudi ;
  - ortho : mardi et mercredi après-midi, vendredi 10h-12h ;
  - ORL : le matin, du mardi au vendredi ;
  - maternité : mardi et jeudi matin ;
  - cardio/radio : mercredi et jeudi après-midi (ligne POLY/INTER de la trame).

  Un consultant du matin est au bloc l'après-midi, et inversement. Le bloc garde 1 MAR pour 2 salles à chaque demi-journée.
- **Indisponibilités** : une seule liste pour tout le service (saisie, import CSV ou Excel au format `MAR;Du;Au;Motif;Commentaire`, filtre, suppression), en bas de la page.
- **Ordre de génération** :
  1. La réanimation et l'endoscopie sont organisées en priorité selon le planning réa/endoscopie des 5 MAR du roulement (RW, MS, JC, SG, CS) : R1, R2 et extérieur réa ; hors réa, ces MAR sont en endoscopie, y compris à partir d'avril. S'il manque un MAR, un MAR habilité de l'équipe complète (par exemple JPG, NS, NO ou NP en endoscopie).
  2. Chaque secteur reçoit ensuite 1 MAR pour 2 salles, plus les MAR qui feront ses consultations l'après-midi. Ceux-ci sont au bloc le matin, et le bloc garde toujours 1 MAR pour 2 salles l'après-midi.
  3. À chaque étape, le secteur le plus tendu reçoit le MAR le moins polyvalent. Les affectations et les consultations sont équilibrées sur l'année, selon la quotité.
  4. Les MAR non affectés sont indiqués comme disponibles.
  5. Les manques (salles ou consultations non couvertes) sont signalés en alerte.
- **Export** : en Excel au format de la trame du service (un onglet par semaine). Quand une équipe est saisie, les onglets hebdomadaires du Google Sheet contiennent aussi tout le service.

## Mise en ligne sur GitHub Pages

1. Créez un dépôt sur GitHub (par exemple `planning-mar`).
2. Déposez `index.html` et `README.md` à la racine (bouton *Add file → Upload files*).
3. Dans *Settings → Pages*, choisissez la branche `main` et le dossier `/ (root)`, puis enregistrez.
4. La page est disponible à l'adresse `https://<votre-compte>.github.io/planning-mar/`.

## Stockage en ligne (facultatif)

Pour partager les données entre tous les postes, la page peut les enregistrer dans un tableur Google, via un petit script Google Apps Script : [`apps-script/Code.gs`](apps-script/Code.gs).

1. Créez un tableur Google vide (https://sheets.new), par exemple « Planning MAR – données ».
2. Dans le tableur, ouvrez **Extensions → Apps Script**, remplacez tout le contenu par celui de `apps-script/Code.gs`, puis remplacez `REMPLACEZ-PAR-VOTRE-CODE` par le code d'accès du site.
3. Enregistrez, puis cliquez sur **Déployer → Nouveau déploiement**, de type **Application Web**, avec « Exécuter en tant que : Moi » et « Accès : Tout le monde ». Autorisez l'accès demandé.
4. Copiez l'URL de l'application Web (elle se termine par `/exec`), puis, dans la page, collez-la dans **Paramètres → Stockage en ligne** et cliquez sur **Connecter**.

L'URL du service est inscrite dans le site (`CLOUD_URL_DEFAULT`) : tous les postes s'y connectent automatiquement après la saisie du code. Un poste peut s'en détacher avec **Désactiver**.

Fonctionnement :

- **Partage** : tous les postes connectés voient les mêmes indisponibilités, échanges, remplacements, saisies de la trame, noms et date de début.
- **Enregistrement** : chaque modification est envoyée automatiquement, et la page se met à jour toutes les minutes. Un indicateur dans l'en-tête affiche l'état : à jour, enregistré, hors ligne ou erreur.
- **Contrôle d'accès** : le code d'accès est vérifié par le serveur Google ; sans lui, rien ne peut être lu ni modifié.
- **Modifications simultanées** : si deux postes modifient en même temps, le second recharge les données à jour et demande de refaire sa dernière modification.
- **Hors ligne** : la modification est gardée sur le poste et envoyée au retour de la connexion, même après un rechargement de la page.
- **Tableur** : la feuille « Données » contient la sauvegarde complète, et la feuille « Indisponibilités » une liste lisible des absences.

### Feuilles « Planning réa » et « Planning hebdo »

À chaque enregistrement, le site écrit aussi dans le tableur une feuille **« Planning réa »** lisible : une ligne par semaine, sur l'année de début du planning et la suivante. Elle donne pour chaque semaine les MAR en REA 1 et REA 2, l'extérieur réa, les R1/R2 imposés à la main, les absences pendant la réa et les échanges.

La feuille **« Planning hebdo »** donne le planning détaillé, mis à jour au fur et à mesure : une ligne par jour ouvré sur les mêmes années, avec le REA 1 de la semaine puis une colonne par MAR (extérieurs et AFR compris). Chaque case indique le poste du matin et de l'après-midi, par exemple « Endoscopie / Consultation lib », ou le motif d'absence.

Le script crée aussi **un onglet par semaine** de l'année du planning (« S1 2027 », « S2 2027 »…), au format de la trame du service : même mise en page que l'export Excel de l'onglet Trame service, avec les modifications faites dans cet onglet. Les onglets sont créés à partir d'un modèle masqué, « Modèle trame ». Seules les semaines modifiées sont réécrites à chaque enregistrement. La première synchronisation, qui crée les 52 onglets, peut prendre une à deux minutes.

Ces feuilles n'apparaissent qu'avec la version à jour du script. Pour l'installer : collez le nouveau `apps-script/Code.gs` dans Extensions > Apps Script, enregistrez, puis allez dans « Déployer » > « Gérer les déploiements » > crayon > Version « Nouvelle version » > « Déployer ». L'URL ne change pas. La feuille sert à la lecture : la modifier ne change pas le site.

## Données

Sans stockage en ligne, les indisponibilités sont enregistrées dans le navigateur de chaque utilisateur (localStorage). Pour partager une saisie, utilisez **Paramètres → Exporter les données**, puis **Importer un fichier** sur l'autre poste. Aucune donnée n'est envoyée sur un serveur.
