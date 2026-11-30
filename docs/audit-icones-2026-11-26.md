# Audit des icônes de Nolys

**26 novembre 2026 · Arbre de travail Windows 2.6.8.** Le menu de la capture mélange trois traitements perceptibles : transport plein, modules en contour fin et actions utilitaires au trait épais. La nouvelle famille proposée dans le précédent comparatif était un aperçu. Le code actif continue de charger les PNG `glass-outline`.

![Les 27 pictogrammes aux trois tailles de comparaison](screenshots/audit-icones-2026-11-26.png)

## Les sept lignes de la capture

Toutes ont un emplacement CSS de 24 px et utilisent le même résolveur. La mesure ci-dessous est la somme des opacités après réduction du PNG à 24 × 24 avec Lanczos, exprimée en pixels entièrement opaques équivalents. Elle mesure la quantité de dessin, qui dépend aussi de la forme. L’examen visuel confirme la différence d’épaisseur entre les flèches et les contours. [Rendu du menu](../src/island/dynamic-island/features/events.js#L317) · [Dimensions et couleur de danger](../src/island/styles/context-menu.css#L265)

| Ligne | Image | Surface | Observation à 24 px |
|---|---|---:|---|
| Replay & REC | replay | 68 | Flèche circulaire très légère. Proche de l’historique musical. |
| Bibliothèque | library | 107 | Livres au contour fin, silhouette lisible. |
| Déplacer et redimensionner | layout | 136 | Quatre pointes massives. Ce bouton attire davantage l’œil que les modules. |
| Réglages | settings | 87 | Denture détaillée et fine. Le creux central garde sa forme. |
| Quitter Nolys | exit | 116 | Trait lourd. Le libellé hérite du rouge, le PNG garde ses pixels blancs. |
| Capture d’écran | snipping | 107 | Lames épaisses et brillantes ; même surface que les livres, impression visuelle différente. |
| Personnaliser ce menu | customize-menu | 134 | Cadre, lignes et curseur concentrés dans un petit carré. |

Les trois boutons au-dessus sont des glyphes Phosphor pleins. La coche du module actif est en Phosphor gras. Le fond et l’accent changent avec le thème. Ils ne peuvent pas uniformiser les reflets ni les contours déjà dessinés dans les PNG.

## Tour des surfaces

| Surface | Rendu utilisé | Constat |
|---|---|---|
| Grand menu | 27 PNG possibles, emplacement par défaut de 42 px | Notes, dossier, chrono et micro ont un trait fin. Lien, déplacement, sortie, ciseaux et bloc-notes ont un trait plus présent. Paint est particulièrement étroit. |
| Capsule compacte et satellites | PNG redimensionnés, compteurs, anneau SVG | L’art de l’activité descend à 16 px en mode jeu. Chrono, Contrôle et Micro perdent des détails avant les glyphes pleins. L’anneau indique une durée. |
| Lecteur et historique | Actions en PNG, transport Phosphor, pochettes et monogrammes des services | Le rendu initial de Lecture/Pause est plein. La mise à jour immédiate remplace la classe par la graisse régulière. Cela peut faire varier le triangle à chaque interaction. [Rendu initial](../src/island/dynamic-island/views/music.js#L104) · [Mise à jour](../src/island/dynamic-island/features/playback.js#L70) |
| Centre de contrôle, mélangeur, météo et système | PNG de 17 à 24 px, glyphes de mesure et de commande, icônes des processus Windows, jauges SVG | Un même panneau mélange icônes de navigation, applications et état. La sortie est teintée au survol dans Contrôle alors que son traitement dans le clic droit porte sur le texte. |
| Micro et minuteurs | PNG de navigation, commandes Phosphor, niveaux et anneaux | Le retour du Micro intitulé « Centre de contrôle » dessine le menu des modules. La barre latérale des Réglages emploie aussi quatre carrés pour Contrôle, alors que le menu des modules emploie des curseurs. [Micro](../src/island/dynamic-island/views/mic-monitor.js#L63) · [Réglages](../src/settings/App.jsx#L31) |
| Bibliothèque et Fichiers | Phosphor régulier, gras et plein dans les panneaux internes, PNG pour leurs entrées dans le menu | Loupe, ajout, fermeture et navigation ont un aspect plus gras que les symboles de lancement. Les pochettes et aperçus représentent les fichiers de l’utilisateur. |
| Replay & REC | PNG circulaire en entrée et en satellite, commandes internes en Phosphor gras | Le lecteur de clips emploie un autre poids que celui du lecteur de musique. Conserver un signal rouge identifiable pour REC actif. [Lecteur de clips](../src/replay/clip-player.js#L3) |
| Réglages et personnalisation | Navigation en Phosphor régulier, coches grasses, aperçu des modules en PNG | L’utilisateur retrouve l’image exacte dans l’éditeur de menus, mais une autre représentation dans la navigation de la même fenêtre. |
| Raccourcis personnels, lanceur et processus audio | Icône Windows, PNG prédéfini ou symbole choisi selon le point d’entrée | Le menu, le clic droit et l’éditeur savent afficher l’icône d’un chemin local en mode automatique. Le lanceur du centre de contrôle utilise encore sa propre correspondance commande → PNG ou classe Phosphor. L’image d’une application tierce est un repère de marque utile. [Lanceur](../src/island/dynamic-island/views/control-center.js#L90) · [Icônes automatiques](../src/shared/shortcut-art.js) |
| Notifications et retours d’action | Symbole Phosphor dépendant du message, coche ou avertissement | La sémantique de succès, d’erreur et d’activité justifie des variantes d’état. |
| Identité, zone de notification et installation | Logo PNG, ICO Windows multirésolution, image par défaut pour le tray et bannières installateur | Même fonction d’identification de Nolys. Ces ressources relèvent de la marque. [Zone de notification](../src-tauri/src/tray.rs#L76) |

## Priorités de correction

1. **Clic droit et grille.** Choisir une seule graisse pour les pictos interactifs et calibrer leur taille optique ensemble à 24 px. Commencer par Déplacer, Quitter, Personnaliser, Capture et Replay. Garder la variante pleine des trois commandes de transport.
2. **Même destination, même symbole.** Aligner Centre de contrôle dans le menu, les réglages et le retour du Micro. Distinguer Replay de l’Historique avec un signe de lecture. Réutiliser la même graisse du bouton Lecture/Pause lors des mises à jour.
3. **Petites tailles et thèmes.** Simplifier les détails à 16–20 px. Pour les pictos internes monochromes, employer un dessin qui peut hériter de la couleur du texte. Vérifier repos, focus, survol, actif et désactivé sur fonds clair et sombre.
4. **Raccourcis.** Réutiliser le choix automatique ou manuel jusque dans le lanceur du centre de contrôle pour une même cible.

## Couverture et limites

Les 27 PNG actifs ont été examinés côte à côte à 42, 24 et 16 px. Dans les fichiers JS, JSX et HTML de l’interface, 132 noms littéraux avec préfixe Phosphor correspondent à la feuille livrée. En ajoutant les appels directs au constructeur, l’inventaire contient 146 noms distincts. Il répertorie également les 12 lignes qui composent une classe à l’exécution. Les huit tests ciblés sur les ressources et correspondances passent. [Inventaire visuel avec fichiers d’origine](inventaire-icones-2026-11-26.html)

L’examen porte sur la capture fournie, les ressources et les chemins de rendu du code actuel. La planche montre les PNG sur un fond commun. Les thèmes personnels, chaque état natif et les icônes de toutes les applications tierces installables n’ont pas été capturés individuellement.
