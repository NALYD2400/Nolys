# Historique

## Non publié

## 2.6.9

- Les Réglages peuvent s’ouvrir dans une fenêtre Windows détachable, avec recherche. Le rattachement ramène à la page consultée.
- La capsule, le menu, le lecteur et le centre de contrôle partagent de nouveaux reflets. Le verre réagit au dépliage et se stabilise au repos.
- Les Réglages apparaissent pendant le déploiement. Les panneaux sans barre de lecture sollicitent moins souvent le service média.
- Les pictogrammes Lucide harmonisent les menus, les modules et les commandes.

## 2.6.8

- Nouvelles icônes nacrées pour les modules, le menu du clic droit et les raccourcis Windows et personnels.
- Le choix d’icône d’un raccourci personnel est enregistré et repris dans les deux menus.
- Mise à jour des dépendances Rust `cookie` et `url` pour corriger deux avis RustSec.

## 2.6.7

- Icône Windows : le logo occupe davantage de place sur le bureau.

- Capsule : les ouvertures, les replis et le placement passent par les mêmes états. Un module demandé pendant le ressort arrive déplié ; le placement refuse la navigation et ne déplie que son aperçu.
- Raccourcis : un chemin Windows n'est lancé que s'il existe, sans arguments, et que c'est un dossier, une application, un raccourci ou un lien. Les scripts et les commandes ajoutées après le chemin sont refusés. Un chemin collé avec les guillemets de l'Explorateur s'affiche et s'ouvre sans eux.
- Placement : brancher, débrancher ou changer l'échelle d'un écran recentre la capsule en haut de son écran. Windows ne lui rend pas sa place exacte.
- Verre : les flous et les durées encore écrits en dur dans la musique, le micro et les réglages viennent de la même feuille.
- Code mort : retrait de la recherche Spotlight, des modes Liquid AI, du miroir de fenêtre et des anciens styles de dépôt, qu'aucun geste n'appelait. La recherche musicale et le dépôt Fichiers restent en place.
- Produit : Nolys est un îlot de contrôle Windows. Fichiers et Replay sont des modules livrés.
- Replay : une capture réelle d'une minute, son du PC et microphone, a exporté 58,27 s avec deux pistes AAC décodées.

- Icônes : modules nacrés rétablis dans les menus, les Réglages et le retour micro ; symboles sans contour au clic droit. Déplacer, Quitter et Personnaliser gardent des pictogrammes simples.
- Activités compactes : mêmes symboles nacrés pour Replay, REC, minuteur et bulles Replay/micro ; en-tête du mélangeur harmonisé, sans cadre autour des petits symboles.
- Replay : menus déroulants alignés aux différents zooms, défilement limité aux options et sélection préservée lors des réponses asynchrones de maintenance et de sources.
- Clips : commandes de lecture intégrées, barre de progression au même zoom que la vidéo, navigation au clavier, son et plein écran. Le logo Nolys utilisé comme pochette occupe son emplacement sans encart noir.
- Guide : accès directs aux pages Position, Menus et Raccourcis, avec focus transféré vers la page ouverte. Descriptions et aides des Réglages plus lisibles.

- Menu clic droit : la pilule reste immobile à l’ouverture et à la fermeture. La surface transparente couvre la zone utile du moniteur ; seul le menu se place selon sa taille réelle et les bords de l’écran, avec défilement si nécessaire.
- Retour micro : nouveau symbole nacré violet dans l’en-tête et la tuile du centre de contrôle, sur fond transparent.
- Halo : recalage immédiat après validation du placement et lors des changements du conteneur ; son zoom, ses dimensions et son rayon suivent ceux de la pilule.
- Placement : la barre suit immédiatement l’ouverture et le repli de l’aperçu, dans le même mouvement.
- Taille en mode placement : interpolation locale de la pilule, avec un zoom et une taille de WebView fixes pour éviter les rafraîchissements successifs de la fenêtre. Les boutons et la molette restent sous la souris.
- Déplacement : surface native stable sur le moniteur, suivi absolu du curseur et enregistrement au relâchement sans recadrage. Suppression des grandes marges de placement et d’un verrou réentrant pouvant figer l’application.
- Entrée/sortie du placement : zoom natif constant, sans petite copie décalée ; seule la bordure apparaît à l’entrée. « Terminer » replie l’aperçu avant de quitter le mode.
- Placement interrompu : Échap, perte de capture ou de focus arrêtent le glisser ; les commandes tardives ne déplacent plus la capsule après validation.
- Navigation : Fichiers retrouve l’état compact après une ouverture depuis le clic droit ou un raccourci ; un module demandé pendant le repli s’ouvre correctement. Le menu des modules conserve sa hauteur près du bord inférieur de l’écran.

## 2.6.6 — 5 novembre 2026

- Nouvelle identité Orbite nacrée pour Nolys, y compris l’icône Windows et l’installateur. Les modules et raccourcis Windows partagent des symboles sur fond transparent, colorés en CSS ; Replay adopte un rouge plus franc.
- Placement : retrait du petit texte sous les commandes, boutons de taille et d’aperçu stables sous la souris, et marges transparentes qui laissent passer les clics autour de l’Island. La pilule peut toujours toucher le haut de l’écran.
- Chrono et minuteurs : vue compacte, durées rapides et réglages du minuteur regroupés dans un panneau repliable.
- Replay : l’aperçu conserve toute sa largeur quand la source est indisponible.
- Réglages : un ancien retour de configuration ne peut plus écraser une restauration en cours.

## 2.6.5 — 5 novembre 2026

- Chrono et minuteurs : pendant la lecture musicale, la musique reste dans la capsule et les horloges s’affichent dans la bulle à gauche, comme en 2.6.3.

## 2.6.4 — 4 novembre 2026

- Fond musical adaptatif : assombrissement calculé à partir des zones claires de la pochette, avec protection des titres et des temps sans modifier le réglage d’intensité.
- Mode compact : dernière minute d’un minuteur prioritaire, puis REC et les autres horloges ; un replay en attente laisse la musique visible. Clic sur l’activité pour ouvrir son module.
- Retours d’action partagés entre les vues : même présentation, durée et annonce accessible pour les favoris, la copie de fichiers et la sauvegarde Replay.
- Icônes des boutons de menu harmonisées dans les différentes vues ; boutons regroupés plus faciles à cliquer et focus clavier visible dans le lecteur.
- Progression musicale : zone de clic élargie sans épaissir la piste, suppression du déplacement des temps au survol et infobulle contenue aux extrémités.
- Survols plus stables dans les groupes de boutons, indicateur de lecture sans pulsation continue et interactions simplifiées en mode de mouvement sobre.
- Un fond personnalisé mal renseigné ne bloque plus le démarrage. Les fonds distants respectent le mode hors ligne.

## 2.6.3 — 1 novembre 2026

- Menu au clic droit accessible dans toutes les vues de l’Island, avec accès direct à sa personnalisation. Les menus propres aux morceaux et le copier-coller dans les champs de texte sont préservés.
- Navigation clavier du menu : ouverture par la touche Menu ou Maj+F10 et retour du focus au contrôle d’origine après Échap.
- Un clic droit sur la progression musicale ou un curseur de volume ne modifie plus leur valeur.
- Fichiers : les onglets restent visibles à la fin de l’ouverture de la capsule, dans les trois niveaux de mouvement.
- Lecteur musical : l’icône du menu adopte la même finesse, la même taille et la même teinte que l’historique et les favoris.

## 2.6.2 — 31 octobre 2026

- Réglages : les menus déroulants restent dans la zone visible de la page, s’ouvrent vers le haut si nécessaire et font défiler leurs options sans déplacer la page. Navigation clavier et fermeture par Échap vérifiées sur les neuf sélecteurs.
- Island : le halo dispose de marges suffisantes sans être coupé. La position enregistrée de la capsule est conservée lors de la migration et des changements de taille ; les vues ouvertes s’adaptent aux limites de l’écran.
- Replay : réglages réorganisés, miniature ponctuelle de la source choisie, vignettes des clips, menus contenus dans la capsule et lecteur ajusté à la vidéo. Le flux audio et les commandes de capture ont été fiabilisés.
- Centre de contrôle : commandes Windows et audio plus fiables, navigation clavier, états indisponibles explicites et confirmation avant de quitter.
- Fluidité : listes de bibliothèque bornées, mises à jour Replay ciblées et travail des visualiseurs masqués réduit. La préférence système de réduction des mouvements est respectée.
- Sauvegardes, récupération et erreurs : préférences exportées plus complètes, reprise après échec de sauvegarde, conservation des originaux lors des réparations et meilleure remontée des erreurs audio.
- Dépendances : retrait du SDK inutilisé et mises à jour de sécurité ; commandes de vérification et CI Windows documentées.

## 2.6.1 — 30 octobre 2026

- Correction de la taille des pochettes dans la capsule pendant la lecture.
- Rétablissement des styles des vues dans l’application installée.

## 2.6.0 — 20 octobre 2026

### Réglages

- Les réglages de l’interface sont rangés dans un fichier commun : la version de développement, l’appli installée et ses mises à jour partagent les mêmes réglages (ceux de l’appli installée sont repris au premier lancement). Fini l’impression de « remise à zéro ».
- Bien plus fluides : interrupteurs qui basculent tout de suite, curseurs qui suivent le doigt (environ 26 → 360 images par seconde mesurées sur un écran rapide), plus de verre recalculé à chaque image. L’Island ne se redessine plus à chaque réglage tant que les Réglages sont ouverts.
- Apparence : aperçu de l’Island en direct (opacité, matière, grain, halo, flou). L’opacité n’apparaît qu’avec le Verre, la seule matière où elle agit. « Flou d’arrière-plan », qui n’agissait sur rien, devient « Flou de la pochette » (fond de la pilule et du lecteur).
- Tous les menus déroulants ont le même style : intitulé, icône devant chaque choix, une ligne par choix.

### Island

- Coins continus façon Liquid Glass (squircle), concentriques d’une forme à l’autre (barre latérale des Réglages, mini-lecteur, cartes du centre de contrôle). Plus de liseré sombre sur le bord, et la capsule redevient ronde dès le début du repli.
- Chaque module garde sa taille quand on change d’onglet. Seuls le clip ou l’image en lecture, les onglets Capture et Clips de Replay et Fichiers s’ajustent à leur contenu, et s’ouvrent directement à la bonne hauteur.
- Transitions calées sur la durée réelle du ressort ; changement d’onglet en fondu court ; la pilule ne change plus de largeur pour quelques pixels à chaque morceau.
- Mélangeur : sortie audio en cours affichée et modifiable d’un clic, une application coupée garde son volume, glisser son curseur rétablit vraiment le son, sous-titres inutiles retirés.
- Retour micro : module allégé (balance et latence restent dans les Réglages, accessibles par un nouveau bouton).
- Changements de morceau et de lecture détectés par événement Windows : réaction immédiate et moins de sondage quand l’Island est repliée.

### Fond d’écran

- Correction : le bureau pouvait rester bloqué sur une pochette quand l’ancien fond avait été déplacé ou supprimé. Nolys retrouve le vrai fond dans l’historique de Windows (ou le fond par défaut) et le remet au démarrage si besoin.
- Rendu à la taille du plus grand écran et en meilleure qualité : plus d’image agrandie ou de bandes dans le flou sur un écran large.

### Sécurité

- Correction d’une faille : le titre d’une page web (ou d’une fenêtre) qui joue du son était inséré sans échappement dans le mélangeur et pouvait y exécuter du code. Tous ces textes sont désormais échappés.
- Politique de sécurité du contenu (CSP) stricte et plus aucun script en ligne dans l’interface.

## 2.5.0 — 19 octobre 2026

- Nouveau module Fichiers : déposer ou sélectionner des fichiers, convertir les images en PNG/JPG/WebP/BMP, redimensionner, compresser en JPG et exporter des copies en conservant les originaux. Les traitements et résultats sont regroupés dans Activité.
- Aperçu des images sélectionnées et exportées en grand dans l’Island, avec retour par la flèche ou Échap. Copier, afficher dans le dossier et glisser les résultats vers une autre application.
- Nouveau module Replay & REC : tampon de replay instantané à durée et mémoire configurables, sauvegarde des dernières secondes et enregistrement continu jusqu’à arrêt. Capture d’écran ou de fenêtre via DXGI/WGC et encodage GPU via FFmpeg embarqué.
- Profils vidéo et réglages de résolution, FPS, débit, encodeur, son du PC et microphone. Le raccourci de sauvegarde fonctionne lorsque le panneau est fermé. Les performances et les formats disponibles dépendent du matériel et des pilotes Windows.
- Clips : lecteur vidéo intégré dans une Island élargie, renommage du fichier vidéo et suppression via la Corbeille Windows. La hauteur de la liste suit le nombre de clips.
- Indicateur caméra aux côtés de la capsule pendant une capture, positionné avec les bulles micro et chrono et masqué dans les panneaux ouverts. Bouton d’arrêt teinté de rouge.
- Réglages des menus : choix des modules visibles, ordre et raccourcis personnels. Correction de la barre de défilement fugitive à l’ouverture du menu.
- Interfaces Fichiers et Replay simplifiées : actions principales accessibles, détails techniques regroupés dans les réglages et panneaux ajustés à leur contenu.

## 2.4.0 — 17 octobre 2026

- Réglages ouverts directement dans l’Island, comme la Bibliothèque : la capsule s’agrandit (sa plus grande forme, 680 px de large) au lieu d’ouvrir une fenêtre à part. La fenêtre transparente de l’Island passe de 620 à 720 px de large pour leur faire place ; la pilule reste exactement au même endroit de l’écran. Depuis le menu, le clic droit, l’icône de la barre des tâches ou Ctrl+Alt+P (un second appui les referme) ; l’Island réapparaît si elle était masquée. Échap, ✕ ou un clic ailleurs les referment, le bouton ⊞ revient au menu.
- La capsule prend la hauteur de son contenu dans la Bibliothèque, l’Historique et les Réglages : avec un seul favori ou une page courte, plus de grand vide entre la liste et le lecteur. Elle ne bouge pas pendant une recherche (pas de saut à chaque lettre), ni quand on déplie une option des Réglages.
- Les Réglages prennent l’accent du thème ou de la pochette, éclairci s’il est trop sombre, et le thème choisi s’applique en direct à la capsule qui les entoure.
- Position : la taille de l’Island se règle par boutons − / + (5 % par pas). « Déplacer » referme les Réglages le temps du placement, puis les rouvre sur Position.
- Exporter les réglages passe par la fenêtre « Enregistrer sous » de Windows ; importer ou exporter ne referme plus l’Island pendant le choix du fichier.
- Correction : un titre de la Bibliothèque mis en pause ne bloque plus Spotify (ou un autre lecteur). Dès que celui-ci joue, il reprend l’Island et les touches média ; le titre local reste prêt dans la Bibliothèque et Lecture le reprend au même endroit (en mettant l’autre lecteur en pause).
- Correction : recliquer la page ouverte remonte en haut au lieu de laisser le verre des cartes passer sous le titre.

- Bibliothèque intégrée à l’Island : un mode de la capsule comme les autres (même ressort, mêmes boutons, accent du thème ou de la pochette), avec collections en pastilles, lignes en verre et mini-lecteur. Elle revient au menu ou se replie sans interrompre la lecture.
- Correction : « Importer » ouvre de nouveau le sélecteur de fichiers Windows (il échouait en silence). Une barre de progression suit l’import, même après avoir refermé puis rouvert la Bibliothèque.
- Historique refait sur le modèle de la Bibliothèque : taille fixe (plus de sauts de hauteur pendant la recherche), filtres en pastilles, lignes en verre, menu ⋯ (rechercher, ouvrir dans le lecteur d’origine, retirer) et clic sur une ligne pour relancer le titre. Un titre local partage son favori avec la Bibliothèque.
- Dossier de musique déplacé : réimporter retrouve les titres au lieu de les dupliquer (même fichier, même durée), « Retrouver le fichier » retrouve aussi les autres titres du dossier, et les doublons déjà créés sont fusionnés au chargement. Playlists et favoris sont conservés.
- Ouverture de la Bibliothèque et de l’Historique sans à-coup en fin de ressort : la vue a sa taille finale dès le départ, les lignes arrivent une fois la capsule posée, et la vue est préparée au repos après le lancement.
- Boutons en verre (Liquid Glass) sur le mini-lecteur de la Bibliothèque, comme dans le Lecteur ; l’accent reste lisible avec une pochette très sombre.
- Correction de l’ouverture des Réglages : les fenêtres partagent désormais les mêmes options WebView2.
- Bibliothèque musicale personnelle : import de fichiers ou de dossiers, informations et pochettes des fichiers, favoris, recherche et playlists réordonnables. Les fichiers originaux restent à leur emplacement.
- Lecture locale reliée à l’Island : file de lecture, volume, déplacement dans le morceau, aléatoire et répétition. Fermer la Bibliothèque laisse la musique continuer tant que Nolys fonctionne.
- Récupération d’un fichier déplacé sans perdre ses playlists, détection des doublons à l’import et sauvegarde atomique de la collection.
- Menu plus compact avec des marges équilibrées ; notifications lisibles au clic avec retour au panneau précédent.

## 2.2.3 — 15 octobre 2026

- Correction : l'Island ne disparaît plus quand on agrandit une fenêtre (ou qu'on la colle en haut de l'écran) sur un écran sans barre des tâches. Une appli à barre de titre maison (ChatGPT, VS Code…) passait alors pour un plein écran. Vidéo, jeu et F11 masquent toujours l'Island.

## 2.2.2 — 15 octobre 2026

- Performance : le halo qui respire pendant la lecture avance 24 fois par seconde au lieu de suivre le rafraîchissement de l'écran (jusqu'à 360 Hz), et les bulles cachées sous la pilule ne pulsent plus. Rendu identique, processeur divisé par 2,5 environ pendant la lecture.
- Nouveau réglage « Images par seconde » (Apparence) : plafond des animations continues qui se redessinent, 60 par défaut, jusqu'à 240 ou la fréquence de l'écran.
- Performance : quand l'Island est masquée (plein écran, raccourci), ses animations se mettent en pause et reprennent au même point quand elle revient.

## 2.2.1 — 15 octobre 2026

- Pochette : après un précédent ou suivant, l'ancienne pochette (ou le logo du navigateur) ne reste plus si rien n'est trouvé.
- Minuteur et chrono dans une bulle à gauche de la pilule ; placement, titres et réglages retouchés.
- Icônes harmonisées dans l'Island et les Réglages.

## 2.2.0 — 15 octobre 2026

### Raccourcis clavier (nouvelle section « Raccourcis » des Réglages)

- Chaque action a sa propre combinaison, réglable en cliquant puis en appuyant sur les touches (Échap annule).
- Une touche seule est refusée (sauf F1 à F24), et une combinaison déjà utilisée par une autre action est signalée.
- Une combinaison prise par Windows ou une autre application est signalée dans les Réglages et au démarrage de l’Island.
- Interrupteur par action : désactiver sans effacer la combinaison.
- Actions : afficher ou masquer l’Island, mode placement, ouvrir le lecteur / le mixer / le centre de contrôle / le retour micro, lecture-pause, titre précédent et suivant, capture d’écran rapide, ouvrir les Réglages.
- Les raccourcis suivent les profils et les exports de réglages.

### Personnalisation (nouvelle page « Island » des Réglages)

- Thèmes en un clic : Cuivre, Néon, Minimal, Pochette, Nuit (matière, halo, visualiseur et couleurs d'un coup, puis tout reste réglable).
- Pilule : forme de la pochette (ronde, arrondie, carrée), titre affiché ou non, largeur maximale (180 à 340 px), défilement des titres longs activable.
- Visualiseur : 4 styles (gélules façon Apple, égaliseur, onde façon Siri, points), 3 à 9 barres, halo des barres, affichage dans la pilule et/ou le lecteur, couleurs (Liquide, pochette, unie, dégradé), sensibilité.
- Lecteur et halo : intensité de la pochette floutée en fond du lecteur, halo qui respire pendant la lecture ou fixe.
- Les réglages du visualiseur quittent la page Musique pour cette nouvelle page.

### Corrections

- Pochette après précédent/suivant : l'ancienne pochette (ou le logo Chrome) ne reste plus quand la recherche ne trouve rien pour le nouveau morceau.
- Fond d'écran pochette : une pochette encore en attente pouvait revenir juste après la désactivation ; elle est maintenant annulée, et l'option est revérifiée avant d'appliquer.
- Réglages : l'en-tête est en verre dépoli, et les cartes ne réapparaissent plus derrière le titre quand on fait défiler.
- Menus déroulants des Réglages : le bouton reste visible quand le menu est ouvert (le menu s'en détache au lieu de le remplacer).

- Pilule repliée : le titre du morceau s'affiche entre la pochette et l'onde, et la pilule prend la largeur de son contenu (150 à 240 px, avec le ressort à chaque morceau). Au-delà, le titre défile en boucle.
- Visualiseur refait façon Apple : 5 barres en gélule centrées, chacune à son rythme, aux couleurs de la pochette avec un léger halo, qui retombent en points à la pause. Dessin net sur les écrans haute densité.
- Pilule repliée : l'onde est posée dans le bout droit, symétrique de la pochette ronde ; le contenu ne déborde plus du bord.
- Lecteur ouvert : la bande de barres coupée en bas est remplacée par la même onde, à droite du titre.
- Lecteur ouvert plus compact : les temps sont collés sous la barre de progression, en Inter avec des chiffres de largeur fixe, et le vide du bas a disparu.
- Titre trop long (pilule et lecteur) : il défile en boucle vers la gauche, sans retour en arrière, au lieu d'être coupé ; la copie suit de près.

## 2.1.0 — 14 octobre 2026

### Retour micro (nouveau)

- Entends ta voix dans le casque en direct, comme sur un casque de jeu. Le traitement est natif (WASAPI), sans pilote ni logiciel tiers.
- Volume de 0 à 200 % avec saturation douce, balance gauche/droite.
- Anti-bruit IA avec RNNoise (open source, tourne en local), porte de bruit au seuil réglable, coupe-bas à 90 Hz.
- Latence au choix (faible, normale, sûre), micro et sortie au choix, suivi automatique des périphériques par défaut.
- Alerte quand la sortie est une enceinte (risque de Larsen).
- Nouvelle vue dans l'Island avec vumètre en direct : le seuil de la porte se glisse directement sur le vumètre.
- Tuile « Micro » dans le centre de contrôle (clic : activer, flèche : régler), entrée « Micro » dans le menu, page « Retour micro » dans les Réglages.
- Bulle d'activité à côté de la pilule, dans la même matière que la pilule (pochette floutée, halo), avec des barres qui suivent ta voix. Clic : régler, clic droit : couper.
- Les réglages sont gardés et le retour reprend tout seul au démarrage.

### Island

- Le visualiseur ignore le retour micro : il ne suit que la musique et les autres applications.
- Gain automatique du visualiseur : les barres bougent autant à faible volume (Windows, lecteur, morceau calme) qu'à fort volume.
- Les animations restent actives quand les « effets d'animation » de Windows sont coupés (le réglage « Mouvement sobre » sert à les réduire).
- La pilule se déforme maintenant comme un ressort (léger rebond façon iPhone), plus marqué en mouvement « vif ».
- Le contenu apparaît en cascade avec un flou qui se dissipe ; la pilule s'écrase légèrement quand on clique.
- Menu des modules sur 4 colonnes.
- Pochette ronde dans la pilule repliée, centrée dans son bout arrondi.

## 2.0.2 — 8 octobre 2026

- Nouvelle identité Nolys, anciennement Liquid Dynamic Island.
- N Liquid Glass cuivre/champagne et icônes Windows multirésolution.
- Logo des réglages, pochette de secours, barre système et visuels NSIS harmonisés.
- Couleurs de repos, halo, réglages et visualiseur en cuivre/champagne ; les préférences existantes et les pochettes restent prioritaires.
- Intitulés et documentation mis à jour ; identifiant, sauvegardes et canal de mise à jour conservés.

## 2.0.1 — 8 octobre 2026

Version publiée sous le nom Liquid Dynamic Island. Voir les [notes de version](https://github.com/NALYD2400/dynamique-island/releases/tag/v2.0.1).
