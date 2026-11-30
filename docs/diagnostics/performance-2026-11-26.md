# Fluidité de Nolys sur Windows, 26 novembre 2026

## Ouverture depuis la capsule repliée

Nolys 2.6.8, interface Vite de production embarquée dans un binaire Tauri de diagnostic debug, profil WebView2 neuf et hors ligne. Les 39 ouvertures ont atteint la vue attendue, avec le document visible et la capsule initialement repliée. Trois passages dans une même session, dont le deuxième dans l’ordre inverse. Le « premier passage » désigne la première ouverture de chaque vue dans cette session. Un seul démarrage a été mesuré.

Le délai de contenu va de la commande d’ouverture au premier rappel d’animation où un élément propre au module est présent avec une largeur positive. Pour les panneaux en Shadow DOM, cet élément est un bouton. Les écarts entre rappels sont observés pendant 900 ms. Ils détectent un retard du rendu web sans mesurer directement les images présentées par le compositeur Windows. Les valeurs sont arrondies à la milliseconde.

| Vue | Contenu au premier passage (ms) | Contenu aux deux réouvertures (ms) | Plus grand intervalle au premier passage (ms) | Plus grand intervalle aux réouvertures (ms) |
|---|---:|---:|---:|---:|
| Menu | 153 | 133 / 131 | 83 | 6 |
| Fichiers | 145 | 133 / 131 | 17 | 8 |
| Replay | 153 | 144 / 142 | 94 | 19 |
| Contrôle | 156 | 138 / 140 | 42 | 11 |
| Lecteur | 141 | 134 / 134 | 14 | 8 |
| Historique musical | 135 | 133 / 132 | 189 | 11 |
| Chrono | 135 | 130 / 130 | 8 | 6 |
| Mélangeur | 141 | 132 / 135 | 14 | 6 |
| Micro | 143 | 132 / 133 | 39 | 6 |
| Bibliothèque | 147 | 143 / 146 | 239 | 22 |
| Réglages | 352 | 331 / 331 | 97 | 8 |
| Recherche musicale | 137 | 132 / 131 | 19 | 8 |
| Réseau | 137 | 139 / 132 | 19 | 6 |

Les Réglages attendent la fin des transitions de largeur et de hauteur avant de monter leur vue React. La navigation partagée attend déjà 60 ms pour le fondu puis laisse commencer l’animation de taille. Cela explique que les Réglages puissent afficher leur premier bouton tardivement même lorsque les rappels d’animation restent réguliers. Tester l’affichage anticipé de leur en-tête, puis mesurer séparément l’arrivée des commandes. [Montage des Réglages](../../src/island/dynamic-island/views/settings.js) · [Navigation](../../src/island/dynamic-island/features/navigation.js)

Les deux grands intervalles de la Bibliothèque et de l’Historique méritent une trace de premier affichage sur plusieurs démarrages du binaire distribué. Les deux vues partagent la présentation de bibliothèque. Le relevé de cadence ne permet pas à lui seul d’attribuer la pause au JavaScript, au calcul de style ou au GPU. [Mesures brutes](module-latency-2026-11-26.json) · [Sonde reproductible](../../tools/diagnostics/module-latency.mjs)

Repliée, la WebView a consacré 128 ms aux tâches de son thread principal sur les cinq premières secondes observées, puis 104 ms sur cinq secondes après les 39 ouvertures. Le sondage média reste actif. Dans le code, l’intervalle normal passe à 400 ms dès qu’un module est ouvert, y compris si sa vue ne présente aucune progression musicale. Une optimisation à vérifier serait de réserver cette fréquence aux vues qui affichent la progression, en conservant la réaction immédiate aux événements média. [Boucle média](../../src/island/dynamic-island/features/loops.js)

## Coût du lecteur en activité

Sur ce Ryzen 5 7600X à 12 processeurs logiques, la collecte additionne le CPU et la mémoire privée de Nolys et de ses processus enfants WebView2. Le test lit un WAV silencieux local. Les phases durent 18 secondes, sauf la seconde lecture compacte qui dure une minute. Les cinq premières secondes de chaque phase sont exclues des moyennes.

| État | CPU moyen de la machine | Mémoire privée moyenne |
|---|---:|---:|
| Capsule repliée au repos | 0,17 % | 213 Mio |
| Lecture compacte | 2,50 % | 282 Mio |
| Lecteur déplié | 1,53 % | 316 Mio |
| Réglages ouverts pendant la lecture | 0,24 % | 303 Mio |
| Contrôle ouvert pendant la lecture | 0,37 % | 348 Mio |
| Lecture compacte en mode Éco | 0,17 % | 304 Mio |
| Deuxième lecture compacte, 60 secondes | 1,54 % | 316 Mio |
| Retour au repos | 0,18 % | 311 Mio |

Le CPU revient près de son niveau initial. Après les ouvertures et la lecture, le profil conserve environ 98 Mio de plus en moyenne et un processus supplémentaire. Cette session courte ne suffit pas pour conclure à une fuite. Pour réduire le coût en lecture normale, comparer le visualiseur et le halo activés séparément sur le même morceau. [Relevé de ressources](module-resources-2026-11-26.json)

## Replay et portée des essais

Le lecteur natif a décodé un clip synthétique. Les six déplacements dans la vidéo, à trois échelles Windows, ont réussi avec un écart maximal de 1,7 % de sa durée. Les ouvertures du micro et du mélangeur ont été mesurées avec les réglages du profil de diagnostic. La latence audio de bout en bout, le coût d’une longue conversion de fichiers, la capture en jeu et la consommation de l’installateur distribué restent à mesurer. La dernière exécution groupée des tests de capture et de navigateur n’a pas fourni de statut final récupérable. Le précédent audit documente 13 suites Edge réussies avec un pont Windows simulé. [Essai vidéo natif](../../tools/diagnostics/replay-player-native.mjs) · [Contrôles fonctionnels précédents](../audit-nolys-2026-11-26.md)

## Bibliothèque de 3 000 titres

Cinq changements de page successifs ont affiché les 150 lignes attendues. Leur traitement JavaScript a pris de 6,4 à 7,7 ms. Le deuxième rappel d’animation suivant la commande est arrivé après 35 à 36 ms. Sur six modifications de recherche, le traitement a pris de 3,1 à 9,4 ms. Le filtre « Morceau 2999 » a ramené un seul résultat, en 6,6 ms jusqu’au deuxième rappel. Ce test utilise des métadonnées fictives sans pochettes. Les recherches larges reconstruisent jusqu’à 150 lignes pour chaque frappe. Réduire ce travail serait surtout pertinent si la trace de rendu confirme des saccades pendant une saisie rapide. [Résultats détaillés](library-latency-2026-11-26.json) · [Rendu de liste et recherche](../../src/library/controller.js)

## Vues laissées ouvertes

Une seconde session a mesuré deux secondes de travail du thread principal WebView par vue, après 950 ms de stabilisation, avec la bibliothèque de test chargée. Les 15 états attendus ont été observés. Le lecteur totalise 155 ms de tâches sur ces deux secondes, le menu contextuel 135 ms, les Réglages 106 ms, la Bibliothèque 105 ms et Fichiers 95 ms. Les autres vues se situent entre 30 et 81 ms. Un total cumulé peut correspondre à de nombreuses tâches courtes. Pour juger la saccade, utiliser les écarts entre rappels du tableau d’ouverture. [Détail des 15 vues](module-steady-2026-11-26.json)
