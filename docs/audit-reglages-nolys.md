# Audit des réglages de Nolys

30 novembre 2026 · État de référence `a221107`

Le panneau propose 11 rubriques. Les choix pour modifier la capsule, la musique et ses menus sont répartis selon les composants qui les contiennent. L’audit les examine selon ce que la personne cherche à faire. La priorité est estimée à partir des fonctions et de leurs parcours dans le code. Elle ne s’appuie sur aucune mesure de fréquence réelle. [Navigation actuelle](../src/settings/App.jsx#L25)

## Ce qui mérite d’être regroupé

- **Réglages de la capsule.** La matière et l’opacité se trouvent dans Apparence, les thèmes et la forme de la pochette dans Island, le contenu de la pilule repliée dans Musique, l’échelle dans Position. Rassembler ces points d’entrée dans **Affichage**, avec « Position et taille » visible en haut. [Apparence](../src/settings/pages/Appearance.jsx) · [Island](../src/settings/pages/Island.jsx) · [Musique](../src/settings/pages/Music.jsx) · [Position](../src/settings/pages/Position.jsx)
- **Pochettes.** La forme de la vignette, les couleurs de thème, le flou, la pochette dans la capsule repliée et l’intensité du fond de l’Island ouverte sont des commandes différentes. Les réunir dans « Pochettes dans Nolys » aide à comprendre leur portée. Présenter le fond d’écran Windows dans une section à part de la même page, avec sa propre activation. [Options actuelles](../src/settings/pages/Island.jsx#L31) · [Flou et couleurs](../src/settings/pages/Appearance.jsx) · [Fond Windows](../src/settings/pages/Wallpaper.jsx)
- **Confidentialité.** « Mode hors ligne » est dans Musique, alors qu’il couvre aussi la météo, les images distantes et les mises à jour. Le placer dans **Application → Connexions et confidentialité**. La recherche de pochettes manquantes garde un accès dans Musique et affiche clairement l’envoi du titre et de l’artiste. Une indication peut expliquer qu’elle est suspendue lorsque le mode hors ligne est actif. [Libellés actuels](../src/settings/pages/Music.jsx#L17) · [Application du mode hors ligne](../src-tauri/src/commands/app.rs#L80)
- **Menus et raccourcis.** Le clic droit, la grille des modules et les boutons du widget Raccourcis sont trois destinations différentes. Les afficher ensemble dans **Menus et outils** avec leurs noms complets. Donner à « Raccourcis clavier » son propre libellé et garder « Ville météo » près du widget correspondant. Masquer un bouton dans un menu et désactiver son module sont deux actions distinctes qui doivent rester identifiables. [Menus](../src/settings/pages/Menus.jsx) · [Widget et modules](../src/settings/pages/ControlCenter.jsx) · [Disponibilité des entrées](../src/shared/menu-config.js#L85) · [Catalogue clavier](../src/shared/hotkeys.js#L10)
- **Thèmes, profils et performances.** Un thème touche la matière, le halo, le visualiseur, l’opacité globale et le flou. Par exemple, Cuivre règle l’opacité à 92 % et Minimal à 100 %. Un profil de Général change davantage, dont les modules, le volume et les alertes Windows. Un profil micro est par paire de périphériques. Les noms et les descriptions devraient indiquer ces trois portées avant l’application. Regrouper « Images par seconde » avec le mode Économie, en gardant le choix de mouvement visible pour les personnes qui en ont besoin. [Préréglages](../src/settings/state/presets.js#L95) · [Profils](../src/settings/pages/General.jsx) · [Profil micro](../src/settings/pages/MicMonitor.jsx#L152)

## Décisions par rubrique actuelle

### Général

- Garder visibles « Lancer au démarrage », « Toujours au premier plan », « Masquer en plein écran », « Notifications » et « Mode économie ». Ces réglages changent le comportement général de l’application. Les profils restent accessibles sous « Plus d’options ».
- Rapprocher Mode économie et Images par seconde dans « Performances ». Garder Mode économie accessible directement. Replier le plafond de cadence et les effets sonores dans « Avancé ».
- Garder les profils Musique, Travail, Gaming et personnels. Afficher les effets qui dépassent l’apparence, notamment le volume et les alertes. Présenter « Bien démarrer » au premier lancement et garder le guide accessible depuis Application. [Général](../src/settings/pages/General.jsx) · [Guide](../src/settings/components/GettingStarted.jsx)

### Island

- Déplacer Thèmes, Forme de la pochette, Titre du morceau, Largeur maximale et Titres longs qui défilent vers **Affichage → Island repliée**. Séparer « Contenu quand l’Island est repliée » des choix qui dépendent de ce contenu. Afficher la largeur et le défilement quand un titre est affiché.
- Déplacer « Dans la pilule » et « Dans le lecteur » vers **Musique → Visualiseur**. Garder les deux emplacements et le style accessibles. Replier nombre de barres, halo des barres, couleurs fixes ou en dégradé et intensité.
- Déplacer le fond de pochette replié et ouvert vers **Affichage → Pochettes dans Nolys**. Mettre « Halo qui respire » au même endroit que la configuration du halo. [Island](../src/settings/pages/Island.jsx)

### Apparence

- Garder visibles le thème, le matériau, l’opacité, l’écran et la taille. L’aperçu de l’opacité montre ensemble la capsule, le clic droit et les bulles à partir d’une seule valeur. Le terme « Opacité du fond » distingue ce réglage de la présence et de l’intensité de la pochette.
- Rapprocher flou de la pochette et couleurs adaptées à la pochette dans « Pochettes dans Nolys ». Le flou et la synchronisation de la couleur restent deux choix indépendants.
- Replier le halo, sa couleur, son intensité, sa respiration, le grain et les animations dans « Plus d’options ». Déplacer le plafond de cadence vers **Général → Performances**. [Apparence](../src/settings/pages/Appearance.jsx)

### Musique

- Garder « Lecteur de musique », « Afficher la durée », « Boutons rapides » et la molette dans Musique. Rendre explicite si la molette règle le volume du lecteur actif ou celui de Windows.
- Déplacer « Pilule réduite » dans Affichage sous un nom qui décrit le résultat, comme « Contenu de l’Island repliée ». Garder la recherche de pochettes manquantes sous un bloc visible « Pochettes en ligne ».
- Déplacer le mode hors ligne vers Application. Un lien depuis « Pochettes en ligne » reste intéressant lorsque le mode empêche la recherche. [Musique](../src/settings/pages/Music.jsx)

### Fond d’écran

- Garder le basculement « Pochette en fond d’écran Windows ». Déplacer la page dans **Affichage → Fond d’écran Windows**, avec l’option en tête du bloc.
- Continuer à révéler le style, le niveau de flou et l’assombrissement seulement quand le fond est activé et que le style concerné les utilise. [Fond d’écran](../src/settings/pages/Wallpaper.jsx)

### Menus et Centre de contrôle

- Garder les éditeurs de la grille et du clic droit. Les présenter comme deux onglets ou sous-sections de **Menus et outils**, avec « Ajouter un bouton » à portée de la liste.
- Garder ordre, visibilité par menu, titre, destination, icône Windows automatique ou choix manuel, et édition des boutons. Laisser le réglage de l’en-tête musical dans le clic droit.
- Déplacer sous « Modules disponibles » les activations de Contrôle et Chrono. Renommer « Widget du bas » en « Widget du Centre de contrôle ». Montrer la ville avec Météo, et les quatre emplacements uniquement avec le widget Raccourcis. [Menus](../src/settings/pages/Menus.jsx) · [Centre de contrôle](../src/settings/pages/ControlCenter.jsx)

### Raccourcis

- Garder les 16 actions, leurs interrupteurs et les groupes Island, Musique, Outils et Replay & REC. Renommer la rubrique « Raccourcis clavier ».
- Garder le rétablissement des raccourcis en bas de page. Faire remonter les synonymes utiles à une recherche future, comme « démarrer REC », « masque », « chronomètre » ou « capture ». [Page](../src/settings/pages/Shortcuts.jsx) · [Actions](../src/shared/hotkeys.js#L10)

### Retour micro

- Placer en tête l’activation, le micro, la sortie (casque ou enceintes), le volume et l’état. Le choix du casque doit apparaître avant les réglages de traitement.
- Replier anti-bruit, porte de bruit, seuil, coupe-bas, latence, balance et profils par matériel sous « Plus d’options ». Le seuil reste lié à l’activation de la porte de bruit.
- Garder « Bulle d’activité » ici, où elle décrit le retour micro. Une entrée dans Affichage risquerait de la faire passer pour un réglage de toutes les bulles. [Retour micro](../src/settings/pages/MicMonitor.jsx)

### Position

- Déplacer écran, taille, déplacement et recentrage vers **Affichage → Position et taille**. Garder le point d’entrée depuis le clic droit. [Position](../src/settings/pages/Position.jsx)

### À propos

- Renommer la rubrique **Application**. Garder version, mises à jour, import et export accessibles. Rassembler diagnostic, vignettes Replay, pochettes orphelines et autres informations de stockage dans « Maintenance ».
- Garder les commandes de nettoyage près des volumes qu’elles expliquent. Préserver le guide et la sortie de l’application. [À propos](../src/settings/pages/About.jsx) · [Maintenance](../src/settings/pages/Maintenance.jsx)

## Candidats au nettoyage

- `glassControls` est encore lu, sauvé et importé, alors que le rendu renvoie toujours `false`. C’est un candidat au nettoyage du schéma après un test d’import d’anciens profils. Aucune option active n’a été identifiée pour cette clé dans les pages de Réglages. [Stockage](../src/settings/state/storage.js#L52) · [Rendu](../src/island/dynamic-island/features/glass.js)
- Revoir les termes en double avant de fusionner le comportement. « Halo » peut désigner la capsule ou les barres, « fond » peut désigner la capsule ou Windows, et « raccourci » peut désigner un bouton ou une combinaison clavier. Les commandes ont des cibles distinctes.
- Garder Fichiers et Replay & REC dans leurs panneaux dédiés pour les préférences d’export, de capture et de stockage propres à ces tâches. L’entrée Application peut signaler que la sauvegarde globale inclut ces préférences. [Sauvegarde](../src/settings/pages/About.jsx#L66)

## Essais d’organisation

1. **Regroupé.** Sept rubriques stables dans la colonne latérale. Chaque page présente de trois à cinq réglages ou actions directement. Les autres sont dans un seul volet « Plus d’options », qui s’ouvre en accédant à un réglage depuis un parcours ou la recherche.
2. **Essentiels.** Un accueil contient des accès directs à quelques actions fréquentes. « Tous les réglages » ouvre les mêmes sept rubriques. Cette solution aide au premier lancement et ajoute un écran aux parcours moins fréquents.
3. **Par tâche.** Une recherche et des entrées formulées en actions servent de point de départ. Le classement regroupé reste disponible pour parcourir les options et pour les cas où le nom du réglage est inconnu.

Je recommande **Regroupé** comme navigation principale, avec une recherche en complément. La même rubrique mène aux réglages proches les uns des autres et les liens de l’Island peuvent continuer à ouvrir la même destination. L’accueil Essentiels peut rester une aide de démarrage. La recherche est particulièrement pertinente pour des termes précis comme « FiveM », « REC », « flou » ou « hors ligne ».

Les essais couvrent sept parcours. Régler l’opacité, changer d’écran, ajouter FiveM à la grille, choisir un casque pour le retour micro, activer le mode hors ligne, retrouver la touche REC et exporter un diagnostic. Les prototypes servent à comparer les chemins et simulent les actions. Une réorganisation dans l’application devra conserver les clés sauvegardées, les profils et les liens qui ouvrent directement une rubrique. [Enregistrement](../src/settings/state/storage.js#L170) · [Réinitialisation par page](../src/settings/state/useSettings.js#L160) · [Navigation des Réglages](../src/settings/App.jsx#L25)
