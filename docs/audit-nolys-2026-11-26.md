# Audit de Nolys — 26 novembre 2026

Périmètre : application de bureau Windows 2.6.8, telle qu’elle se trouve dans le dossier de travail au-dessus de `f803ab6`. Les changements locaux de l’interface, des pictogrammes et du moteur Rust font partie du périmètre. L’installateur 2.6.8 déjà présent a été vérifié séparément. Le rapport couvre l’interface, les parcours fonctionnels, l’accessibilité, le placement, les performances, les données, la confidentialité et la distribution.

## Verdict

Nolys a une identité cohérente du menu jusqu’aux modules. L’animation de la capsule, le placement Windows et l’accès rapide au son servent bien son usage quotidien. La priorité dans l’interface est de rendre la position de lecture accessible au clavier. Pour une diffusion plus large, traiter aussi l’absence de signature Authenticode sur l’installateur contrôlé. Aucun blocage général de l’application n’a été observé dans les parcours exécutés.

| Dimension de l’interface | Note | Éléments observés |
|---|---:|---|
| Accessibilité | 2/4 | Plusieurs parcours clavier couverts. La barre de lecture principale échappe au clavier. |
| Performance | 2/4 | Le mode économie et les vues masquées réduisent le travail. Le coût du lecteur actif mérite une mesure sur le binaire distribué. |
| Thèmes | 3/4 | Préférences et accents partagés. La lisibilité de la pochette claire, sombre et à motifs est testée dans le lecteur. Le contraste reste à mesurer sur plusieurs fonds et thèmes. |
| Adaptation aux écrans Windows | 3/4 | Placement et ouverture contrôlés sur deux écrans à la même échelle DPI. Les DPI mixtes réels et la reprise de veille restent ouverts. |
| Cohérence de l’implémentation | 3/4 | État de capsule et socles de panneaux partagés. Certaines icônes désignent plusieurs actions et la documentation de leurs exports a pris du retard. |
| **Total interface** | **13/20** | Appréciation de l’interface Windows auditée. |

## Constats et priorités

### P1 — La progression du lecteur principal échappe au clavier

Sur une piste simulée, Edge expose la barre comme un `DIV` sans rôle et avec `tabIndex = -1`. Le parcours souris utilise un glisser géré par le lecteur. Une personne au clavier peut démarrer ou mettre en pause un morceau, mais ne peut pas se déplacer à l’intérieur depuis ce lecteur. Utiliser une plage native nommée « Position de lecture », conserver le rendu actuel et synchroniser la valeur avec le morceau courant. Vérifier flèches, Début, Fin, focus visible, durée inconnue et résistance aux rafraîchissements pendant le geste. [Vue du lecteur](../src/island/dynamic-island/views/music.js#L109) · [Gestion du geste](../src/island/dynamic-island/features/events.js#L90)

### P1 pour une diffusion publique — Authenticode absent sur l’installateur local

`Get-AuthenticodeSignature` renvoie `NotSigned` sur `Nolys_2.6.8_x64-setup.exe`. Le contrôle local valide la signature de mise à jour Tauri, le commentaire signé et `latest.json`. Les téléchargements directs peuvent déclencher un avertissement SmartScreen selon la réputation du fichier et les règles du poste Windows. Si Nolys est distribué publiquement, ajouter la signature Authenticode à la chaîne de livraison et la vérifier sur l’installateur final. [Contrôle de livraison](../tools/verify-release.mjs#L23) · [Documentation SmartScreen](https://learn.microsoft.com/windows/apps/package-and-deploy/smartscreen-reputation)

### P2 — FFmpeg dépend du binaire disponible au moment du build

Le script accepte le chemin indiqué, la copie locale ou le premier `ffmpeg.exe` trouvé dans le `PATH`. Il vérifie les deux filtres Windows puis calcule l’empreinte du binaire retenu. Il ne compare pas cette empreinte à une valeur attendue avant la copie. Le build local vérifié du moteur 8.1.1 occupe environ 217 Mio et l’installateur 2.6.8 environ 100 Mio. Une autre distribution FFmpeg peut changer les codecs, les performances et la taille du paquet. Figer la distribution de release et l’empreinte attendue, puis conserver la vérification des filtres. [Préparation du moteur](../tools/prepare-replay-engine.ps1#L1) · [Sources embarquées](../src-tauri/resources/replay/SOURCES.txt)

### P2 — Le coût du lecteur actif reste à mesurer sur une release

Le build actuel produit 421,21 kB de JavaScript Island et 315,99 kB pour le chargement des Réglages, soit 120,10 et 96,96 kB gzip. La session de profilage documentée du 6 novembre mesurait 0,19 % de CPU machine et 206 Mio privés au repos, contre environ 2,05 % et 318 Mio avec le lecteur ouvert. Ces valeurs historiques concernent un binaire de diagnostic. Les tests actuels confirment des invariants de fluidité ciblés et l’arrêt de l’animation cachée. Pour décider d’une optimisation, mesurer sur la même machine un build release avec lecteur compact, lecteur ouvert, économie, Réglages, Replay actif et retour au repos. [Mesure du 6 novembre](diagnostics/performance-2026-11-06.md)

### P2 — Une partie des pictogrammes manque de distinction

Fichiers et Explorateur partagent exactement le dossier. Réglages Nolys et Paramètres Windows partagent l’engrenage. Quand les deux destinations entrent dans un même menu, le texte porte toute la différence. Contrôle et Mélangeur utilisent aussi des curseurs d’apparence proche. Dans la proposition, Fichiers devient un bac avec flèche entrante et Explorateur conserve le dossier. Paramètres Windows devient une fenêtre avec barre latérale. Contrôle prend des interrupteurs et Mélangeur des faders. Replay reçoit un triangle de lecture, ce qui le distingue de l’Historique. Le rouge est réservé à l’état d’enregistrement. [Correspondance actuelle des pictogrammes](../src/shared/module-art.js#L31) · [Conseils Apple sur les icônes d’interface](https://developer.apple.com/design/human-interface-guidelines/icons)

### P3 — La documentation des icônes décrit l’ancienne famille

Le README de marque pointe vers `modules/neutral` et décrit les reflets de l’ancienne version. Le résolveur charge `modules/glass-outline` et le CSS actif éclaire la surface de survol. Actualiser le guide d’export quand la prochaine famille est choisie. [README de marque](../branding/README.md#L24) · [CSS partagé](../src/shared/module-art.css#L25)

### P3 — La compilation signale le sélecteur du mode sobre dans la Bibliothèque

Lightning CSS émet deux avertissements pour `:host-context(body.motion-sober)` dans la feuille de style du Shadow DOM. Le build se termine et le parcours navigateur de préférence de mouvement réussit. Contrôler précisément le rendu de cette règle dans la Bibliothèque embarquée, puis exprimer le réglage sur l’hôte du panneau si nécessaire. Les alertes d’Impeccable sur les courbes à ressort relèvent du style. Je les ai examinées sans les compter comme des défauts. [Règles de la Bibliothèque](../src/library/styles.css#L496)

## Éléments solides

- Le placement natif et les coordonnées de la capsule restent cohérents sur les deux écrans testés. Les suites de navigation couvrent aussi les basculements entre module ouvert, veille visuelle, mode économie et activité compacte.
- Fichiers protège les originaux, publie sans écraser, borne le décodage image et conserve les conversions interrompues pour le redémarrage. Les scénarios passent sur la file, le réessai, les refus et l’historique. [Service Fichiers](../src-tauri/src/files/mod.rs)
- Replay borne le tampon par durée et octets, conserve ses clips quand une opération échoue et limite les autorisations de lecture à des fichiers identifiés. Les parcours simulés couvrent le lecteur vidéo embarqué, la télémétrie, les réglages et les commandes de capture. [Tampon Replay](../src-tauri/src/replay/ring.rs) · [Commandes Replay](../src-tauri/src/replay/commands.rs)
- Les capacités Tauri déclarées visent la fenêtre `island`, les événements et le démarrage du glisser. Le protocole de fichiers part d’un périmètre vide et les appels natifs étendent ce périmètre au besoin. Le client HTTP natif borne la taille et le délai de lecture, et traite le mode hors ligne. [Permissions](../src-tauri/capabilities/default.json) · [CSP et protocole](../src-tauri/tauri.conf.json#L17) · [Client HTTP](../src-tauri/src/platform/http.rs#L18)
- Les tests de menus couvrent la persistance et la reprise du focus, ceux des Réglages couvrent neuf sélecteurs au clavier et ceux des minuteurs couvrent plusieurs comptes indépendants et des échéances après blocage du rendu. La bibliothèque couvre la lecture réelle d’un média de test dans Edge, la recherche, les listes, la réparation et la reprise de focus.

## Vérifications de cette session

| Contrôle | Résultat |
|---|---|
| JavaScript, TypeScript et Vite | 106 tests JavaScript réussis, typage réussi, build réussi avec les deux avertissements documentés. |
| Rust | 95 tests standard réussis après relance hors du bac à sable, où la création d’une jonction est autorisée. 2 tests vidéo synthétiques réussis séparément sur les 7 tests ignorés par défaut. |
| Qualité Rust | `cargo fmt --check` et `cargo clippy --all-targets -- -D warnings` réussis. |
| Navigateur | 13 suites réussies dans Edge headless avec pont natif simulé et profil temporaire. Le premier lancement avait été bloqué par le bac à sable. |
| Placement Windows | Binaire debug reconstruit avec ressources embarquées et profil isolé. 36 vérifications de vues, 12 placements, 2 écrans à DPI 100 %. |
| Trace visuelle | Comparatif capturé dans le vrai frontend à 100 % de l’échelle de Nolys, en DPR 2. L’aperçu charge 23 dessins originaux en mémoire et en montre le rendu compact. |
| RustSec | 562 dépendances contrôlées avec une base locale datée du 25 novembre, aucun avis bloquant signalé, huit avertissements. `chrono` et `rustix` sont absents du graphe `x86_64-pc-windows-msvc` vérifié. L’index des crates n’a pas pu être ouvert dans cette exécution. |
| npm | Le registre est inaccessible depuis le bac à sable. Le contrôle automatique a refusé la relance, car `npm audit` envoie les noms et versions des dépendances au registre npm public. Un résultat à jour exige l’autorisation explicite de cet envoi. |
| Installateur local | 105 006 089 octets. Signature Tauri, manifeste, commentaire signé et présence des ressources locales vérifiés. Contrôle Authenticode séparé `NotSigned`. |

## Scénarios à fermer sur le prochain binaire distribué

Prochaine priorité de test Windows : installation et mise à jour 2.6.8 depuis une ancienne version, DPI mixtes réels, veille et reprise, changement de microphone et de sortie, enregistrement prolongé à deux pistes, fusion des activités avec le glisser depuis l’Explorateur et vérification Narrateur de Windows. Le dépôt documente déjà une capture courte à deux pistes, une mise à jour signée 2.6.3 vers 2.6.6 et un retrait d’écran à DPI identique. [Vérification de la 2.6.6](releases/2.6.6-verification.md) · [Matrice Replay](../tools/tests/replay-validation.md)
