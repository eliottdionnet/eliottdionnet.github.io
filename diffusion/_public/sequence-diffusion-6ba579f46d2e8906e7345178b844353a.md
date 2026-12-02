---
title: La séquence de diffusion
short_title: 1. La séquence
description: Chapitre 1 du livre. Comment la séquence de Stejskal-Tanner rend le signal sensible au déplacement de l'eau. Écho de spin, deux gradients, phase proportionnelle au déplacement, vue aussi comme une course sur une piste, avec chaque calcul détaillé, les réglages de la console et leur prix en temps d'écho, et un exercice interactif.
numbering:
  heading_2: true
  figure:
    enumerator: "1.%s"
  equation:
    enumerator: "1.%s"
---

(sec-sq-intro)=
## Introduction

> Comment une IRM, qui ne voit que des voxels de quelques millimètres, peut-elle sentir des
> déplacements de quelques micromètres ?

Une image d'IRM ordinaire mesure combien il y a d'eau dans chaque voxel, et comment elle relaxe.
Elle ne dit rien de la façon dont cette eau bouge. Pourtant, à 37 °C, chaque molécule d'eau
s'agite sans arrêt et parcourt une dizaine de micromètres en quelques dizaines de millisecondes,
la taille d'une cellule. C'est deux cents fois moins que la largeur d'un voxel de 2 mm. L'IRM de
diffusion ne voit donc pas ces déplacements un par un. Elle les sent tous ensemble, parce qu'ils
font baisser le signal du voxel.

Pensez à une photo de rue prise en pose longue. Les passants qui marchent pendant la pose
s'effacent, alors que les murs et les lampadaires restent nets. On ne reconnaît aucun passant, mais
on voit très bien où ça bouge. L'image de diffusion fait la même chose avec l'eau. Là où l'eau
bouge beaucoup, le signal s'efface. Là où elle est gênée, il reste.

:::{iframe} /figures/irm-diffusion.html#mode=intro
:label: fig-sq-irm
:class: fig-irm-diffusion-intro
:width: 100%
:title: Une IRM de diffusion virtuelle
:placeholder: ../img/placeholders/irm-diffusion-intro.png

Le même cerveau simulé, avec la même séquence d'écho de spin. À gauche sans gradient de
diffusion, au milieu avec, à droite la carte du coefficient de diffusion calculée à partir des
deux. L'interrupteur allume ou éteint les gradients, et le menu change la nature de la lésion.
*Source : figure interactive `figures/irm-diffusion.html`.*
:::

Dans la @fig-sq-irm, mettez d'abord l'interrupteur sur « Éteints ». On obtient une image
pondérée en $T_2$ classique. Elle contient pourtant un accident vasculaire cérébral (AVC) de
quelques heures, dans la substance blanche, que l'on devine à peine, car son signal ne dépasse
celui du tissu voisin que de 15 %. Passez ensuite sur « Allumés ». Rien n'a changé dans le
patient, on a seulement ajouté deux gradients. Le liquide céphalo-rachidien (LCR), où l'eau bouge
librement, devient noir, comme les passants de la photo. La lésion, où l'eau est gênée, reste
blanche, comme les murs, et elle saute aux yeux.

Ce chapitre explique comment deux gradients produisent cet effet, en faisant chaque calcul. Le
[chapitre 2](#sec-sg-intro) en tire la formule du signal et la carte d'ADC, et le
[chapitre 3](#sec-tn-intro) étend le tout aux tissus orientés.

(sec-sq-modele)=
## Modélisation du signal

### Un écho de spin et deux gradients

La séquence de diffusion utilisée aujourd'hui a été proposée par Stejskal et Tanner en 1965, pour
mesurer la diffusion dans des liquides {cite:p}`stejskal1965`. On part d'un écho de spin, et on
place deux lobes de gradient identiques, l'un avant l'impulsion de 180°, l'autre après. On parle
d'écho de spin à gradients pulsés, ou PGSE.

:::{iframe} /figures/valeur-b.html
:label: fig-sq-sequence
:class: fig-valeur-b
:width: 100%
:title: La séquence de Stejskal-Tanner
:placeholder: ../img/placeholders/valeur-b.png

En haut, ce que joue la machine : l'impulsion de 90°, celle de 180°, l'écho et les deux lobes de
gradient de diffusion. Les deux graphes du dessous servent au [chapitre 2](#sec-sg-b). Les trois
réglages types donnent à peu près la même valeur de $b$ avec des gradients très différents.
*Source : figure interactive `figures/valeur-b.html`.*
:::

Trois nombres décrivent ces gradients dans la @fig-sq-sequence. L'amplitude $G$ vaut de 30 à
80 mT/m sur une machine clinique. La durée d'un lobe, $\delta$, vaut de 10 à 30 ms. L'écart
$\Delta$ entre le début des deux lobes vaut de 20 à 50 ms. Le reste de la séquence ne change pas,
et l'image est lue autour de l'écho, presque toujours en une seule fois grâce à une lecture
écho-planaire (EPI).

Les deux lobes ont chacun un rôle. Le premier colle sur chaque spin une étiquette qui dit où il se
trouve. Le second décolle cette étiquette. Pour un spin resté sur place, l'étiquette part en
entier. Pour un spin qui a bougé entre les deux lobes, il en reste un morceau, et c'est ce morceau
qui fait baisser le signal. Les deux sections suivantes font le calcul.

### Un gradient écrit la position dans la phase

On le fait en quatre étapes.

1. Sans gradient, tous les spins tournent à la même vitesse angulaire, $\omega_0 = \gamma B_0$, où
   $\gamma = 2{,}675\times10^{8}$ rad·s⁻¹·T⁻¹ est le rapport gyromagnétique du proton. On les
   regarde dans le référentiel tournant, qui tourne lui-même à $\omega_0$. C'est comme filmer des
   coureurs depuis une voiture qui roule à leur vitesse. Ils paraissent immobiles, et on ne voit
   plus que leurs écarts. La @fig-sq-coureurs, plus bas, montre cette course.
2. On allume un gradient $G$ selon $x$. Le champ n'est plus le même partout, il vaut
   $B_0 + G\,x$ à la position $x$. Le spin placé en $x$ tourne donc à $\gamma B_0 + \gamma G x$, et
   dans le référentiel tournant il ne reste que l'écart $\gamma G x$. Avec $G = 40$ mT/m, un spin
   placé à 1 µm du centre tourne à

   $$
   \gamma\,G\,x = 2{,}675\times10^{8} \times 0{,}040 \times 10^{-6} = 10{,}7\ \text{rad/s}.
   $$

   Un spin placé deux fois plus loin tourne deux fois plus vite, et un spin placé de l'autre côté
   du centre tourne dans l'autre sens.
3. Le gradient reste allumé pendant $\delta$. La vitesse ne change pas pendant ce temps, donc
   l'angle parcouru est la vitesse multipliée par la durée

   ```{math}
   :label: eq-sq-phase
   \varphi = \gamma\,G\,x\;\delta = q\,x, \qquad q = \gamma\,G\,\delta
   ```

4. Avec $\delta = 20$ ms, on trouve

   $$
   \begin{aligned}
   q = \gamma\,G\,\delta &= 2{,}675\times10^{8} \times 0{,}040 \times 0{,}020 \\
   &= 2{,}14\times10^{5}\ \text{rad/m} = 0{,}214\ \text{rad}/\mu\text{m}.
   \end{aligned}
   $$

L'angle de chaque spin est donc proportionnel à sa position. C'est l'étiquette. Elle est précise,
car un micromètre de plus donne 0,214 rad, soit 12° de plus. Le long de $x$, les flèches forment
une rampe d'angles qui tourne comme un escalier en colimaçon, avec un tour complet
($2\pi = 6{,}28$ rad) tous les $6{,}28/0{,}214 = 29$ µm. Sur un voxel de 2 mm, l'escalier fait
$2000 \times 0{,}214 = 428$ rad, soit 68 tours. Les flèches du voxel pointent alors dans toutes les
directions, et leur somme est presque nulle. Juste après le premier lobe, il n'y a plus de signal.

### Le second lobe défait le premier, pour un spin immobile

Suivons maintenant un spin qui se trouve en $x_1$ pendant le premier lobe et en $x_2$ pendant le
second. On suppose les lobes assez courts pour que le spin ne bouge pas pendant qu'ils sont
allumés. Le [chapitre 2](#sec-sg-b) lève cette hypothèse. On suit son angle étape par étape.

- Le premier lobe lui donne l'angle $q\,x_1$, comme on vient de le voir.
- L'impulsion de 180° retourne l'aimantation autour d'un axe du plan transverse. C'est comme
  retourner une crêpe. Un angle $\varphi$ devient $-\varphi$, et le spin qui était en avance se
  retrouve en retard d'autant. Son angle vaut maintenant $-q\,x_1$.
- Pendant l'attente, il n'y a pas de gradient, et l'angle ne change pas. Le spin, lui, se déplace
  de $x_1$ à $x_2$ en emportant son angle.
- Le second lobe est identique au premier. Il ajoute $q\,x_2$, l'angle qui correspond à la
  nouvelle position.

À l'écho, il reste donc

```{math}
:label: eq-sq-dephasage
\varphi = -\,q\,x_1 + q\,x_2 = q\,(x_2 - x_1) \qquad\Longrightarrow\qquad \boxed{\;\varphi = q\,\Delta x = \gamma\,G\,\delta\;\Delta x\;}
```

La position de départ a disparu. Il ne reste que le déplacement $\Delta x$ entre les deux lobes,
compté le long du gradient. Un spin immobile a $\Delta x = 0$ et retrouve un angle nul, comme si
les gradients n'avaient jamais existé. Son étiquette est partie en entier. Un spin qui a bougé garde
un angle proportionnel à son déplacement. Avec $q = 0{,}214$ rad/µm, un déplacement de 8 µm, typique
dans la substance blanche en 50 ms, laisse $0{,}214 \times 8 = 1{,}7$ rad, un peu plus d'un quart de
tour.

Sans l'impulsion de 180°, il faudrait un second lobe de signe opposé pour défaire le premier.
C'est la version de la classe qui chante du [chapitre 4](#sec-r-adc-vs-micro). Le 180° a un autre
avantage, que montre la figure suivante.

### Des coureurs sur une piste

Pour voir ce que fait chaque étape, imaginez une course. Chaque spin est un coureur sur une piste
ronde. Sa phase est sa place sur la piste, et sa position $x$ est son couloir. On filme la course
depuis une voiture-caméra qui roule à la vitesse commune, comme dans le référentiel tournant. Le
signal est grand quand les coureurs sont groupés, et petit quand ils sont éparpillés autour de la
piste.

Le gradient est un coup de sifflet. Pendant le sifflet, on court plus vite dans les couloirs
extérieurs et moins vite dans les couloirs intérieurs, comme un spin tourne plus vite là où le
champ est plus fort. L'impulsion de 180° retourne la piste comme une crêpe, et l'écho est la photo
d'arrivée, prise depuis la voiture.

:::{iframe} /figures/coureurs-piste.html
:label: fig-sq-coureurs
:class: fig-coureurs-piste
:width: 100%
:title: Des coureurs sur une piste
:placeholder: ../img/placeholders/coureurs-piste.png

Sept coureurs, sept spins. La place d'un coureur sur la piste est la phase d'un spin, et son
couloir est sa position. Pendant un sifflet, les couloirs se teintent, en rouge là où l'on court
plus vite et en bleu là où l'on court moins vite. Les cercles pointillés sont les fantômes, là où
seraient les coureurs s'ils étaient restés dans leur couloir. La flèche au centre est le signal.
En bas, le signal au cours du temps, et sa valeur à l'arrivée pour les quatre courses, avec et sans
le 180°. *Source : figure interactive `figures/coureurs-piste.html`.*
:::

Lancez la @fig-sq-coureurs avec « Chacun dans son couloir ». Au premier sifflet, le peloton
s'étire en éventail. Chaque couloir vers l'extérieur donne 57° d'avance de plus, donc la place de
chacun dit dans quel couloir il court. C'est l'étiquette du premier lobe. Le 180° retourne la
piste, et celui qui avait de l'avance se retrouve en retard d'autant. Au second sifflet, chacun
court à la même vitesse qu'au premier, puisqu'il n'a pas changé de couloir, et rattrape exactement
son retard. Les sept coureurs repassent ensemble devant la voiture, et le signal revient à 1.

Passez à « Deux changent de couloir ». Pendant la pause, le coureur 2 passe deux couloirs vers
l'extérieur, et le 6 un couloir vers l'intérieur. Au second sifflet, ils courent à la vitesse de
leur nouveau couloir. Le 2 arrive avec 115° d'avance, le 6 avec 57° de retard, alors que leurs
fantômes arrivent à l'heure. Un couloir de différence donne 57° d'écart, deux couloirs deux fois
plus. C'est l'équation {eq}`eq-sq-dephasage`, avec un $q$ de 57° par couloir. Le signal tombe à
0,73.

L'onglet « Au hasard (diffusion) » montre le cas réel. Chaque coureur dérive d'un couloir à l'autre
au hasard. Les fantômes arrivent ensemble, mais chaque coureur arrive avec un écart différent, et
le signal baisse franchement. Pour la première course, il ne reste que 0,45. Avec sept coureurs
seulement, le résultat change beaucoup d'une course à l'autre, ce que montre le bouton « Nouvelle
course ». Un voxel contient des milliards de spins, et leur moyenne ne varie plus. Le
[chapitre 2](#sec-sg-modele) la calcule. L'onglet « Tous d'un même pas », enfin, décale tout le
monde d'un couloir vers l'extérieur. Tous arrivent avec la même avance, 57°. Le peloton reste
groupé, et la flèche garde sa longueur en tournant seulement. Le panneau de droite compare les
quatre courses.

Cochez maintenant « Chaussures inégales ». Le champ $B_0$ n'est jamais parfait, et certains spins
tournent toujours un peu plus vite que leurs voisins, comme des coureurs qui auraient de
meilleures chaussures. Cet avantage ne change pas pendant la course. Le coureur rapide prend de
l'avance avant le retournement, se retrouve en retard d'autant, et rattrape ce retard avec les
mêmes chaussures. À l'arrivée, les chaussures n'ont rien changé.

Choisissez ensuite « Inverser la règle (sans 180°) ». Il n'y a plus de retournement, mais le second
sifflet suit la règle inverse, comme un second lobe de signe opposé, et il défait aussi l'éventail.
Sans chaussures, les deux courses donnent exactement le même résultat. Avec les chaussures, l'avance
de chacun n'est plus jamais rattrapée. Avec « Chacun dans son couloir », le signal tombe à 0,37
alors que personne n'a changé de couloir. C'est le principe de tout écho de spin {cite:p}`hahn1950`, et c'est pour cela que la
séquence de diffusion est construite sur un écho de spin, et non sur un écho de gradient.

Cochez enfin « Filmer depuis les tribunes ». Coureurs et voiture tournent ensemble autour de la
piste, mais les écarts entre coureurs restent les mêmes. En vrai, à 3 T, les spins font
128 millions de tours par seconde. On ne pourrait rien suivre, et c'est pour cela qu'on regarde
tout depuis la voiture, dans le référentiel tournant.

### Les mêmes coureurs, devenus des spins

:::{iframe} /figures/sept-spins.html
:label: fig-sq-sept-spins
:class: fig-sept-spins
:width: 100%
:title: Sept spins à travers la séquence
:placeholder: ../img/placeholders/sept-spins.png

Sept spins répartis sur 60 µm, vus de dessus. Chaque flèche indique la direction d'un spin dans
le plan transverse. La bande rouge apparaît quand un gradient est allumé, et les cercles
pointillés marquent la position de départ d'un spin qui s'est déplacé. En bas, la somme des sept
flèches, c'est-à-dire le signal, et sa longueur au cours du temps. Les onglets changent la façon
dont les spins bougent. *Source : figure interactive `figures/sept-spins.html`.*
:::

La @fig-sq-sept-spins refait la même course avec de vrais spins. Chaque coureur devient une
flèche, et son couloir une position, de −30 à +30 µm. La bande rouge du gradient joue le rôle de la
teinte des couloirs, et la case « Ajouter des défauts de B₀ » celui des chaussures. Les onglets
sont ceux de la course. Avec « Personne ne bouge », toutes les flèches pointent de nouveau vers le
haut à l'écho. « Certains bougent » laisse deux flèches tournées, « Diffusion (au hasard) » les
éparpille toutes, et « Tous d'un même pas » les tourne toutes du même angle. La somme des flèches
fait exactement ce que faisait la flèche du peloton.

### Voir les phases se disperser

:::{iframe} /figures/phase-diffusion.html
:label: fig-sq-phases
:class: fig-phase-diffusion
:width: 100%
:title: Pourquoi les spins qui bougent perdent du signal
:placeholder: ../img/placeholders/phase-diffusion.png

Simulation de 320 spins répartis sur 80 µm, avec $\delta = 15$ ms et $\Delta = 35$ ms. Chaque spin
fait une marche au hasard et accumule la phase imposée par le gradient là où il se trouve. À
gauche, la phase de chaque spin en fonction de sa position. À droite, la longueur de la somme,
c'est-à-dire le signal. Le trait en tirets est la valeur $e^{-bD}$ démontrée au
[chapitre 2](#sec-sg-modele). *Source : figure interactive `figures/phase-diffusion.html`.*
:::

La @fig-sq-phases montre la même chose avec 320 spins, et l'escalier en colimaçon devient visible.
Avec des spins immobiles, la rampe monte pendant le premier lobe, se retourne au 180°, puis le
second lobe la remet parfaitement à plat, et le signal revient à 1. Avec de l'eau dans un tissu,
les points glissent de côté entre les deux lobes en emportant leur phase. Le second lobe redresse
la rampe en moyenne, mais les points restent éparpillés autour de zéro, et le signal ne remonte
qu'à 0,7 environ. Avec de l'eau libre, les déplacements sont plus grands, l'éparpillement aussi, et
il reste moins de 0,3. Un gradient plus fort rend la rampe plus raide, et le même déplacement
laisse alors une phase plus grande. Le [chapitre 2](#sec-sg-modele) calcule exactement combien de
signal il reste.

(sec-sq-reglages)=
## Ce que règle la console

### Le temps d'écho

Les deux lobes et l'intervalle qui les sépare doivent tenir entre l'impulsion de 90° et l'écho.
Comptons le temps le long de la séquence. Le premier lobe commence environ 5 ms après l'impulsion
de 90°, le temps de jouer l'impulsion. Le second lobe commence $\Delta$ plus tard et finit
$\delta$ après, soit à $5 + \Delta + \delta$ ms. L'écho arrive environ 5 ms plus tard, le temps de
commencer la lecture. Le temps d'écho vaut donc au moins

```{math}
:label: eq-sq-te
\text{TE}_{\min} \approx \Delta + \delta + t_0, \qquad t_0 \approx 10\ \text{ms}
```

Avec $\delta = 20$ ms et $\Delta = 30$ ms, on trouve $\text{TE} \approx 30 + 20 + 10 = 60$ ms. La
substance blanche a un $T_2$ de 80 ms, et il ne lui reste que $e^{-60/80} = e^{-0{,}75} = 0{,}47$
de son signal à cause de la relaxation, avant même que la diffusion agisse. Des TE de 60 à 100 ms
sont courants en diffusion.

### Une même pondération, plusieurs réglages

Le [chapitre 2](#sec-sg-b) montre que l'atténuation due à la diffusion ne dépend que d'un seul
nombre, la valeur $b$, qui combine $G$, $\delta$ et $\Delta$ :

```{math}
:label: eq-sq-b
b = \gamma^2\,G^2\,\delta^2\,\Big(\Delta - \frac{\delta}{3}\Big)
```

On obtient donc le même $b$ avec des gradients forts et brefs, ou faibles et longs. Les trois
réglages types de la @fig-sq-sequence le montrent, et la ligne de lecture de la figure donne pour
chacun $b$, le TE et le signal laissé par $T_2$ dans la substance blanche.

| Réglage | $G$ | $\delta$ | $\Delta$ | $b$ | TE | Signal laissé par $T_2$ |
|---|---|---|---|---|---|---|
| Clinique | 40 mT/m | 20 ms | 30 ms | 1070 s/mm² | 60 ms | 47 % |
| Lobes courts et forts | 80 mT/m | 8 ms | 36 ms | 980 s/mm² | 54 ms | 51 % |
| Gradient faible | 20 mT/m | 32 ms | 44 ms | 980 s/mm² | 86 ms | 34 % |

Pour le même $b$, le gradient faible oblige à allonger les lobes, donc le TE, et il fait perdre plus
d'un quart du signal par rapport au réglage clinique. C'est à cela que servent les gradients
puissants des machines récentes, raccourcir le TE pour garder du signal. L'exercice 1 montre qu'on
peut faire encore mieux en choisissant bien $\delta$ et $\Delta$.

(sec-sq-pieges)=
## Avantages et pièges

La séquence est simple et robuste. Elle s'ajoute à n'importe quel écho de spin, l'impulsion de
180° compense les défauts du champ $B_0$, et une seule acquisition écho-planaire suffit pour une
coupe. Mais

- **tous les mouvements ne se valent pas**. Dans le langage des coureurs, la diffusion fait
  changer chacun de couloir au hasard, alors qu'un mouvement d'ensemble fait changer tout le monde
  du même nombre de couloirs.

  | Mouvement | Déplacements dans le voxel | Effet sur le signal |
  |---|---|---|
  | Diffusion | désordonnés, de moyenne nulle | la longueur baisse, la phase ne change pas |
  | Mouvement d'ensemble (pulsation du cerveau, respiration) | identiques pour tous les spins | la longueur ne change pas, la phase tourne de $q\,\Delta x$ |
  | Écoulement dans les capillaires | désordonnés à l'échelle du voxel | la longueur baisse, comme une diffusion très rapide |

  Le cerveau bat au rythme du cœur, à environ 1 mm/s. En 30 ms, il se déplace de
  $1\ \text{mm/s} \times 0{,}030\ \text{s} = 30$ µm, ce qui laisse une phase de
  $0{,}214 \times 30 = 6{,}4$ rad, un tour complet, différente d'un battement à l'autre. On acquiert
  donc toute la coupe en une seule excitation, et on ne garde que la longueur du signal ;
- **le temps d'écho est long**, donc le signal de départ est faible et l'image est pondérée en
  $T_2$ ([chapitre 2](#sec-sg-t2)) ;
- **les gradients forts et rapides** créent des courants de Foucault qui déforment les images, et
  la lecture écho-planaire est sensible aux défauts de $B_0$, surtout près des sinus ;
- **la séquence ne mesure que le déplacement le long du gradient**. Dans un tissu orienté, le
  résultat dépend donc de la direction choisie ([chapitre 3](#sec-tn-intro)).

## Résumé

| Étape | Ce que devient l'angle du spin | Ce qu'il faut retenir |
|---|---|---|
| Premier lobe | $\varphi = q\,x_1$, avec $q = \gamma G\delta$ | l'étiquette, la position écrite dans l'angle |
| Impulsion de 180° | $\varphi \to -\varphi$ | avance et retard s'échangent, les défauts de $B_0$ s'annuleront |
| Second lobe | $\varphi = q\,(x_2 - x_1)$ | seul reste le déplacement entre les deux lobes |
| Écho | signal = somme des flèches | plus les déplacements sont dispersés, plus le signal baisse |

La séquence se règle avec $G$, $\delta$ et $\Delta$. Ensemble, ils fixent la pondération $b$ et le
temps d'écho, et des gradients forts donnent le même $b$ avec un TE plus court.

## Exercice

**Exercice 1 — Régler la séquence**

Votre machine est limitée à $G = 40$ mT/m, et les impulsions et le début de la lecture ajoutent
$t_0 = 10$ ms au temps d'écho. Le second lobe ne peut commencer que 5 ms après la fin du premier,
le temps de jouer l'impulsion de 180°.

a. Avant de toucher à la @fig-sq-ex, prédisez s'il vaut mieux des lobes longs et rapprochés ou
des lobes courts et éloignés pour atteindre $b = 1000$ s/mm² avec le TE le plus court.

b. Trouvez un réglage qui donne $b \ge 1000$ s/mm² avec un TE d'au plus 60 ms.

c. Que gagne-t-on en TE si la machine monte à 80 mT/m ?

:::{iframe} /figures/ex-reglage-sequence.html
:label: fig-sq-ex
:class: fig-ex-reglage-sequence
:width: 100%
:title: Régler la séquence
:placeholder: ../img/placeholders/ex-reglage-sequence.png

Exercice 1. La séquence dessinée selon vos réglages de $G$, $\delta$ et $\Delta$, avec la valeur
de $b$ et le temps d'écho qui en résultent. Les zones rouges signalent un réglage impossible.
*Source : figure interactive `figures/ex-reglage-sequence.html`.*
:::

:::{dropdown} Solution
a. Des lobes longs et rapprochés. $b$ grandit comme $\delta^2$, mais seulement comme $\Delta$,
alors que le TE grandit autant avec l'un qu'avec l'autre. Il vaut donc mieux mettre $G$ au
maximum, garder $\Delta$ aussi court que possible, $\Delta = \delta + 5$ ms, et allonger $\delta$
juste ce qu'il faut.

b. Avec $\Delta = \delta + 5$ ms, le temps effectif vaut $\Delta - \delta/3 = 2\delta/3 + 5$ ms.
Pour calculer vite, on garde les temps en ms et $q$ en rad/µm. À 40 mT/m,
$\gamma G = 2{,}675\times10^{8} \times 0{,}040 = 1{,}07\times10^{7}$ rad·s⁻¹·m⁻¹, soit
$0{,}0107$ rad·ms⁻¹·µm⁻¹. Comme 1 ms/µm² vaut 1000 s/mm², on a
$b = 1000 \times (\gamma G\delta)^2 \times (\Delta - \delta/3)$ en s/mm². On essaie deux valeurs.

- Avec $\delta = 20$ ms, $\gamma G\delta = 0{,}214$ rad/µm, $\Delta - \delta/3 = 18{,}3$ ms, et
  $b = 1000 \times 0{,}0458 \times 18{,}3 = 840$ s/mm². C'est trop peu.
- Avec $\delta = 22$ ms, $\gamma G\delta = 0{,}235$ rad/µm, $\Delta - \delta/3 = 19{,}7$ ms, et
  $b = 1000 \times 0{,}0554 \times 19{,}7 = 1090$ s/mm². C'est assez.

La bonne valeur est entre les deux, $\delta \approx 21{,}3$ ms, avec $\Delta \approx 26{,}3$ ms.
Le temps d'écho vaut alors $21{,}3 + 26{,}3 + 10 = 57{,}6$ ms, environ 58 ms.

c. À 80 mT/m, $\gamma G$ double, et $b$ est multiplié par 4 à réglage égal. Avec $\delta = 13$ ms,
$\gamma G\delta = 0{,}278$ rad/µm, $\Delta - \delta/3 = 13{,}7$ ms et $b = 1060$ s/mm². La bonne
valeur est un peu en dessous, $\delta \approx 12{,}7$ ms et $\Delta \approx 17{,}7$ ms, soit un TE
de $12{,}7 + 17{,}7 + 10 = 40{,}4$ ms. On gagne environ 17 ms de TE, et le signal laissé par $T_2$
dans la substance blanche passe de $e^{-57{,}6/80} = 49$ % à $e^{-40{,}4/80} = 60$ %.
:::
