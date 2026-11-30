# Inventaire des icônes de Nolys

**30 novembre 2026 · Code de travail Windows 2.6.8**

L’inventaire recoupe les deux captures fournies avec le code de l’Island, les réglages React et les ressources Windows. Il recense **168 noms de glyphes Phosphor** référencés par Nolys, y compris les replis et les états calculés, **24 monogrammes** de services et d’applications, les éléments d’identité natifs et **27 PNG `glass-outline`** encore livrés dans le dossier public. Les mêmes symboles peuvent servir sur plusieurs écrans.

Les captures ont été faites avec Phosphor. Après la migration, les 168 clés historiques `ph-…` correspondent à des SVG Lucide embarqués. Le logo Nolys et les icônes récupérées du Shell Windows suivent leurs propres chemins. Les PNG `glass-outline` sont des ressources historiques conservées avec leur script d’export. [Nouvelle bibliothèque](../src/public/assets/icons/lucide-shapes.css) · [Résolveur](../src/shared/module-art.js#L35) · [Grille](../src/island/dynamic-island/views/menu.js#L42) · [Raccourcis Windows](../src/shared/shortcut-art.js#L3) · [Script d’export](../tools/export-brand-icons.ps1#L163)

- [Entrées de la capture](#les-14-entrées-de-la-capture)
- [Destinations des autres raccourcis](#autres-destinations-de-menu-et-de-lanceur)
- [Glyphes, un par un](#les-168-glyphes-phosphor)
- [Monogrammes et sources musicales](#monogrammes-et-sources-musicales)
- [Logo, icônes Windows et indicateurs](#logo-icônes-windows-et-indicateurs)
- [Anciens PNG](#les-27-png-glass-outline)
- [Méthode de régénération](#méthode-de-régénération-recommandée)

## Les 14 entrées de la capture

Ordre de lecture par rangée, de gauche à droite. Les deux images montrent la même grille.

| Emplacement | Nom | Icône affichée | Destination et fonction |
| --- | --- | --- | --- |
| 1 · 1 | Fichiers | `ph-tray-arrow-down` | `liquid:files`. Ouvrir le dépôt de fichiers, la conversion d’images, la copie et l’activité. [Vue Fichiers](../src/island/dynamic-island/views/files.js#L1) |
| 1 · 2 | Replay | `ph-film-strip` | `liquid:replay`. Ouvrir Replay & REC, le tampon vidéo, l’enregistrement continu et les clips. [Vue Replay](../src/island/dynamic-island/views/replay.js#L1) |
| 1 · 3 | Contrôle | `ph-toggle-left` | `liquid:control`. Accéder aux commandes rapides Windows et Nolys et aux widgets du Centre de contrôle. [Centre de contrôle](../src/island/dynamic-island/views/control-center.js#L185) |
| 1 · 4 | Lecteur | `ph-music-notes` | `liquid:music`. Ouvrir le morceau en cours, les commandes de lecture et les accès à la bibliothèque ou à l’historique. [Vue Lecteur](../src/island/dynamic-island/views/music.js#L68) |
| 2 · 1 | Historique | `ph-clock-counter-clockwise` | `liquid:music-history`. Consulter les écoutes et retrouver les favoris. [Historique](../src/library/history.js#L11) |
| 2 · 2 | Chrono | `ph-timer` | `liquid:timer`. Ouvrir le chronomètre et les minuteurs. [Chrono](../src/island/dynamic-island/views/timer.js#L74) |
| 2 · 3 | Réseau | `ph-globe-stand` | `liquid:network`. Ouvrir Pulse Réseau et lire les débits envoyés et reçus. [Pulse Réseau](../src/island/dynamic-island/views/system.js#L180) |
| 2 · 4 | Mélangeur | `ph-faders` | `liquid:mixer`. Régler le volume par application et sélectionner les appareils audio. [Mélangeur](../src/island/dynamic-island/features/mixer.js#L415) |
| 3 · 1 | Micro | `ph-microphone` | `liquid:mic`. Ouvrir Retour micro, l’écoute de sa voix, les périphériques et les filtres. [Vue Micro](../src/island/dynamic-island/views/mic-monitor.js#L54) |
| 3 · 2 | Bibliothèque | `ph-books` | `liquid:library`. Importer et lire ses morceaux, organiser les playlists et la file d’attente. [Bibliothèque](../src/library/view.js#L13) |
| 3 · 3 | Réglages | `ph-gear-six` | `liquid:settings`. Ouvrir les préférences Nolys. [Réglages](../src/settings/App.jsx#L25) |
| 3 · 4 | Capture d’écran | `ph-scissors` | `ms-screenclip:`. Ouvrir l’outil de capture de Windows. [Commande et pictogramme](../src/shared/module-art.js#L9) |
| 4 · 1 | FiveM | Icône Windows en couleurs, avec flèche de raccourci | Lance le raccourci utilisateur. Son chemin est enregistré dans ses préférences locales. L’image est compatible avec le mécanisme de récupération du Shell et son chemin exact ne figure ni sur les captures ni dans le code. [Chargement de l’icône](../src/shared/shortcut-art.js#L3) · [Lancement](../src/island/dynamic-island/views/menu.js#L26) |
| 4 · 2 | Gestionnaire des tâches | `ph-chart-bar` | `taskmgr.exe`. Ouvrir le gestionnaire Windows pour consulter processus et performances. [Commande et pictogramme](../src/shared/module-art.js#L8) |

Les actions internes et leurs libellés sont déclarés dans le catalogue. Le lanceur intercepte `liquid:` dans JavaScript et transmet les autres destinations au cœur natif. Le test du menu confirme notamment l’association entre `ms-screenclip:` et les ciseaux. [Catalogue](../src/shared/menu-config.js#L3) · [Navigation](../src/island/dynamic-island/features/navigation.js#L147) · [Test de la capture](../tools/tests/module-art.test.mjs#L16)

## Autres destinations de menu et de lanceur

| Entrée | Icône | Destination |
| --- | --- | --- |
| Menu des modules / Widgets | `ph-squares-four` | `liquid:menu`, aussi `liquid:widgets` en navigation. Clic droit si ajouté et retour depuis plusieurs panneaux. |
| Déplacer et redimensionner | `ph-arrows-out-cardinal` | Active les poignées de position et d’échelle de l’Island. |
| Quitter Nolys | `ph-power` | Ferme l’application depuis le clic droit ou le Centre de contrôle. |
| Personnaliser ce menu | `ph-pencil-simple` | Ouvre Réglages → Menus depuis le clic droit. |
| Recherche musicale | `ph-magnifying-glass` | `liquid:music-search`. Recherche dans Nolys ou ouvre le fournisseur correspondant. |
| Explorateur | `ph-folder` | `explorer.exe`. |
| Paramètres Windows | `ph-app-window` | `ms-settings:`. |
| Calculatrice | `ph-calculator` | `calc.exe`. |
| Terminal | `ph-terminal-window` | `cmd.exe`. |
| Bloc-notes | `ph-notebook` | `notepad.exe`. |
| Paint | `ph-paint-brush` | `ms-paint:`. |

[Catalogue du clic droit](../src/shared/menu-config.js#L3) · [Actions du clic droit](../src/island/dynamic-island/features/events.js#L355) · [Commandes Windows](../src/shared/module-art.js#L15) · [Préréglages du lanceur](../src/settings/state/presets.js#L3)

Le choix **Automatique** suit la commande prédéfinie ou récupère le visuel Shell d’un chemin local absolu `.exe`, `.lnk` ou `.url`. Les autres raccourcis utilisent le pictogramme enregistré, avec huit choix manuels. Le widget Raccourcis du Centre de contrôle résout les commandes prédéfinies et utilise ensuite le pictogramme de sa propre configuration. [Choix dans Menus](../src/settings/pages/Menus.jsx#L117) · [Résolveur Shell](../src/shared/shortcut-art.js#L3) · [Widget Raccourcis](../src/island/dynamic-island/views/control-center.js#L85)

| Choix manuel enregistré | Glyphe affiché |
| --- | --- |
| Lien `ph-arrow-square-out` | `ph-arrow-square-out` |
| Dossier `ph-folder` | `ph-tray-arrow-down` |
| Site web `ph-globe` | `ph-globe` |
| Application `ph-app-window` | `ph-app-window` |
| Favori `ph-star` | `ph-star` |
| Jeu `ph-game-controller` | `ph-game-controller` |
| Code `ph-code` | `ph-code` |
| Musique `ph-music-notes` | `ph-music-notes` |

[Les huit valeurs de préférence](../src/shared/menu-config.js#L20) · [Correspondance avec les symboles affichés](../src/shared/module-art.js#L20)

## Les 168 glyphes Phosphor

Une ligne par nom historique. Le rôle couvre les usages de l’interface et les replis déclarés par le code. Les numéros ouvrent les références, y compris les valeurs fournies à une fonction de rendu ou déterminées par un état. La feuille Lucide conserve les variantes renforcées et pleines quand elles distinguent une action ou un état. [Feuille Phosphor archivée](../branding/archive/phosphor/phosphor.css) · [Feuille Lucide](../src/public/assets/icons/lucide.css) · [Chargement dans les panneaux internes](../src/library/panel.js#L24) · [Composant Réglages](../src/settings/components/controls.jsx#L14)

### Modules, lancement et raccourcis

| Glyphe | Rôle et surfaces | Références |
| --- | --- | --- |
| `ph-app-window` | Ouvrir les Paramètres Windows. Également pictogramme « Application » et repli pour une commande personnelle dans Menus. | [Menus.jsx 45](../src/settings/pages/Menus.jsx#L45) · [menu-config.js 20](../src/shared/menu-config.js#L20) · [module-art.js 10](../src/shared/module-art.js#L10) [12](../src/shared/module-art.js#L12) [22](../src/shared/module-art.js#L22) |
| `ph-books` | Entrée du module Bibliothèque et accès depuis le lecteur local. | [module-art.js 7](../src/shared/module-art.js#L7) |
| `ph-calculator` | Lancer la Calculatrice Windows. | [constants.js 16](../src/island/dynamic-island/helpers/constants.js#L16) · [presets.js 7](../src/settings/state/presets.js#L7) [33](../src/settings/state/presets.js#L33) · [module-art.js 8](../src/shared/module-art.js#L8) |
| `ph-camera` | Symbole de repli du préréglage Capture d’écran dans les réglages du lanceur. | [presets.js 11](../src/settings/state/presets.js#L11) |
| `ph-chart-bar` | Lancer le Gestionnaire des tâches. Sert aussi à choisir le visualiseur Égaliseur. | [presets.js 80](../src/settings/state/presets.js#L80) · [module-art.js 8](../src/shared/module-art.js#L8) |
| `ph-clock-counter-clockwise` | Ouvrir l’Historique d’écoute. Marque aussi le filtre Récents, l’historique musical vide et l’activité Fichiers vide. | [files / controller.js 50](../src/files/controller.js#L50) · [history.js 11](../src/library/history.js#L11) [82](../src/library/history.js#L82) [87](../src/library/history.js#L87) · [presets.js 13](../src/settings/state/presets.js#L13) · [menu-config.js 8](../src/shared/menu-config.js#L8) · [module-art.js 5](../src/shared/module-art.js#L5) |
| `ph-code` | Choix manuel « Code » pour un raccourci et identification d’une version de développement dans À propos. | [About.jsx 11](../src/settings/pages/About.jsx#L11) · [menu-config.js 20](../src/shared/menu-config.js#L20) · [module-art.js 23](../src/shared/module-art.js#L23) |
| `ph-cpu` | Mesures processeur dans Système et Contrôle. Aussi symbole de repli du Gestionnaire des tâches. | [constants.js 15](../src/island/dynamic-island/helpers/constants.js#L15) · [control-center.js 100](../src/island/dynamic-island/views/control-center.js#L100) · [system.js 31](../src/island/dynamic-island/views/system.js#L31) · [presets.js 6](../src/settings/state/presets.js#L6) [32](../src/settings/state/presets.js#L32) |
| `ph-faders` | Entrée du Mélangeur et titre du panneau de volumes. | [module-art.js 6](../src/shared/module-art.js#L6) |
| `ph-files` | Documents génériques pour le module Fichiers compact. Également symbole de repli de son entrée de menu. | [files.js 15](../src/island/dynamic-island/views/files.js#L15) · [menu-config.js 4](../src/shared/menu-config.js#L4) |
| `ph-film-strip` | Ouvrir Replay & REC, identifier son satellite et illustrer la liste de clips vide. Sert aussi pour un fichier vidéo et l’apparence de pochette Cinématique. | [files / controller.js 9](../src/files/controller.js#L9) [22](../src/files/controller.js#L22) · [replay / controller.js 201](../src/replay/controller.js#L201) · [presets.js 148](../src/settings/state/presets.js#L148) · [module-art.js 4](../src/shared/module-art.js#L4) |
| `ph-folder` | Explorateur Windows, dossier importé dans Fichiers et sélection du dossier de sortie dans Replay. | [files / controller.js 9](../src/files/controller.js#L9) [22](../src/files/controller.js#L22) · [constants.js 13](../src/island/dynamic-island/helpers/constants.js#L13) · [replay / controller.js 149](../src/replay/controller.js#L149) · [presets.js 4](../src/settings/state/presets.js#L4) [30](../src/settings/state/presets.js#L30) · [menu-config.js 20](../src/shared/menu-config.js#L20) · [module-art.js 10](../src/shared/module-art.js#L10) [21](../src/shared/module-art.js#L21) |
| `ph-game-controller` | Choix « Jeu » pour un raccourci et profil rapide Gaming. | [presets.js 214](../src/settings/state/presets.js#L214) · [menu-config.js 20](../src/shared/menu-config.js#L20) · [module-art.js 22](../src/shared/module-art.js#L22) |
| `ph-gear` | Symbole de repli des Paramètres Windows dans le lanceur. Sert à choisir le moteur FFmpeg dans Replay. | [constants.js 14](../src/island/dynamic-island/helpers/constants.js#L14) · [replay / controller.js 178](../src/replay/controller.js#L178) · [presets.js 5](../src/settings/state/presets.js#L5) [31](../src/settings/state/presets.js#L31) |
| `ph-gear-six` | Ouvrir les Réglages Nolys et identifier Général. Sert aussi à ouvrir la configuration depuis Contrôle et Micro. | [settings / App.jsx 26](../src/settings/App.jsx#L26) · [presets.js 18](../src/settings/state/presets.js#L18) · [menu-config.js 14](../src/shared/menu-config.js#L14) · [module-art.js 7](../src/shared/module-art.js#L7) |
| `ph-globe` | Choix manuel « Site web » ou source musicale web dans Recherche et Historique. | [fournisseurs / music-search.js 29](../src/island/dynamic-island/helpers/music-search.js#L29) · [menu-config.js 20](../src/shared/menu-config.js#L20) · [module-art.js 12](../src/shared/module-art.js#L12) [21](../src/shared/module-art.js#L21) |
| `ph-globe-stand` | Ouvrir Pulse Réseau et identifier son panneau, y compris dans les choix du lanceur. | [system.js 186](../src/island/dynamic-island/views/system.js#L186) · [presets.js 16](../src/settings/state/presets.js#L16) · [menu-config.js 10](../src/shared/menu-config.js#L10) · [module-art.js 6](../src/shared/module-art.js#L6) |
| `ph-microphone` | Ouvrir ou activer Retour micro. Identifie aussi une entrée audio standard et la sortie d’un choix de micro. | [mixer.js 384](../src/island/dynamic-island/features/mixer.js#L384) · [mixer-icons.js 40](../src/island/dynamic-island/helpers/mixer-icons.js#L40) · [mic-monitor.js 112](../src/island/dynamic-island/views/mic-monitor.js#L112) [267](../src/island/dynamic-island/views/mic-monitor.js#L267) · [settings / App.jsx 34](../src/settings/App.jsx#L34) · [MicMonitor.jsx 138](../src/settings/pages/MicMonitor.jsx#L138) · [menu-config.js 12](../src/shared/menu-config.js#L12) · [module-art.js 6](../src/shared/module-art.js#L6) |
| `ph-music-notes` | Ouvrir le Lecteur, identifier la page et le profil Musique, proposer un raccourci audio et représenter certaines sources musicales. | [fournisseurs / music-search.js 24](../src/island/dynamic-island/helpers/music-search.js#L24) [25](../src/island/dynamic-island/helpers/music-search.js#L25) [28](../src/island/dynamic-island/helpers/music-search.js#L28) · [history.js 33](../src/library/history.js#L33) · [settings / App.jsx 30](../src/settings/App.jsx#L30) · [presets.js 12](../src/settings/state/presets.js#L12) [170](../src/settings/state/presets.js#L170) · [menu-config.js 7](../src/shared/menu-config.js#L7) [20](../src/shared/menu-config.js#L20) · [module-art.js 5](../src/shared/module-art.js#L5) [23](../src/shared/module-art.js#L23) |
| `ph-note-pencil` | Symbole de repli du préréglage Bloc-notes dans les réglages du lanceur. | [presets.js 9](../src/settings/state/presets.js#L9) |
| `ph-notebook` | Lancer le Bloc-notes Windows via le résolveur partagé. | [module-art.js 9](../src/shared/module-art.js#L9) |
| `ph-paint-brush` | Lancer Paint via le résolveur. Identifie également la page Apparence dans les Réglages. | [settings / App.jsx 29](../src/settings/App.jsx#L29) · [module-art.js 9](../src/shared/module-art.js#L9) |
| `ph-palette` | Symbole de repli du préréglage Paint dans les réglages du lanceur. | [presets.js 10](../src/settings/state/presets.js#L10) |
| `ph-power` | Quitter Nolys depuis le clic droit, Contrôle ou À propos. Dans le satellite Micro, confirme l’action de coupure du retour. | [control-center.js 540](../src/island/dynamic-island/views/control-center.js#L540) · [island / index.html 33](../src/island/index.html#L33) · [About.jsx 109](../src/settings/pages/About.jsx#L109) · [menu-config.js 17](../src/shared/menu-config.js#L17) · [module-art.js 11](../src/shared/module-art.js#L11) |
| `ph-scissors` | Lancer la capture d’écran Windows, via `ms-screenclip:`. | [module-art.js 9](../src/shared/module-art.js#L9) |
| `ph-sliders` | Symbole de repli de l’entrée Centre de contrôle dans le catalogue des menus. | [menu-config.js 6](../src/shared/menu-config.js#L6) |
| `ph-sliders-horizontal` | Ouvrir les options du minuteur. Sert aussi à représenter le Mélangeur dans les choix de widget et comme repli du catalogue. | [timer.js 100](../src/island/dynamic-island/views/timer.js#L100) · [presets.js 17](../src/settings/state/presets.js#L17) [163](../src/settings/state/presets.js#L163) · [menu-config.js 11](../src/shared/menu-config.js#L11) |
| `ph-squares-four` | Ouvrir ou revenir au Menu des modules. Sert dans le clic droit, plusieurs panneaux, les Réglages et le préréglage Widgets. | [settings / App.jsx 200](../src/settings/App.jsx#L200) · [presets.js 15](../src/settings/state/presets.js#L15) · [menu-config.js 15](../src/shared/menu-config.js#L15) · [module-art.js 7](../src/shared/module-art.js#L7) |
| `ph-terminal` | Symbole de repli du préréglage Terminal dans les réglages du lanceur. | [presets.js 8](../src/settings/state/presets.js#L8) |
| `ph-terminal-window` | Lancer l’invite de commandes Windows via le résolveur partagé. | [module-art.js 8](../src/shared/module-art.js#L8) |
| `ph-timer` | Ouvrir ou indiquer un minuteur, signaler sa fin et choisir la progression comme affichage compact. | [compact-activity.js 6](../src/island/dynamic-island/helpers/compact-activity.js#L6) · [timer.js 269](../src/island/dynamic-island/views/timer.js#L269) · [presets.js 143](../src/settings/state/presets.js#L143) · [menu-config.js 9](../src/shared/menu-config.js#L9) · [module-art.js 6](../src/shared/module-art.js#L6) |
| `ph-toggle-left` | Ouvrir le Centre de contrôle, le retrouver depuis Micro et identifier sa page de Réglages. Sert aussi à configurer son widget. | [settings / App.jsx 32](../src/settings/App.jsx#L32) · [module-art.js 4](../src/shared/module-art.js#L4) |
| `ph-tray-arrow-down` | Ouvrir Fichiers et représenter le dépôt de fichiers. Sert aussi de choix manuel pour « Dossier » dans Menus. | [files / controller.js 20](../src/files/controller.js#L20) · [files.js 15](../src/island/dynamic-island/views/files.js#L15) · [module-art.js 4](../src/shared/module-art.js#L4) |
| `ph-video-camera` | Symbole de repli de Replay dans le catalogue et métadonnée de l’activité compacte Replay, qui dessine actuellement une pellicule. | [compact-activity.js 17](../src/island/dynamic-island/helpers/compact-activity.js#L17) · [menu-config.js 5](../src/shared/menu-config.js#L5) |
| `ph-vinyl-record` | Source Bibliothèque Nolys et repli de l’entrée Bibliothèque. Sert au tri par album, à l’état vide et aux options liées à la pochette. | [fournisseurs / music-search.js 5](../src/island/dynamic-island/helpers/music-search.js#L5) · [library / controller.js 438](../src/library/controller.js#L438) · [history.js 105](../src/library/history.js#L105) · [library / view.js 93](../src/library/view.js#L93) · [presets.js 122](../src/settings/state/presets.js#L122) [140](../src/settings/state/presets.js#L140) · [menu-config.js 13](../src/shared/menu-config.js#L13) |

### Navigation, choix et actions d’interface

| Glyphe | Rôle et surfaces | Références |
| --- | --- | --- |
| `ph-align-center-horizontal` | Centrer l’Island en haut de l’écran dans la barre de placement. | [island / index.html 51](../src/island/index.html#L51) |
| `ph-arrow-clockwise` | Relancer les traitements de fichiers en échec ou confirmer la reconstruction de leur historique. | [files / controller.js 56](../src/files/controller.js#L56) [155](../src/files/controller.js#L155) |
| `ph-arrow-counter-clockwise` | Réinitialiser le minuteur ou les raccourcis. Sert à activer le tampon Replay, à reprendre un morceau au début et à la réinitialisation de la page courante dans Réglages. | [timer.js 93](../src/island/dynamic-island/views/timer.js#L93) · [history.js 106](../src/library/history.js#L106) · [replay / controller.js 135](../src/replay/controller.js#L135) [201](../src/replay/controller.js#L201) [236](../src/replay/controller.js#L236) · [settings / App.jsx 194](../src/settings/App.jsx#L194) · [Shortcuts.jsx 76](../src/settings/pages/Shortcuts.jsx#L76) |
| `ph-arrow-down` | Descendre une entrée dans Menus ou un titre dans la playlist. En réseau, représente le débit descendant. | [system.js 167](../src/island/dynamic-island/views/system.js#L167) [198](../src/island/dynamic-island/views/system.js#L198) · [library / controller.js 203](../src/library/controller.js#L203) · [Menus.jsx 96](../src/settings/pages/Menus.jsx#L96) |
| `ph-arrow-left` | Revenir au panneau précédent depuis Recherche musicale. | [music-search.js 19](../src/island/dynamic-island/views/music-search.js#L19) |
| `ph-arrow-square-out` | Ouvrir le fournisseur musical, lancer un clip dans un lecteur externe ou représenter un lien et un raccourci Windows dans Menus. | [music-search.js 31](../src/island/dynamic-island/views/music-search.js#L31) · [history.js 108](../src/library/history.js#L108) · [replay / controller.js 268](../src/replay/controller.js#L268) · [Menus.jsx 38](../src/settings/pages/Menus.jsx#L38) · [menu-config.js 20](../src/shared/menu-config.js#L20) · [module-art.js 12](../src/shared/module-art.js#L12) [21](../src/shared/module-art.js#L21) |
| `ph-arrow-up` | Monter une entrée dans Menus ou un titre dans la playlist. En réseau, représente le débit montant. | [system.js 170](../src/island/dynamic-island/views/system.js#L170) [199](../src/island/dynamic-island/views/system.js#L199) · [library / controller.js 203](../src/library/controller.js#L203) · [Menus.jsx 95](../src/settings/pages/Menus.jsx#L95) |
| `ph-arrow-up-right` | Ouvrir Tous les flux depuis le widget Mélangeur du Centre de contrôle. | [control-center.js 256](../src/island/dynamic-island/views/control-center.js#L256) |
| `ph-arrows-clockwise` | Actualiser les sources, le stockage ou l’index des clips Replay, réessayer la météo et rechercher des mises à jour. | [control-center.js 257](../src/island/dynamic-island/views/control-center.js#L257) · [replay / controller.js 126](../src/replay/controller.js#L126) [184](../src/replay/controller.js#L184) [196](../src/replay/controller.js#L196) · [About.jsx 12](../src/settings/pages/About.jsx#L12) [30](../src/settings/pages/About.jsx#L30) |
| `ph-arrows-in-cardinal` | Recentrer l’Island depuis Réglages → Position. | [Position.jsx 33](../src/settings/pages/Position.jsx#L33) |
| `ph-arrows-in-simple` | Replier l’aperçu en mode placement. | [preferences.js 402](../src/island/dynamic-island/features/preferences.js#L402) |
| `ph-arrows-out-cardinal` | Passer en mode déplacement et redimensionnement ou identifier Position dans les Réglages. | [settings / App.jsx 35](../src/settings/App.jsx#L35) · [menu-config.js 16](../src/shared/menu-config.js#L16) · [module-art.js 11](../src/shared/module-art.js#L11) |
| `ph-arrows-out-simple` | Afficher en mode placement un aperçu de l’Island ouverte. | [preferences.js 402](../src/island/dynamic-island/features/preferences.js#L402) · [island / index.html 52](../src/island/index.html#L52) |
| `ph-caret-down` | Déplier une liste, un réglage du minuteur ou les sorties audio. Sert aussi aux sélecteurs Replay. | [files / controller.js 24](../src/files/controller.js#L24) · [mixer.js 481](../src/island/dynamic-island/features/mixer.js#L481) · [timer.js 100](../src/island/dynamic-island/views/timer.js#L100) · [selects.js 123](../src/replay/selects.js#L123) |
| `ph-caret-left` | Revenir au niveau supérieur dans Fichiers, Replay, la Bibliothèque et l’Historique. Sert aussi à la page précédente. | [files / controller.js 61](../src/files/controller.js#L61) [77](../src/files/controller.js#L77) · [history.js 17](../src/library/history.js#L17) · [library / view.js 16](../src/library/view.js#L16) · [replay / controller.js 25](../src/replay/controller.js#L25) [201](../src/replay/controller.js#L201) |
| `ph-caret-right` | Ouvrir les réglages détaillés du Retour micro depuis Contrôle. Sert à la page suivante dans Fichiers et Replay. | [files / controller.js 61](../src/files/controller.js#L61) · [control-center.js 233](../src/island/dynamic-island/views/control-center.js#L233) · [replay / controller.js 201](../src/replay/controller.js#L201) |
| `ph-caret-up-down` | Signaler un choix déroulant dans Réglages et dans les sélecteurs d’entrée/sortie du Micro. | [mic-monitor.js 112](../src/island/dynamic-island/views/mic-monitor.js#L112) [115](../src/island/dynamic-island/views/mic-monitor.js#L115) · [controls.jsx 342](../src/settings/components/controls.jsx#L342) |
| `ph-check` | Valider, enregistrer ou marquer une option choisie. Sert également de retour de réussite, dont la sauvegarde Replay. | [files / controller.js 72](../src/files/controller.js#L72) · [events.js 359](../src/island/dynamic-island/features/events.js#L359) · [volume.js 61](../src/island/dynamic-island/features/volume.js#L61) · [mic-monitor.js 259](../src/island/dynamic-island/views/mic-monitor.js#L259) [263](../src/island/dynamic-island/views/mic-monitor.js#L263) [269](../src/island/dynamic-island/views/mic-monitor.js#L269) · [island / index.html 53](../src/island/index.html#L53) · [library / view.js 104](../src/library/view.js#L104) [124](../src/library/view.js#L124) · [replay / controller.js 32](../src/replay/controller.js#L32) [199](../src/replay/controller.js#L199) [354](../src/replay/controller.js#L354) · [controls.jsx 356](../src/settings/components/controls.jsx#L356) · [Menus.jsx 131](../src/settings/pages/Menus.jsx#L131) · [feedback.js 12](../src/shared/feedback.js#L12) [17](../src/shared/feedback.js#L17) |
| `ph-check-circle` | Démarrer la sélection multiple de morceaux, marquer un traitement Fichiers réussi ou indiquer que Nolys est à jour. | [files / controller.js 56](../src/files/controller.js#L56) · [library / view.js 83](../src/library/view.js#L83) · [About.jsx 13](../src/settings/pages/About.jsx#L13) |
| `ph-check-square` | Sélectionner tous les morceaux visibles dans la page. | [library / view.js 118](../src/library/view.js#L118) |
| `ph-checks` | Sélectionner les clips de la page actuelle dans Replay. | [replay / controller.js 196](../src/replay/controller.js#L196) |
| `ph-circle-notch` | Indiquer une opération en cours, notamment import musical, traitement Fichiers et sauvegarde Replay. | [files / controller.js 56](../src/files/controller.js#L56) · [library / controller.js 309](../src/library/controller.js#L309) · [library / view.js 29](../src/library/view.js#L29) · [replay / controller.js 236](../src/replay/controller.js#L236) |
| `ph-dots-three` | Ouvrir les options d’un morceau de la Bibliothèque ou d’une entrée de l’Historique. | [history.js 46](../src/library/history.js#L46) · [library / view.js 111](../src/library/view.js#L111) |
| `ph-export` | Exporter les réglages ou produire le rapport de diagnostic. | [About.jsx 69](../src/settings/pages/About.jsx#L69) · [Maintenance.jsx 33](../src/settings/pages/Maintenance.jsx#L33) |
| `ph-eye` | Ouvrir l’aperçu d’un fichier image pris en charge. | [files / controller.js 17](../src/files/controller.js#L17) |
| `ph-first-aid` | Proposer la reconstruction d’un historique Fichiers illisible. | [files / controller.js 155](../src/files/controller.js#L155) |
| `ph-hand-grabbing` | Déplacer l’Island depuis Réglages → Position ou glisser un fichier exporté vers Windows. | [files / controller.js 59](../src/files/controller.js#L59) · [Position.jsx 30](../src/settings/pages/Position.jsx#L30) |
| `ph-info` | Identifier la rubrique À propos. | [settings / App.jsx 36](../src/settings/App.jsx#L36) |
| `ph-keyboard` | Identifier les raccourcis clavier et signaler un raccourci indisponible. | [DynamicIsland.js 121](../src/island/dynamic-island/DynamicIsland.js#L121) · [settings / App.jsx 33](../src/settings/App.jsx#L33) |
| `ph-list` | Revenir à la liste de tous les titres depuis une playlist vide. | [library / view.js 96](../src/library/view.js#L96) |
| `ph-list-bullets` | Identifier la rubrique Menus dans les Réglages. | [settings / App.jsx 28](../src/settings/App.jsx#L28) |
| `ph-lock-simple` | Signaler une entrée de menu obligatoire, comme Réglages. | [Menus.jsx 97](../src/settings/pages/Menus.jsx#L97) |
| `ph-magnifying-glass` | Chercher dans la Bibliothèque ou l’Historique, ouvrir la Recherche musicale, illustrer l’absence de résultats ou retrouver un clip. | [music-history.js 116](../src/island/dynamic-island/features/music-history.js#L116) · [fournisseurs / music-search.js 31](../src/island/dynamic-island/helpers/music-search.js#L31) · [history.js 20](../src/library/history.js#L20) [36](../src/library/history.js#L36) [85](../src/library/history.js#L85) [107](../src/library/history.js#L107) · [library / view.js 19](../src/library/view.js#L19) [89](../src/library/view.js#L89) · [replay / controller.js 200](../src/replay/controller.js#L200) · [presets.js 14](../src/settings/state/presets.js#L14) · [module-art.js 10](../src/shared/module-art.js#L10) |
| `ph-minus` | Réduire l’échelle de l’Island, vider une sélection de fichiers ou retirer un traitement terminé de l’activité. | [files / controller.js 24](../src/files/controller.js#L24) [56](../src/files/controller.js#L56) · [island / index.html 47](../src/island/index.html#L47) · [Position.jsx 21](../src/settings/pages/Position.jsx#L21) |
| `ph-minus-circle` | Retirer un titre de la Bibliothèque ou d’une playlist, y compris en sélection multiple. | [library / controller.js 206](../src/library/controller.js#L206) · [library / view.js 120](../src/library/view.js#L120) |
| `ph-minus-square` | Désélectionner tous les morceaux visibles dans la page. | [library / view.js 118](../src/library/view.js#L118) |
| `ph-monitor` | Identifier un écran dans Position ou une sortie audio HDMI/écran dans le Mélangeur. | [mixer-icons.js 33](../src/island/dynamic-island/helpers/mixer-icons.js#L33) · [Position.jsx 6](../src/settings/pages/Position.jsx#L6) |
| `ph-pencil-simple` | Personnaliser le clic droit. Modifier un raccourci, une playlist ou le nom d’un clip. | [events.js 405](../src/island/dynamic-island/features/events.js#L405) · [library / view.js 81](../src/library/view.js#L81) · [replay / controller.js 199](../src/replay/controller.js#L199) · [Menus.jsx 94](../src/settings/pages/Menus.jsx#L94) · [module-art.js 11](../src/shared/module-art.js#L11) |
| `ph-plus` | Ajouter un minuteur, un fichier, un profil ou un raccourci. Importer de la musique, créer une playlist ou augmenter l’échelle. | [files / controller.js 20](../src/files/controller.js#L20) [77](../src/files/controller.js#L77) · [timer.js 86](../src/island/dynamic-island/views/timer.js#L86) · [island / index.html 49](../src/island/index.html#L49) · [library / controller.js 309](../src/library/controller.js#L309) · [library / view.js 23](../src/library/view.js#L23) [72](../src/library/view.js#L72) · [General.jsx 77](../src/settings/pages/General.jsx#L77) · [Menus.jsx 131](../src/settings/pages/Menus.jsx#L131) · [Position.jsx 23](../src/settings/pages/Position.jsx#L23) |
| `ph-push-pin` | Accompagner l’astuce qui explique où trouver et épingler l’icône Nolys dans la zone de notification. | [island / main.js 121](../src/island/main.js#L121) |
| `ph-trash` | Retirer un minuteur arrêté, supprimer une playlist, vider l’Historique, retirer un raccourci ou mettre des clips à la Corbeille Windows. | [timer.js 104](../src/island/dynamic-island/views/timer.js#L104) · [history.js 24](../src/library/history.js#L24) · [library / view.js 81](../src/library/view.js#L81) · [replay / controller.js 196](../src/replay/controller.js#L196) [200](../src/replay/controller.js#L200) · [Menus.jsx 101](../src/settings/pages/Menus.jsx#L101) |
| `ph-warning` | Signaler une action système ou audio indisponible, une sortie Micro problématique ou un échec d’enregistrement des réglages. | [mic-monitor.js 120](../src/island/dynamic-island/features/mic-monitor.js#L120) · [mixer.js 78](../src/island/dynamic-island/features/mixer.js#L78) [144](../src/island/dynamic-island/features/mixer.js#L144) [277](../src/island/dynamic-island/features/mixer.js#L277) [281](../src/island/dynamic-island/features/mixer.js#L281) [394](../src/island/dynamic-island/features/mixer.js#L394) [398](../src/island/dynamic-island/features/mixer.js#L398) · [volume.js 35](../src/island/dynamic-island/features/volume.js#L35) [280](../src/island/dynamic-island/features/volume.js#L280) · [control-center.js 313](../src/island/dynamic-island/views/control-center.js#L313) [381](../src/island/dynamic-island/views/control-center.js#L381) [428](../src/island/dynamic-island/views/control-center.js#L428) · [mic-monitor.js 115](../src/island/dynamic-island/views/mic-monitor.js#L115) · [settings / App.jsx 183](../src/settings/App.jsx#L183) |
| `ph-warning-circle` | Signaler un échec de traitement, un raccourci inutilisable, un problème de Bibliothèque, de mise à jour ou de fermeture. | [lib.rs 262](../src-tauri/src/lib.rs#L262) · [files / controller.js 56](../src/files/controller.js#L56) · [music-history.js 140](../src/island/dynamic-island/features/music-history.js#L140) [213](../src/island/dynamic-island/features/music-history.js#L213) · [menu.js 29](../src/island/dynamic-island/views/menu.js#L29) · [island / main.js 91](../src/island/main.js#L91) · [About.jsx 18](../src/settings/pages/About.jsx#L18) · [feedback.js 12](../src/shared/feedback.js#L12) |
| `ph-x` | Fermer un panneau, un message ou un sélecteur. Effacer une recherche, annuler une action ou retirer l’élément concerné selon le contexte. | [files / controller.js 22](../src/files/controller.js#L22) [56](../src/files/controller.js#L56) [77](../src/files/controller.js#L77) [155](../src/files/controller.js#L155) [156](../src/files/controller.js#L156) · [mixer.js 502](../src/island/dynamic-island/features/mixer.js#L502) [514](../src/island/dynamic-island/features/mixer.js#L514) · [mic-monitor.js 255](../src/island/dynamic-island/views/mic-monitor.js#L255) · [notification.js 23](../src/island/dynamic-island/views/notification.js#L23) · [history.js 22](../src/library/history.js#L22) [109](../src/library/history.js#L109) · [library / view.js 21](../src/library/view.js#L21) [116](../src/library/view.js#L116) · [replay / controller.js 25](../src/replay/controller.js#L25) [196](../src/replay/controller.js#L196) [199](../src/replay/controller.js#L199) [221](../src/replay/controller.js#L221) · [settings / App.jsx 203](../src/settings/App.jsx#L203) · [General.jsx 51](../src/settings/pages/General.jsx#L51) |

### Fichiers, lecteur, bibliothèque et capture

| Glyphe | Rôle et surfaces | Références |
| --- | --- | --- |
| `ph-arrows-in` | Compresser une image en JPG dans Fichiers. | [files / controller.js 45](../src/files/controller.js#L45) |
| `ph-arrows-left-right` | Convertir une image au format sélectionné dans Fichiers. | [files / controller.js 45](../src/files/controller.js#L45) |
| `ph-copy` | Copier des fichiers ou un résultat et confirmer l’action dans le panneau. | [files / controller.js 41](../src/files/controller.js#L41) [59](../src/files/controller.js#L59) [205](../src/files/controller.js#L205) · [files.js 15](../src/island/dynamic-island/views/files.js#L15) |
| `ph-corners-in` | Quitter le plein écran du lecteur de clips. | [clip-player.js 62](../src/replay/clip-player.js#L62) |
| `ph-corners-out` | Ouvrir le lecteur de clips en plein écran. | [clip-player.js 9](../src/replay/clip-player.js#L9) [62](../src/replay/clip-player.js#L62) |
| `ph-eject` | Arrêter la lecture locale et revenir au lecteur externe. | [library / view.js 49](../src/library/view.js#L49) |
| `ph-file` | Identifier un fichier générique dans la liste des entrées. | [files / controller.js 9](../src/files/controller.js#L9) [22](../src/files/controller.js#L22) |
| `ph-file-audio` | Choisir des fichiers audio à importer dans la Bibliothèque. | [library / controller.js 399](../src/library/controller.js#L399) · [library / view.js 95](../src/library/view.js#L95) |
| `ph-file-pdf` | Identifier un PDF dans la liste Fichiers. | [files / controller.js 9](../src/files/controller.js#L9) [22](../src/files/controller.js#L22) |
| `ph-floppy-disk` | Sauvegarder le contenu du tampon Replay en clip. | [replay / controller.js 236](../src/replay/controller.js#L236) |
| `ph-folder-open` | Afficher un fichier, ouvrir un dossier d’exports ou de clips, accéder aux fragments ou importer/retrouver des fichiers musicaux. | [files / controller.js 41](../src/files/controller.js#L41) [59](../src/files/controller.js#L59) [73](../src/files/controller.js#L73) [77](../src/files/controller.js#L77) [132](../src/files/controller.js#L132) [155](../src/files/controller.js#L155) · [library / controller.js 204](../src/library/controller.js#L204) [399](../src/library/controller.js#L399) · [library / view.js 95](../src/library/view.js#L95) · [replay / controller.js 25](../src/replay/controller.js#L25) [190](../src/replay/controller.js#L190) [200](../src/replay/controller.js#L200) |
| `ph-folder-plus` | Exporter une copie de fichiers vers un dossier. | [files / controller.js 41](../src/files/controller.js#L41) |
| `ph-hard-drives` | Ouvrir la gestion de l’espace des pochettes de la Bibliothèque. | [library / view.js 24](../src/library/view.js#L24) |
| `ph-heart` | Favoris de la Bibliothèque locale. Contour ou plein selon l’état. | [library / view.js 68](../src/library/view.js#L68) [91](../src/library/view.js#L91) [110](../src/library/view.js#L110) |
| `ph-image` | Type image dans Fichiers et son raccourci compact. Identifie aussi Fond d’écran et le réglage Pochette nette. | [files / controller.js 9](../src/files/controller.js#L9) [22](../src/files/controller.js#L22) · [files.js 15](../src/island/dynamic-island/views/files.js#L15) · [settings / App.jsx 31](../src/settings/App.jsx#L31) · [presets.js 149](../src/settings/state/presets.js#L149) |
| `ph-music-note` | Visuel de repli sans pochette, sans illustration de piste ou sans icône de session audio. | [files / controller.js 9](../src/files/controller.js#L9) [22](../src/files/controller.js#L22) · [events.js 209](../src/island/dynamic-island/features/events.js#L209) [365](../src/island/dynamic-island/features/events.js#L365) · [mixer.js 424](../src/island/dynamic-island/features/mixer.js#L424) [427](../src/island/dynamic-island/features/mixer.js#L427) [611](../src/island/dynamic-island/features/mixer.js#L611) · [music-search.js 38](../src/island/dynamic-island/views/music-search.js#L38) · [history.js 35](../src/library/history.js#L35) · [library / view.js 11](../src/library/view.js#L11) [37](../src/library/view.js#L37) · [IslandPreview.jsx 45](../src/settings/components/IslandPreview.jsx#L45) |
| `ph-pause` | Mettre la musique, un clip ou un minuteur en pause. Plein en lecture musicale et dans Chrono, gras dans le lecteur de clips. | [events.js 373](../src/island/dynamic-island/features/events.js#L373) · [playback.js 76](../src/island/dynamic-island/features/playback.js#L76) [197](../src/island/dynamic-island/features/playback.js#L197) · [control-center.js 246](../src/island/dynamic-island/views/control-center.js#L246) · [music.js 105](../src/island/dynamic-island/views/music.js#L105) · [timer.js 175](../src/island/dynamic-island/views/timer.js#L175) · [library / controller.js 157](../src/library/controller.js#L157) · [clip-player.js 34](../src/replay/clip-player.js#L34) |
| `ph-play` | Lire un morceau, lancer un clip ou démarrer un minuteur. Plein en lecture musicale et dans Chrono, gras dans le lecteur de clips. | [events.js 373](../src/island/dynamic-island/features/events.js#L373) · [playback.js 76](../src/island/dynamic-island/features/playback.js#L76) [197](../src/island/dynamic-island/features/playback.js#L197) · [control-center.js 246](../src/island/dynamic-island/views/control-center.js#L246) · [music.js 105](../src/island/dynamic-island/views/music.js#L105) · [timer.js 94](../src/island/dynamic-island/views/timer.js#L94) [175](../src/island/dynamic-island/views/timer.js#L175) · [library / controller.js 157](../src/library/controller.js#L157) · [history.js 36](../src/library/history.js#L36) [105](../src/library/history.js#L105) · [library / view.js 43](../src/library/view.js#L43) [84](../src/library/view.js#L84) [102](../src/library/view.js#L102) · [clip-player.js 5](../src/replay/clip-player.js#L5) [34](../src/replay/clip-player.js#L34) · [replay / controller.js 200](../src/replay/controller.js#L200) |
| `ph-playlist` | Identifier une playlist, ajouter des titres à une playlist ou représenter une playlist vide. | [library / controller.js 201](../src/library/controller.js#L201) · [library / view.js 71](../src/library/view.js#L71) [90](../src/library/view.js#L90) [119](../src/library/view.js#L119) |
| `ph-queue` | Afficher la file d’attente, y placer un morceau à lire ensuite ou représenter la file vide. | [library / controller.js 202](../src/library/controller.js#L202) · [library / view.js 69](../src/library/view.js#L69) [92](../src/library/view.js#L92) |
| `ph-record` | Démarrer un enregistrement continu dans Replay & REC. Également métadonnée de l’état compact REC, qui dessine actuellement une pellicule. | [compact-activity.js 12](../src/island/dynamic-island/helpers/compact-activity.js#L12) · [replay / controller.js 135](../src/replay/controller.js#L135) [240](../src/replay/controller.js#L240) |
| `ph-repeat` | Répéter la lecture ou confirmer la reprise d’un morceau au début. | [music-history.js 151](../src/island/dynamic-island/features/music-history.js#L151) · [library / controller.js 169](../src/library/controller.js#L169) · [library / view.js 45](../src/library/view.js#L45) |
| `ph-repeat-once` | Répéter le titre en cours, état du bouton de répétition. | [library / controller.js 169](../src/library/controller.js#L169) |
| `ph-resize` | Redimensionner une image dans Fichiers. | [files / controller.js 45](../src/files/controller.js#L45) |
| `ph-shuffle` | Activer ou désactiver la lecture aléatoire. | [library / view.js 41](../src/library/view.js#L41) |
| `ph-skip-back` | Passer au morceau précédent dans le lecteur, le clic droit, Contrôle et la Bibliothèque. | [events.js 372](../src/island/dynamic-island/features/events.js#L372) · [control-center.js 245](../src/island/dynamic-island/views/control-center.js#L245) · [music.js 103](../src/island/dynamic-island/views/music.js#L103) · [library / view.js 42](../src/library/view.js#L42) |
| `ph-skip-forward` | Passer au morceau suivant dans les mêmes commandes de transport. | [events.js 374](../src/island/dynamic-island/features/events.js#L374) · [control-center.js 247](../src/island/dynamic-island/views/control-center.js#L247) · [music.js 107](../src/island/dynamic-island/views/music.js#L107) · [library / view.js 44](../src/library/view.js#L44) |
| `ph-sort-ascending` | Ouvrir le choix du tri de la Bibliothèque. | [library / view.js 82](../src/library/view.js#L82) |
| `ph-star` | Ouvrir ou filtrer les favoris de l’Historique et marquer un titre favori. Sert aussi de choix manuel « Favori » dans Menus. | [music-history.js 217](../src/island/dynamic-island/features/music-history.js#L217) [235](../src/island/dynamic-island/features/music-history.js#L235) · [library / controller.js 471](../src/library/controller.js#L471) · [history.js 11](../src/library/history.js#L11) [45](../src/library/history.js#L45) [81](../src/library/history.js#L81) [86](../src/library/history.js#L86) [146](../src/library/history.js#L146) · [menu-config.js 20](../src/shared/menu-config.js#L20) · [module-art.js 12](../src/shared/module-art.js#L12) [22](../src/shared/module-art.js#L22) |
| `ph-stop` | Arrêter la capture Replay ou terminer l’enregistrement continu. | [replay / controller.js 135](../src/replay/controller.js#L135) [240](../src/replay/controller.js#L240) |
| `ph-text-aa` | Identifier le tri par titre dans la Bibliothèque ou l’affichage compact du titre d’un morceau. | [library / controller.js 438](../src/library/controller.js#L438) · [presets.js 141](../src/settings/state/presets.js#L141) |
| `ph-user` | Identifier le tri des morceaux par artiste. | [library / controller.js 438](../src/library/controller.js#L438) |
| `ph-video` | Identifier TikTok comme source dans Recherche musicale et l’Historique. | [fournisseurs / music-search.js 14](../src/island/dynamic-island/helpers/music-search.js#L14) |

### Audio, notifications, système et météo

| Glyphe | Rôle et surfaces | Références |
| --- | --- | --- |
| `ph-battery-charging` | Batterie Windows en cours de charge dans le widget Batterie et disque. | [control-center.js 146](../src/island/dynamic-island/views/control-center.js#L146) [508](../src/island/dynamic-island/views/control-center.js#L508) [627](../src/island/dynamic-island/views/control-center.js#L627) |
| `ph-battery-high` | Batterie hors charge et choix du widget Batterie et disque. | [control-center.js 146](../src/island/dynamic-island/views/control-center.js#L146) [508](../src/island/dynamic-island/views/control-center.js#L508) [627](../src/island/dynamic-island/views/control-center.js#L627) · [presets.js 161](../src/settings/state/presets.js#L161) |
| `ph-bell` | Icône par défaut d’une notification de l’Island. | [notifications.js 20](../src/island/dynamic-island/features/notifications.js#L20) · [notification.js 6](../src/island/dynamic-island/views/notification.js#L6) [9](../src/island/dynamic-island/views/notification.js#L9) |
| `ph-bluetooth` | Activer ou désactiver la radio Bluetooth de Windows depuis Contrôle. | [control-center.js 199](../src/island/dynamic-island/views/control-center.js#L199) |
| `ph-clock` | Heure dans le Centre de contrôle et tri musical par ajout récent. | [control-center.js 178](../src/island/dynamic-island/views/control-center.js#L178) [486](../src/island/dynamic-island/views/control-center.js#L486) · [library / controller.js 438](../src/library/controller.js#L438) |
| `ph-cloud` | Ciel entièrement couvert. Également repère générique SoundCloud dans Recherche et Historique. | [fournisseurs / music-search.js 26](../src/island/dynamic-island/helpers/music-search.js#L26) · [control-center.js 721](../src/island/dynamic-island/views/control-center.js#L721) |
| `ph-cloud-fog` | Brouillard dans les états météo du Centre de contrôle. | [control-center.js 722](../src/island/dynamic-island/views/control-center.js#L722) |
| `ph-cloud-lightning` | Orage dans les états météo du Centre de contrôle. | [control-center.js 728](../src/island/dynamic-island/views/control-center.js#L728) |
| `ph-cloud-moon` | Partiellement nuageux de nuit. | [control-center.js 720](../src/island/dynamic-island/views/control-center.js#L720) |
| `ph-cloud-rain` | Pluie, bruine ou averses selon le code météo. | [control-center.js 723](../src/island/dynamic-island/views/control-center.js#L723) [724](../src/island/dynamic-island/views/control-center.js#L724) [726](../src/island/dynamic-island/views/control-center.js#L726) |
| `ph-cloud-snow` | Neige ou averses de neige selon le code météo. | [control-center.js 725](../src/island/dynamic-island/views/control-center.js#L725) [727](../src/island/dynamic-island/views/control-center.js#L727) |
| `ph-cloud-sun` | Tuile météo, état initial et état partiellement nuageux de jour. | [control-center.js 124](../src/island/dynamic-island/views/control-center.js#L124) [132](../src/island/dynamic-island/views/control-center.js#L132) [720](../src/island/dynamic-island/views/control-center.js#L720) · [presets.js 162](../src/settings/state/presets.js#L162) |
| `ph-database` | Mesure mémoire dans le widget Performance du Centre de contrôle. | [control-center.js 109](../src/island/dynamic-island/views/control-center.js#L109) |
| `ph-gauge` | Identifier le panneau de diagnostic Système. | [system.js 85](../src/island/dynamic-island/views/system.js#L85) |
| `ph-hard-drive` | Espace disque dans le widget Batterie et disque. | [control-center.js 162](../src/island/dynamic-island/views/control-center.js#L162) |
| `ph-headphones` | Identifier une sortie casque, choisir le périphérique d’écoute ou signaler un changement de sortie dans Micro. | [mixer-icons.js 32](../src/island/dynamic-island/helpers/mixer-icons.js#L32) · [mic-monitor.js 16](../src/island/dynamic-island/views/mic-monitor.js#L16) [115](../src/island/dynamic-island/views/mic-monitor.js#L115) [267](../src/island/dynamic-island/views/mic-monitor.js#L267) · [MicMonitor.jsx 146](../src/settings/pages/MicMonitor.jsx#L146) |
| `ph-headset` | Représenter un casque-micro comme sortie dans Retour micro, selon son nom Windows. | [mic-monitor.js 16](../src/island/dynamic-island/views/mic-monitor.js#L16) |
| `ph-leaf` | Activer ou désactiver Économie Nolys. | [control-center.js 220](../src/island/dynamic-island/views/control-center.js#L220) |
| `ph-memory` | Identifier la jauge de RAM dans le panneau Système. | [system.js 41](../src/island/dynamic-island/views/system.js#L41) |
| `ph-microphone-stage` | Identifier une entrée de type micro-casque dans le sélecteur du Mélangeur. | [mixer-icons.js 40](../src/island/dynamic-island/helpers/mixer-icons.js#L40) |
| `ph-moon` | Couper ou autoriser les alertes Windows depuis Contrôle. | [control-center.js 206](../src/island/dynamic-island/views/control-center.js#L206) |
| `ph-moon-stars` | Nuit claire dans la météo. Identifie aussi le thème Nuit. | [control-center.js 719](../src/island/dynamic-island/views/control-center.js#L719) · [presets.js 130](../src/settings/state/presets.js#L130) |
| `ph-plugs` | Appareil déconnecté ou absent dans Retour micro, y compris dans les réglages Windows audio. | [mic-monitor.js 112](../src/island/dynamic-island/views/mic-monitor.js#L112) [115](../src/island/dynamic-island/views/mic-monitor.js#L115) [263](../src/island/dynamic-island/views/mic-monitor.js#L263) · [MicMonitor.jsx 21](../src/settings/pages/MicMonitor.jsx#L21) |
| `ph-speaker-hifi` | Représenter des haut-parleurs explicitement reconnus par le type de sortie dans Retour micro. | [mic-monitor.js 16](../src/island/dynamic-island/views/mic-monitor.js#L16) |
| `ph-speaker-high` | Volume moyen/élevé, sortie audio générique ou retour de sélection. Sert aussi dans le lecteur de clips et l’affichage compact. | [mixer.js 267](../src/island/dynamic-island/features/mixer.js#L267) · [volume.js 47](../src/island/dynamic-island/features/volume.js#L47) [246](../src/island/dynamic-island/features/volume.js#L246) [362](../src/island/dynamic-island/features/volume.js#L362) · [mixer-icons.js 34](../src/island/dynamic-island/helpers/mixer-icons.js#L34) [46](../src/island/dynamic-island/helpers/mixer-icons.js#L46) · [control-center.js 269](../src/island/dynamic-island/views/control-center.js#L269) · [idle.js 113](../src/island/dynamic-island/views/idle.js#L113) · [mic-monitor.js 16](../src/island/dynamic-island/views/mic-monitor.js#L16) · [library / view.js 48](../src/library/view.js#L48) · [clip-player.js 7](../src/replay/clip-player.js#L7) [43](../src/replay/clip-player.js#L43) · [presets.js 142](../src/settings/state/presets.js#L142) |
| `ph-speaker-low` | Volume bas ou sortie du Retour micro avec le son actif. | [volume.js 47](../src/island/dynamic-island/features/volume.js#L47) [246](../src/island/dynamic-island/features/volume.js#L246) [362](../src/island/dynamic-island/features/volume.js#L362) · [mixer-icons.js 46](../src/island/dynamic-island/helpers/mixer-icons.js#L46) · [idle.js 113](../src/island/dynamic-island/views/idle.js#L113) · [mic-monitor.js 88](../src/island/dynamic-island/views/mic-monitor.js#L88) |
| `ph-speaker-none` | Volume indisponible pour le lecteur actif, ou absence d’application détectée pour le volume. | [mixer.js 409](../src/island/dynamic-island/features/mixer.js#L409) · [volume.js 239](../src/island/dynamic-island/features/volume.js#L239) [345](../src/island/dynamic-island/features/volume.js#L345) |
| `ph-speaker-slash` | Volume ou écoute coupés dans la capsule, le Mélangeur, Retour micro et le lecteur de clips. | [volume.js 47](../src/island/dynamic-island/features/volume.js#L47) [246](../src/island/dynamic-island/features/volume.js#L246) [362](../src/island/dynamic-island/features/volume.js#L362) · [mixer-icons.js 45](../src/island/dynamic-island/helpers/mixer-icons.js#L45) · [idle.js 113](../src/island/dynamic-island/views/idle.js#L113) · [mic-monitor.js 88](../src/island/dynamic-island/views/mic-monitor.js#L88) · [clip-player.js 43](../src/replay/clip-player.js#L43) |
| `ph-sun` | Temps clair de jour. | [control-center.js 719](../src/island/dynamic-island/views/control-center.js#L719) |
| `ph-target` | Activer ou désactiver Focus Nolys. | [control-center.js 213](../src/island/dynamic-island/views/control-center.js#L213) |
| `ph-upload-simple` | Mesurer les données envoyées dans Pulse Réseau. | [system.js 210](../src/island/dynamic-island/views/system.js#L210) |
| `ph-wave-sine` | Filtre anti-graves de Retour micro et choix de visualiseur Onde. | [mic-monitor.js 106](../src/island/dynamic-island/views/mic-monitor.js#L106) · [presets.js 81](../src/settings/state/presets.js#L81) |
| `ph-waveform` | Repère du visualiseur compact, choix Gélules et source Tidal dans Recherche et Historique. | [fournisseurs / music-search.js 27](../src/island/dynamic-island/helpers/music-search.js#L27) · [idle.js 129](../src/island/dynamic-island/views/idle.js#L129) · [presets.js 79](../src/settings/state/presets.js#L79) |
| `ph-waveform-slash` | Indiquer le réglage du seuil anti-bruit de Retour micro. | [mic-monitor.js 103](../src/island/dynamic-island/views/mic-monitor.js#L103) |
| `ph-wifi-high` | Activer ou désactiver la radio Wi-Fi de Windows dans Contrôle. | [control-center.js 192](../src/island/dynamic-island/views/control-center.js#L192) |

### Réglages, thème, identité des services et mises à jour

| Glyphe | Rôle et surfaces | Références |
| --- | --- | --- |
| `ph-briefcase` | Choisir le profil rapide Travail. | [presets.js 192](../src/settings/state/presets.js#L192) |
| `ph-chart-line` | Choisir le widget Performance dans les Réglages du Centre de contrôle. | [presets.js 160](../src/settings/state/presets.js#L160) |
| `ph-circle` | Choisir le thème Minimal. | [presets.js 114](../src/settings/state/presets.js#L114) |
| `ph-circle-half` | Choisir la matière Métal. | [presets.js 55](../src/settings/state/presets.js#L55) |
| `ph-cloud-arrow-down` | Indiquer un téléchargement de mise à jour en cours. | [About.jsx 15](../src/settings/pages/About.jsx#L15) |
| `ph-dots-nine` | Choisir le visualiseur Points. | [presets.js 82](../src/settings/state/presets.js#L82) |
| `ph-download-simple` | Télécharger une mise à jour et l’annoncer via l’Island. Sert aux données reçues dans Pulse Réseau. | [updater.rs 133](../src-tauri/src/updater.rs#L133) · [system.js 205](../src/island/dynamic-island/views/system.js#L205) · [About.jsx 14](../src/settings/pages/About.jsx#L14) [29](../src/settings/pages/About.jsx#L29) [72](../src/settings/pages/About.jsx#L72) |
| `ph-drop` | Choisir la matière Verre. | [presets.js 54](../src/settings/state/presets.js#L54) |
| `ph-drop-half` | Choisir le traitement Flou ambiant de la pochette. | [presets.js 147](../src/settings/state/presets.js#L147) |
| `ph-instagram-logo` | Identifier Instagram dans Recherche musicale et Historique. | [fournisseurs / music-search.js 15](../src/island/dynamic-island/helpers/music-search.js#L15) |
| `ph-lightning` | Choisir le thème Néon. | [presets.js 105](../src/settings/state/presets.js#L105) |
| `ph-pill` | Identifier la rubrique Island des Réglages. | [settings / App.jsx 27](../src/settings/App.jsx#L27) |
| `ph-rocket-launch` | Identifier le widget Raccourcis ou l’installation d’une mise à jour prête. | [About.jsx 16](../src/settings/pages/About.jsx#L16) [17](../src/settings/pages/About.jsx#L17) [28](../src/settings/pages/About.jsx#L28) · [presets.js 159](../src/settings/state/presets.js#L159) |
| `ph-shield-check` | Identifier la version installée avant une vérification de mise à jour. | [About.jsx 10](../src/settings/pages/About.jsx#L10) |
| `ph-sparkle` | Choisir la matière Holo et représenter un raccourci personnalisé. Dans Micro, ouvrir le choix rapide de profil. | [mic-monitor.js 100](../src/island/dynamic-island/views/mic-monitor.js#L100) [259](../src/island/dynamic-island/views/mic-monitor.js#L259) · [presets.js 19](../src/settings/state/presets.js#L19) [56](../src/settings/state/presets.js#L56) |
| `ph-spotify-logo` | Identifier Spotify ou Spotify Web dans Recherche musicale et Historique. | [fournisseurs / music-search.js 19](../src/island/dynamic-island/helpers/music-search.js#L19) [20](../src/island/dynamic-island/helpers/music-search.js#L20) |
| `ph-sun-horizon` | Choisir le thème Cuivre. | [presets.js 97](../src/settings/state/presets.js#L97) |
| `ph-twitch-logo` | Identifier Twitch dans Recherche musicale et Historique. | [fournisseurs / music-search.js 16](../src/island/dynamic-island/helpers/music-search.js#L16) |
| `ph-user-circle` | Identifier le profil personnalisé et les profils sans autre pictogramme. | [General.jsx 39](../src/settings/pages/General.jsx#L39) · [useSettings.js 98](../src/settings/state/useSettings.js#L98) |
| `ph-windows-logo` | Identifier le périphérique audio par défaut de Windows. | [MicMonitor.jsx 19](../src/settings/pages/MicMonitor.jsx#L19) |
| `ph-youtube-logo` | Identifier YouTube Music dans Recherche musicale et Historique. | [fournisseurs / music-search.js 22](../src/island/dynamic-island/helpers/music-search.js#L22) [23](../src/island/dynamic-island/helpers/music-search.js#L23) |

## Variantes d’état et chemins de rendu

| Surface | Règle à reprendre dans le futur jeu |
| --- | --- |
| Lecteur, clic droit, Centre de contrôle et Bibliothèque | Lecture, pause, précédent et suivant en plein. Le changement de lecture reste dans cette graisse à la mise à jour. Le lecteur de clips emploie la graisse forte pour ses propres commandes. [Lecteur](../src/island/dynamic-island/views/music.js#L101) · [Mise à jour lecture](../src/island/dynamic-island/features/playback.js#L70) · [Clic droit](../src/island/dynamic-island/features/events.js#L365) · [Contrôle](../src/island/dynamic-island/views/control-center.js#L245) · [Bibliothèque](../src/library/view.js#L41) · [Clips](../src/replay/clip-player.js#L30) |
| Replay & REC | Le bouton de tampon passe d’une flèche circulaire à une disquette, puis à l’anneau de chargement pendant l’export. Le bouton REC passe de Rond à Stop. L’état compact dessine la pellicule à partir de `activity.mode` et ajoute le libellé REC ou un point de statut selon l’emplacement. [Commandes Replay](../src/replay/controller.js#L229) · [Activité compacte](../src/island/dynamic-island/views/idle.js#L49) · [Satellite Replay](../src/island/dynamic-island/views/replay.js#L23) |
| Audio | Volume haut, bas, muet ou indisponible. Casque, micro-casque, moniteur HDMI ou haut-parleur selon le périphérique. [Volumes](../src/island/dynamic-island/features/volume.js#L225) · [Sélecteurs du Mélangeur](../src/island/dynamic-island/helpers/mixer-icons.js#L29) · [Retour micro](../src/island/dynamic-island/views/mic-monitor.js#L100) |
| Météo et Batterie | Neuf silhouettes météo, dont les couples jour/nuit. La batterie commute entre charge et batterie haute. [Météo](../src/island/dynamic-island/views/control-center.js#L717) · [Batterie](../src/island/dynamic-island/views/control-center.js#L146) |
| Fichiers | Le type de fichier fournit le symbole. En activité, l’icône passe de chargement à succès ou alerte. Les boutons de traitement et de résultat utilisent la graisse forte. [Types et actions](../src/files/controller.js#L9) · [Activité](../src/files/controller.js#L54) |
| Bibliothèque et Historique | Cœur et étoile en contour gras ou plein selon l’état favori. `repeat` devient `repeat-once` pour la répétition du morceau. Les vues vides emploient des glyphes pleins. [Bibliothèque](../src/library/view.js#L88) · [Répétition](../src/library/controller.js#L163) · [Historique](../src/library/history.js#L35) |
| Notifications et retours | La cloche est l’icône par défaut. Les notifications peuvent recevoir une icône via le frontend ou le backend. Pour un retour d’action standard, une coche marque la réussite et un avertissement circulaire l’erreur. [Notification](../src/island/dynamic-island/views/notification.js#L5) · [Événement natif](../src/island/main.js#L303) · [Retours d’action](../src/shared/feedback.js#L12) |

## Monogrammes et sources musicales

Les 24 monogrammes sont des SVG embarqués, générés localement à partir des lettres et de la couleur du service. Dans le Mélangeur, une icône d’application fournie par Windows peut les remplacer. Dans les vues musicales, une vraie pochette peut prendre leur place, selon la source et les métadonnées. [Registre et règles d’affichage](../src/island/dynamic-island/helpers/media-art.js#L6) · [Correspondances Mélangeur](../src/island/dynamic-island/helpers/mixer-icons.js#L4) · [Priorité au visuel Windows](../src/island/dynamic-island/features/mixer.js#L415)

| Service ou application | Monogramme | Emplacements prévus |
| --- | --- | --- |
| Spotify | S | Lecteur et Mélangeur. |
| Netflix | N | Média et Mélangeur. |
| YouTube | YT | Média et Mélangeur. |
| Disney+ | D+ | Média. |
| Crunchyroll | C | Média. |
| TikTok | TT | Média et Mélangeur. |
| Instagram | IG | Média et Mélangeur. |
| Twitch | Tw | Média et Mélangeur. |
| Facebook | f | Média et Mélangeur. |
| X / Twitter | X | Média et Mélangeur. |
| Reddit | R | Média et Mélangeur. |
| Snapchat | Sc | Média et Mélangeur. |
| Pinterest | P | Média et Mélangeur. |
| LinkedIn | in | Média et Mélangeur. |
| Threads | Th | Média et Mélangeur. |
| Bluesky | B | Média et Mélangeur. |
| SoundCloud | SC | Média et Mélangeur. |
| Deezer | Dz | Média et Mélangeur. |
| Chrome | Ch | Mélangeur. |
| Microsoft Edge | E | Mélangeur. |
| Firefox | Fx | Mélangeur. |
| VLC | V | Lecteur et Mélangeur. |
| Discord | D | Mélangeur. |
| Steam | St | Mélangeur. |

Recherche et Historique ont aussi un jeu d’icônes de **fournisseur**, déjà compté dans les 168 glyphes. Les destinations ci-dessous décrivent les cibles construites par Nolys. Le terme saisi est encodé et ajouté à chaque cible. [Détection et liens](../src/island/dynamic-island/helpers/music-search.js#L4) · [Recherche](../src/island/dynamic-island/views/music-search.js#L19) · [Historique](../src/library/history.js#L31)

| Fournisseur | Glyphe | Destination |
| --- | --- | --- |
| Bibliothèque Nolys | `ph-vinyl-record` | Bibliothèque interne, en lecture ou en recherche. |
| Spotify installé | `ph-spotify-logo` | `spotify:search:` |
| Spotify Web | `ph-spotify-logo` | `open.spotify.com/search/…` |
| YouTube Music | `ph-youtube-logo` | `music.youtube.com/search?q=…` |
| Deezer | `ph-music-notes` | `www.deezer.com/search/…` |
| Apple Music / iTunes | `ph-music-notes` | `music.apple.com/search?term=…` |
| SoundCloud | `ph-cloud` | `soundcloud.com/search?q=…` |
| Tidal | `ph-waveform` | `listen.tidal.com/search?q=…` |
| Amazon Music | `ph-music-notes` | `music.amazon.com/search/…` |
| TikTok | `ph-video` | `www.tiktok.com/search?q=…` |
| Instagram | `ph-instagram-logo` | `www.instagram.com/explore/search/keyword/?q=…` |
| Twitch | `ph-twitch-logo` | `www.twitch.tv/search?term=…` |
| Web musique | `ph-globe` dans un navigateur ou `ph-magnifying-glass` en repli générique | Recherche Google avec le mot « music » ajouté. |

## Logo, icônes Windows et indicateurs

| Élément | Rôle et sources |
| --- | --- |
| Logo Nolys Orbite | Visuel de marque principal. [Source haute définition](../branding/icon-source.png) · [Visuel de l’interface](../src/public/assets/app-logo.png) |
| Logo dans l’Island | Favicon, en-tête des Réglages, À propos et visuel musical quand la pochette est absente dans la capsule, le Lecteur et Contrôle. [Favicon](../src/island/index.html#L8) · [Réglages](../src/settings/App.jsx#L138) · [À propos](../src/settings/pages/About.jsx#L58) · [Repli média](../src/island/dynamic-island/helpers/media-art.js#L4) |
| Logo natif Windows | ICO multirésolution pour l’application et l’installateur. La zone de notification reprend l’icône de fenêtre par défaut. [ICO](../src-tauri/icons/icon.ico) · [Configuration Tauri](../src-tauri/tauri.conf.json#L58) · [Tray](../src-tauri/src/tray.rs#L86) |
| Sorties PNG natives | Déclinaisons de la même identité. La configuration du paquet Windows désigne l’ICO. [32 px](../src-tauri/icons/32x32.png) · [64 px](../src-tauri/icons/64x64.png) · [128 px](../src-tauri/icons/128x128.png) · [256 px](../src-tauri/icons/128x128@2x.png) · [512 px](../src-tauri/icons/icon.png) |
| Bannières de l’installateur | Le logo figure dans les ressources graphiques de l’installateur NSIS. [En-tête](../src-tauri/installer/installerHeader.bmp) · [Bande latérale](../src-tauri/installer/installerSidebar.bmp) · [Export](../tools/update-brand-assets.ps1#L4) |
| Coche de la zone de notification | État du choix « Lancer au démarrage », dessiné par le menu natif. [Menu Windows](../src-tauri/src/tray.rs#L30) |
| Icônes de raccourcis personnels | Windows fournit l’icône d’un chemin local en mode automatique. FiveM est le seul exemple visible dans les captures. La même extraction concerne de futurs raccourcis personnels. [API frontend](../src/shared/shortcut-art.js#L3) · [API du Shell](../src-tauri/src/platform/icons.rs#L23) |
| Icônes des sessions audio | Le Mélangeur utilise d’abord le PNG extrait de l’exécutable de la session, puis un monogramme reconnu, puis la note de musique. [Exécutable et icône](../src-tauri/src/platform/audio.rs#L300) · [Rendu session](../src/island/dynamic-island/features/mixer.js#L415) |
| Anneau du satellite Chrono | Affiche l’avancée du minuteur autour de sa valeur. [SVG](../src/island/index.html#L35) |
| Couronne et barres du Micro | Couronne de l’état du micro dans le panneau, quatre barres de signal dans le satellite. [Panneau](../src/island/dynamic-island/views/mic-monitor.js#L54) · [Satellite](../src/island/index.html#L33) · [Styles](../src/island/styles/mic-monitor.css#L788) |
| Voyants Replay et REC | Point d’état neutre, vert en tampon et rouge en capture dans le panneau. Le satellite a aussi son propre point rouge REC. [Panneau](../src/replay/styles.css#L36) · [Satellite](../src/island/styles/replay.css#L5) |
| Mini-égaliseur d’une piste courante | Trois barres sur la pochette de la piste active dans la Bibliothèque et l’Historique. [Styles](../src/library/styles.css#L280) · [Historique](../src/library/history.js#L35) |
| Jauges Système | Anneaux de charge CPU et RAM autour des pictogrammes. [SVG](../src/island/dynamic-island/views/system.js#L61) |
| Onde de débit réseau | Indicateur SVG des débits de Pulse Réseau. [SVG](../src/island/dynamic-island/views/system.js#L194) |
| Visualiseurs audio | Formes animées en canvas dans la capsule et le lecteur, pilotées par l’audio et les réglages. [Capsule](../src/island/dynamic-island/views/idle.js#L97) · [Lecteur](../src/island/dynamic-island/views/music.js#L91) · [Moteur](../src/services/AudioVisualizerService.js) |
| Pochettes, aperçus et miniatures | Visuels dépendant des médias, des fichiers importés ou de la source capturée. [Pochettes](../src/library/view.js#L9) · [Aperçus Fichiers](../src/files/controller.js#L128) · [Aperçu de source Replay](../src/replay/source-preview.js) · [Miniatures de clips](../src/replay/thumbnails.js) |

## Les 27 PNG glass-outline

Sources et exports antérieurs, utiles comme références de silhouette. Les colonnes renvoient à chaque fichier. **Pulse Réseau**, **Explorateur** et **Paramètres Windows** ont leur propre correspondance vectorielle dans le résolveur actuel. [Correspondances actuelles](../src/shared/module-art.js#L3) · [Export des PNG](../tools/export-brand-icons.ps1#L163)

| Ressource | Rôle d’origine | Glyphe actuel | Source | Anciennes variantes |
| --- | --- | --- | --- | --- |
| [app.png](../src/public/assets/modules/glass-outline/app.png) | Raccourci Application | `ph-app-window` | [Contour](../branding/module-sources/glass-outline/app.png) | — |
| [calc.png](../src/public/assets/modules/glass-outline/calc.png) | Calculatrice Windows | `ph-calculator` | [Contour](../branding/module-sources/glass-outline/calc.png) | [Nacrée](../branding/module-sources/neutral/calc.png) |
| [code.png](../src/public/assets/modules/glass-outline/code.png) | Raccourci Code | `ph-code` | [Contour](../branding/module-sources/glass-outline/code.png) | — |
| [control.png](../src/public/assets/modules/glass-outline/control.png) | Centre de contrôle | `ph-toggle-left` | [Contour](../branding/module-sources/glass-outline/control.png) | [Nacrée](../branding/module-sources/neutral/control.png) · [Verre](../branding/archive/glass/control.png) |
| [customize-menu.png](../src/public/assets/modules/glass-outline/customize-menu.png) | Personnaliser ce menu | `ph-pencil-simple` | [Contour](../branding/module-sources/glass-outline/customize-menu.png) | [Nacrée](../branding/module-sources/neutral/customize-menu.png) |
| [exit.png](../src/public/assets/modules/glass-outline/exit.png) | Quitter Nolys | `ph-power` | [Contour](../branding/module-sources/glass-outline/exit.png) | [Nacrée](../branding/module-sources/neutral/exit.png) |
| [files.png](../src/public/assets/modules/glass-outline/files.png) | Fichiers et raccourci manuel Dossier | `ph-tray-arrow-down` | [Contour](../branding/module-sources/glass-outline/files.png) | [Couleur](../branding/module-sources/files.png) · [Nacrée](../branding/module-sources/neutral/files.png) · [Verre](../branding/archive/glass/files.png) |
| [game.png](../src/public/assets/modules/glass-outline/game.png) | Raccourci Jeu | `ph-game-controller` | [Contour](../branding/module-sources/glass-outline/game.png) | — |
| [globe.png](../src/public/assets/modules/glass-outline/globe.png) | Raccourci Site web | `ph-globe` | [Contour](../branding/module-sources/glass-outline/globe.png) | — |
| [layout.png](../src/public/assets/modules/glass-outline/layout.png) | Déplacer et redimensionner | `ph-arrows-out-cardinal` | [Contour](../branding/module-sources/glass-outline/layout.png) | [Nacrée](../branding/module-sources/neutral/layout.png) |
| [library.png](../src/public/assets/modules/glass-outline/library.png) | Bibliothèque musicale | `ph-books` | [Contour](../branding/module-sources/glass-outline/library.png) | [Nacrée](../branding/module-sources/neutral/library.png) · [Verre](../branding/archive/glass/library.png) |
| [link.png](../src/public/assets/modules/glass-outline/link.png) | Raccourci Lien | `ph-arrow-square-out` | [Contour](../branding/module-sources/glass-outline/link.png) | — |
| [menu.png](../src/public/assets/modules/glass-outline/menu.png) | Menu des modules | `ph-squares-four` | [Contour](../branding/module-sources/glass-outline/menu.png) | [Nacrée](../branding/module-sources/neutral/menu.png) · [Verre](../branding/archive/glass/menu.png) |
| [mic.png](../src/public/assets/modules/glass-outline/mic.png) | Retour micro | `ph-microphone` | [Contour](../branding/module-sources/glass-outline/mic.png) | [Couleur](../branding/module-sources/mic.png) · [Nacrée](../branding/module-sources/neutral/mic.png) · [Verre](../branding/archive/glass/mic.png) |
| [mixer.png](../src/public/assets/modules/glass-outline/mixer.png) | Mélangeur audio | `ph-faders` | [Contour](../branding/module-sources/glass-outline/mixer.png) | [Nacrée](../branding/module-sources/neutral/mixer.png) · [Verre](../branding/archive/glass/mixer.png) |
| [music-history.png](../src/public/assets/modules/glass-outline/music-history.png) | Historique musical | `ph-clock-counter-clockwise` | [Contour](../branding/module-sources/glass-outline/music-history.png) | [Nacrée](../branding/module-sources/neutral/music-history.png) · [Verre](../branding/archive/glass/music-history.png) |
| [music-search.png](../src/public/assets/modules/glass-outline/music-search.png) | Recherche musicale | `ph-magnifying-glass` | [Contour](../branding/module-sources/glass-outline/music-search.png) | [Nacrée](../branding/module-sources/neutral/music-search.png) · [Verre](../branding/archive/glass/music-search.png) |
| [music.png](../src/public/assets/modules/glass-outline/music.png) | Lecteur et raccourci Musique | `ph-music-notes` | [Contour](../branding/module-sources/glass-outline/music.png) | [Couleur](../branding/module-sources/music.png) · [Nacrée](../branding/module-sources/neutral/music.png) · [Verre](../branding/archive/glass/music.png) |
| [notepad.png](../src/public/assets/modules/glass-outline/notepad.png) | Bloc-notes Windows | `ph-notebook` | [Contour](../branding/module-sources/glass-outline/notepad.png) | [Nacrée](../branding/module-sources/neutral/notepad.png) |
| [paint.png](../src/public/assets/modules/glass-outline/paint.png) | Paint | `ph-paint-brush` | [Contour](../branding/module-sources/glass-outline/paint.png) | [Nacrée](../branding/module-sources/neutral/paint.png) |
| [replay.png](../src/public/assets/modules/glass-outline/replay.png) | Replay & REC | `ph-film-strip` | [Contour](../branding/module-sources/glass-outline/replay.png) | [Couleur](../branding/module-sources/replay.png) · [Nacrée](../branding/module-sources/neutral/replay.png) · [Verre](../branding/archive/glass/replay.png) |
| [settings.png](../src/public/assets/modules/glass-outline/settings.png) | Réglages Nolys | `ph-gear-six` | [Contour](../branding/module-sources/glass-outline/settings.png) | [Nacrée](../branding/module-sources/neutral/settings.png) · [Verre](../branding/archive/glass/settings.png) |
| [snipping.png](../src/public/assets/modules/glass-outline/snipping.png) | Outil Capture d’écran | `ph-scissors` | [Contour](../branding/module-sources/glass-outline/snipping.png) | [Nacrée](../branding/module-sources/neutral/snipping.png) |
| [star.png](../src/public/assets/modules/glass-outline/star.png) | Favoris de l’Historique et raccourci Favori | `ph-star` | [Contour](../branding/module-sources/glass-outline/star.png) | — |
| [taskmgr.png](../src/public/assets/modules/glass-outline/taskmgr.png) | Gestionnaire des tâches Windows | `ph-chart-bar` | [Contour](../branding/module-sources/glass-outline/taskmgr.png) | [Nacrée](../branding/module-sources/neutral/taskmgr.png) |
| [terminal.png](../src/public/assets/modules/glass-outline/terminal.png) | Invite de commandes Windows | `ph-terminal-window` | [Contour](../branding/module-sources/glass-outline/terminal.png) | [Nacrée](../branding/module-sources/neutral/terminal.png) |
| [timer.png](../src/public/assets/modules/glass-outline/timer.png) | Chronomètre et minuteur | `ph-timer` | [Contour](../branding/module-sources/glass-outline/timer.png) | [Couleur](../branding/module-sources/timer.png) · [Nacrée](../branding/module-sources/neutral/timer.png) · [Verre](../branding/archive/glass/timer.png) |

Les cinq sources couleur initiales, les 21 variantes nacrées neutres et les 12 variantes verre sont reliées à leur entrée quand elles existent. L’ancienne identité cuivre est conservée à part. [Ancien logo cuivre](../branding/archive/n-cuivre/icon-source.png) · [Provenance des premières générations](../branding/assets.json) · [Planche historique des anciens visuels](inventaire-icones-2026-11-26.html)

## Méthode de régénération recommandée

**Utiliser directement les SVG de Lucide et des mouvements de Lucide Animated.** Les formes sont embarquées et héritent de la couleur du texte sur le verre sombre ou clair. Les deux projets autorisent cet usage sans frais, y compris dans une distribution commerciale. Les notices Lucide, Feather et Lucide Animated accompagnent les ressources de Nolys. [Licence Lucide](https://lucide.dev/license) · [Licence Lucide Animated](https://github.com/pqoqubbw/icons/blob/main/LICENSE) · [Notices embarquées](../src/public/assets/icons/LICENSES.md)

| Décision proposée | Application dans Nolys |
| --- | --- |
| Grille de 24 × 24 | Trait Lucide de 2 unités et jonctions arrondies. Les petites commandes partagent les mêmes tracés. |
| Contour neutre en repos | Blanc doux sur la capsule sombre de référence, couleur de texte du thème ailleurs. L’effet de verre est porté par la surface du bouton. |
| Même dessin pour même fonction | Contrôle utilise l’interrupteur et Bibliothèque les livres dans leurs accès internes. Fichiers utilise une flèche dans le dossier, distincte du dossier Explorateur. Replay utilise la pellicule et Historique l’horloge avec flèche. |
| Variantes intentionnelles | Transport plein. Favori sélectionné plein. Forme barrée pour muet. Rouge fonctionnel et libellé REC pour la capture active. Des variantes compactes ciblées peuvent simplifier les formes qui se ferment à 16 px. |
| Identité lisible | Le jeu de commandes porte le thème Nolys. Le logo Orbite garde son rôle d’identité. Les visuels FiveM et d’autres applications restent fournis par leur source Windows. Les monogrammes de secours peuvent partager un même cadre et une même typographie. |

### Correspondance dans la grille

| Entrée de la capture | Visuel Lucide |
| --- | --- |
| Fichiers | `folder-down` |
| Replay | `film` |
| Contrôle | `toggle-left` |
| Lecteur | `eighth-note` |
| Historique | `history` |
| Chrono | `timer` |
| Réseau | `earth` |
| Mélangeur | `sliders-horizontal` |
| Micro | `mic` |
| Bibliothèque | `library-big` |
| Réglages | `settings` |
| Capture d’écran | `scissors` |
| FiveM | Icône du raccourci fournie par Windows. |
| Gestionnaire des tâches | `chart-no-axes-column-increasing` |

Une même feuille CSS résout les clés dans l’Island JavaScript, les Réglages React et leurs panneaux isolés. Les mouvements se déclenchent au survol ou au focus des commandes. Fichiers, Micro, Chrono, Historique et les liens externes animent une partie du tracé. Les modes Sobre et Économie et le réglage de mouvement réduit s’appliquent aux icônes. [Catalogue des formes](../src/public/assets/icons/lucide-shapes.css) · [Rendu et animations](../src/public/assets/icons/lucide.css) · [Panneaux internes](../src/library/panel.js#L17)

## Vérification de l’inventaire

Les noms du tableau ont été recoupés avec la feuille embarquée, les appels de rendu, les correspondances par commande et les branches d’état en JavaScript, JSX, HTML et Rust. Les 32 tests ciblés sur les menus, les ressources et les notifications passent. Les captures documentent la grille visible et le code documente les autres états. Les icônes de toutes les applications que Windows pourrait fournir dépendent de la machine et ne forment pas un catalogue fini.
