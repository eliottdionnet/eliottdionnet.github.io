---
title: Le signal et la carte d'ADC
short_title: 2. Le signal et l'ADC
description: Chapitre 2 du livre. Comment la marche au hasard des molécules d'eau donne S = S0 exp(-bD), avec chaque calcul détaillé, ce que mesure la valeur de b, pourquoi une lésion blanche sur l'image de diffusion n'a pas forcément une diffusion réduite, et comment on calcule la carte d'ADC et sa précision, avec un exercice interactif.
numbering:
  heading_2: true
  figure:
    enumerator: "2.%s"
  equation:
    enumerator: "2.%s"
---

(sec-sg-intro)=
## Introduction

> Un AVC aigu et un œdème ont des diffusions opposées. Pourquoi sont-ils tous les deux blancs sur
> l'image de diffusion ?

Le [chapitre 1](#sec-sq-intro) a montré qu'un spin qui se déplace de $\Delta x$ pendant la
séquence garde un angle $\varphi = q\,\Delta x$. Ce chapitre fait le calcul pour tout un voxel, du
mouvement des molécules jusqu'au signal, sans sauter d'étape. Il en sort une formule très simple,
$S = S_0\,e^{-bD}$, et un outil, la carte d'ADC, que les radiologues lisent à côté de chaque image
de diffusion.

:::{iframe} /figures/irm-diffusion.html
:label: fig-sg-irm
:class: fig-irm-diffusion
:width: 100%
:title: Une IRM de diffusion virtuelle, version complète
:placeholder: ../img/placeholders/irm-diffusion.png

Le cerveau simulé du chapitre 1, avec cette fois les curseurs de $b$ et de TE. À gauche l'image à
$b = 0$, au milieu l'image pondérée en diffusion, à droite la carte d'ADC calculée à partir des
deux. Les boutons du parcours guidé servent tout au long du chapitre.
*Source : figure interactive `figures/irm-diffusion.html`.*
:::

Cliquez sur « ② AVC aigu » dans la @fig-sg-irm. La lésion est blanche sur l'image de diffusion et
sombre sur la carte d'ADC, car l'eau y diffuse moins vite. Cliquez ensuite sur « ③ Œdème ». La
lésion est encore blanche sur l'image de diffusion, et même un peu plus, alors que l'eau y diffuse
plus vite que dans le tissu sain. Seule la carte d'ADC dit la vérité, la lésion y est claire. Ce
chapitre explique d'où vient ce piège, et comment on construit la carte qui le déjoue.

(sec-sg-modele)=
## Modélisation du signal

Le signal d'un voxel est la somme des aimantations de tous ses spins. Si on le divise par le
signal sans gradient, $S_0$, c'est simplement une moyenne

```{math}
:label: eq-sg-moyenne
\frac{S}{S_0} = \big\langle e^{\,i\varphi} \big\rangle = \big\langle e^{\,i\,q\,\Delta x} \big\rangle
```

où $e^{i\varphi}$ est la flèche de longueur 1 qui représente un spin d'angle $\varphi$, et où les
crochets $\langle\ \rangle$ désignent la moyenne sur tous les spins du voxel. Pour la calculer, il
faut deux choses, savoir comment se répartissent les déplacements $\Delta x$, puis savoir faire la
moyenne de $e^{i\varphi}$. Les deux sections suivantes s'en chargent.

### Les molécules d'eau font une marche au hasard

Une molécule d'eau subit de l'ordre de $10^{12}$ chocs par seconde. Entre deux chocs, elle avance
d'une fraction de nanomètre, puis repart dans une direction quelconque. Son trajet ressemble à
celui d'un promeneur qui, à chaque pas, tirerait à pile ou face pour aller à gauche ou à droite.
On parle de marche aléatoire. Calculons jusqu'où va ce promeneur.

On ne regarde que le mouvement selon $x$, le seul que mesure la séquence. Toutes les $\tau$
secondes, la molécule fait un pas de longueur $\ell$, vers la droite ($s = +\ell$) ou vers la gauche
($s = -\ell$), avec la même probabilité. Après $N$ pas, elle est en

$$
x = s_1 + s_2 + \dots + s_N .
$$

1. La moyenne d'une somme est la somme des moyennes. Chaque pas vaut $+\ell$ ou $-\ell$ avec la
   même probabilité, donc $\langle s_i\rangle = 0$, et $\langle x\rangle = 0$. En moyenne, le
   promeneur ne va nulle part.
2. Ce qui grandit, c'est l'écart au point de départ. On le mesure par le carré, qui ne dépend pas
   du sens. Pour deux pas, $(s_1 + s_2)^2 = s_1^2 + s_2^2 + 2\,s_1 s_2$. Pour $N$ pas, on obtient de
   même tous les carrés, plus tous les produits croisés,

   $$
   x^2 = \sum_{i} s_i^2 + \sum_{i\ne j} s_i\,s_j .
   $$

3. On fait la moyenne terme à terme. Chaque carré vaut toujours $\ell^2$. Un produit croisé
   $s_i s_j$ vaut $+\ell^2$ quand les deux pas vont dans le même sens et $-\ell^2$ sinon. Les pas
   sont indépendants, donc les deux cas sont aussi fréquents, et la moyenne du produit est nulle.
   Il ne reste que les $N$ carrés,

   $$
   \langle x^2\rangle = N\,\ell^2 .
   $$

4. En un temps $t$, la molécule fait $N = t/\tau$ pas. Donc

```{math}
:label: eq-sg-einstein
\langle x \rangle = 0, \qquad \boxed{\;\langle x^2 \rangle = N\,\ell^2 = \frac{\ell^2}{\tau}\,t = 2\,D\,t\;}, \qquad D = \frac{\ell^2}{2\,\tau}
```

C'est la loi d'Einstein, publiée en 1905 {cite:p}`einstein1905`. Elle sert de définition au
coefficient de diffusion $D$, qui rassemble les deux paramètres du modèle. On ne connaît ni $\ell$
ni $\tau$ séparément, et on n'en a pas besoin, car seul $D$ se mesure. L'étape 3 contient une règle
qui resservira tout au long du chapitre. Quand on additionne des termes indépendants, les produits
croisés disparaissent en moyenne, et les variances s'additionnent.

Mettons des nombres. Pour l'eau libre, $D = 3{,}0\times10^{-9}$ m²/s. Si le temps entre deux chocs
vaut $\tau = 10^{-12}$ s, un pas mesure $\ell = \sqrt{2D\tau} = \sqrt{6\times10^{-21}}$ m, soit
0,08 nm, moins que la taille d'une molécule. En 50 ms, la molécule fait
$N = 0{,}05/10^{-12} = 5\times10^{10}$ pas, soit près de 4 m de chemin. Elle ne s'éloigne pourtant
que de $\sqrt{2Dt} = \sqrt{2 \times 3{,}0\times10^{-9} \times 0{,}05} = 17$ µm de son point de
départ. Le promeneur marche beaucoup et n'avance presque pas.

:::{iframe} /figures/marche-aleatoire.html
:label: fig-sg-marche
:class: fig-marche-aleatoire
:width: 100%
:title: La marche aléatoire des molécules d'eau
:placeholder: ../img/placeholders/marche-aleatoire.png

À gauche, 600 molécules lâchées au même point. En haut à droite, la moyenne du carré de leur
déplacement selon $x$ au cours du temps, comparée à la droite $2Dt$. En bas, la répartition de ces
déplacements, comparée à une gaussienne d'écart-type $\sqrt{2Dt}$. Le mode « Entre deux parois »
sert au [chapitre 4](#sec-r-dt). *Source : figure interactive `figures/marche-aleatoire.html`.*
:::

Lancez l'animation de la @fig-sg-marche. Les 600 molécules partent du même point, comme une goutte
d'encre déposée dans un verre d'eau. Le nuage s'étale sans jamais se décaler, car aucune direction
n'est favorisée. En haut à droite, la moyenne du carré des déplacements monte en ligne droite avec
le temps, sur la droite $2Dt$ de l'équation {eq}`eq-sg-einstein`. Le cercle en tirets a pour rayon
le déplacement typique à deux dimensions. Les mouvements selon $x$ et selon $y$ sont indépendants,
leurs carrés s'additionnent, et $\langle x^2 + y^2\rangle = 2Dt + 2Dt = 4Dt$. À trois dimensions,
on trouverait $6Dt$. Mais la séquence ne mesure que le déplacement le long du gradient, et c'est
$2Dt$ qui compte dans tout le livre.

:::{note} Pourquoi une racine carrée
Une molécule qui irait tout droit parcourrait une distance proportionnelle à $t$. Dans une marche
aléatoire, les pas s'annulent en partie et seuls leurs carrés s'additionnent. La distance typique
ne croît donc que comme $\sqrt{t}$, et il faut quatre fois plus de temps pour aller deux fois plus
loin.
:::

En bas de la figure, les déplacements se répartissent en cloche. Pour comprendre pourquoi, pensez
à une planche de Galton. Des billes tombent à travers des rangées de clous, et à chaque clou elles
partent à gauche ou à droite au hasard. Avec 4 rangées, il y a $2^4 = 16$ chemins possibles. Un seul
finit 4 cases à droite, 4 finissent 2 cases à droite, 6 reviennent au milieu, 4 finissent 2 cases à
gauche, et un seul 4 cases à gauche. Le milieu est le plus probable, parce que c'est là que mènent
le plus de chemins, et la répartition 1, 4, 6, 4, 1 est déjà une petite cloche. Une molécule d'eau est une bille qui
rencontre des milliards de clous, et sa cloche devient une gaussienne, de variance $2Dt$,

```{math}
:label: eq-sg-gauss
P(\Delta x, t) = \frac{1}{\sqrt{4\pi D t}}\; \exp\!\Big(-\frac{\Delta x^2}{4 D t}\Big)
```

L'[annexe A](#sec-d-intro) vérifie que cette fonction décrit bien la diffusion à tout instant.

:::{iframe} /figures/planche-galton.html
:label: fig-sg-galton
:class: fig-planche-galton
:width: 100%
:title: La planche de Galton
:placeholder: ../img/placeholders/planche-galton.png

Une planche de Galton. À chaque clou, la bille part à gauche ou à droite avec la même probabilité.
Les nombres sur les clous comptent les chemins qui y mènent, et ceux du bas les chemins qui mènent
à chaque bac. Le trait rouge est la gaussienne de variance $N$. En bas, le carré moyen de la
position finale pour chaque nombre de rangées $N$, comparé à la droite $\langle x^2\rangle = N$.
*Source : figure interactive `figures/planche-galton.html`.*
:::

Dans la @fig-sg-galton, gardez 4 rangées et lâchez des billes. Les bacs se remplissent dans les
proportions 1, 4, 6, 4, 1, et chaque nombre sur un clou est la somme des deux nombres juste
au-dessus. Passez ensuite à 16 rangées et ajoutez 1000 billes d'un coup. La répartition devient une
cloche, presque confondue avec la gaussienne. Le panneau du bas montre la loi d'Einstein elle-même.
Chaque rangée est un pas, le nombre de rangées joue le rôle du temps, et le carré moyen de la
position grandit en ligne droite, $\langle x^2\rangle = N$ en unités de $\ell^2$.

Le tableau rassemble les valeurs de $D$ utilisées par toutes les figures du livre, à 3 T
{cite:p}`pierpaoli1996,lebihan1986`. On les donne en $10^{-3}$ mm²/s, l'unité des cartes cliniques,
qui vaut exactement 1 µm²/ms, puisque
$1\ \mu\text{m}^2/\text{ms} = 10^{-6}\ \text{mm}^2 / 10^{-3}\ \text{s} = 10^{-3}\ \text{mm}^2/\text{s}$.
Avec cette unité, la distance typique se calcule de tête. Pour la substance blanche en 50 ms,
$\sqrt{2 \times 0{,}70 \times 50} = \sqrt{70} = 8{,}4$ µm.

| Milieu | $D$ ($10^{-3}$ mm²/s) | Distance typique en 50 ms | $T_2$ (ms) |
|---|---|---|---|
| Eau libre à 37 °C, LCR | 3,0 | 17 µm | 2000 |
| Substance grise | 0,85 | 9 µm | 110 |
| Substance blanche (moyenne sur les directions) | 0,70 | 8 µm | 80 |
| AVC aigu | 0,40 | 6 µm | 90 |
| Œdème vasogénique | 1,1 | 10 µm | 220 |

Dans le cerveau, l'eau diffuse trois à quatre fois moins vite que dans un verre d'eau. Les
membranes, les organites et les grosses molécules lui barrent la route. Et les distances en jeu,
autour de 10 µm, sont celles d'une cellule. Toute la sensibilité de la diffusion à la
microstructure vient de là, et le [chapitre 4](#sec-r-intro) l'étudie en détail.

### La moyenne des phases

L'angle d'un spin est proportionnel à son déplacement, $\varphi = q\,\Delta x$. Multiplier une
variable par $q$ multiplie sa moyenne par $q$ et sa variance par $q^2$. Les angles sont donc eux
aussi répartis en cloche, de moyenne nulle et de variance

$$
\langle \varphi^2 \rangle = q^2\,\langle \Delta x^2 \rangle = 2\,q^2 D\,t .
$$

Reste à faire la moyenne des flèches $e^{i\varphi}$. Pensez au volume d'une classe qui chante en
chœur, une image que l'on retrouvera au [chapitre 4](#sec-r-adc-vs-micro). L'angle de chaque spin
dit où chaque élève en est dans son chant. Si tout le monde est ensemble, les voix s'additionnent et
le chœur sonne fort. Si chacun est un peu décalé, les voix se brouillent et le chœur sonne moins
fort, alors que personne ne chante moins fort. Le signal du voxel est ce volume.

:::{iframe} /figures/somme-phaseurs.html
:label: fig-sg-phaseurs
:class: fig-somme-phaseurs
:width: 100%
:title: Additionner les spins d'un voxel
:placeholder: ../img/placeholders/somme-phaseurs.png

À gauche, les 300 spins d'un voxel, chacun représenté par une flèche de longueur 1 dans le plan
transverse. Leurs phases sont tirées au hasard selon une gaussienne. La flèche noire est leur
moyenne, c'est-à-dire le signal. En mode « Bout à bout », les mêmes flèches sont mises à la suite
les unes des autres. À droite, la longueur de la moyenne en fonction de la dispersion des phases,
comparée à l'équation {eq}`eq-sg-moyenne-phase`. *Source : figure interactive
`figures/somme-phaseurs.html`.*
:::

Suivez le parcours guidé de la @fig-sg-phaseurs. Avec « ① Spins en phase », toutes les flèches se
superposent et la moyenne vaut 1. Avec « ② Substance blanche, b = 1000 », les angles s'étalent en
éventail, les flèches tirent dans des directions un peu différentes, et la flèche noire raccourcit
à la moitié environ. Comme l'éventail est symétrique autour de zéro, ce qui part vers le haut
compense ce qui part vers le bas, et la flèche noire reste couchée sur l'axe $M_x$. La diffusion fait
baisser la longueur du signal sans toucher à sa phase. Avec « ③ LCR, b = 1000 », l'éventail couvre
presque tout le cercle et il ne reste quasiment rien. En mode « Bout à bout », la chaîne de flèches
s'enroule alors sur elle-même comme une marche aléatoire et finit tout près de son point de
départ. Le bouton « ④ Mouvement d'ensemble » fait tourner tout l'éventail d'un même angle. La
flèche noire pivote mais garde exactement sa longueur, comme annoncé au
[chapitre 1](#sec-sq-pieges).

On peut maintenant faire le calcul, de deux façons.

Pour un petit éventail, on développe $e^{i\varphi} = \cos\varphi + i\sin\varphi$ quand
$\varphi$ est petit, $\cos\varphi \approx 1 - \varphi^2/2$ et $\sin\varphi \approx \varphi$. La
moyenne vaut alors

$$
\big\langle e^{i\varphi} \big\rangle \approx 1 + i\,\langle\varphi\rangle - \frac{\langle\varphi^2\rangle}{2} = 1 - \frac{\langle\varphi^2\rangle}{2}.
$$

La partie imaginaire a disparu, car $\langle\varphi\rangle = 0$, et la flèche reste couchée. Le
signal ne baisse que de la moitié de la variance. Un petit décalage coûte donc très peu.

Pour un éventail quelconque, on écrit la moyenne avec la répartition en cloche des angles, de
variance $\sigma^2 = \langle\varphi^2\rangle$, et on regroupe les deux exponentielles. Ligne par
ligne,

$$
\begin{aligned}
\big\langle e^{i\varphi} \big\rangle
&= \int_{-\infty}^{\infty} \frac{1}{\sqrt{2\pi}\,\sigma}\; e^{-\varphi^2/2\sigma^2}\; e^{i\varphi}\; d\varphi \\
&= \int_{-\infty}^{\infty} \frac{1}{\sqrt{2\pi}\,\sigma}\; \exp\!\Big(-\frac{\varphi^2 - 2i\sigma^2\varphi}{2\sigma^2}\Big)\, d\varphi \\
&= \int_{-\infty}^{\infty} \frac{1}{\sqrt{2\pi}\,\sigma}\; \exp\!\Big(-\frac{(\varphi - i\sigma^2)^2 + \sigma^4}{2\sigma^2}\Big)\, d\varphi \\
&= e^{-\sigma^2/2}\int_{-\infty}^{\infty} \frac{1}{\sqrt{2\pi}\,\sigma}\; e^{-(\varphi - i\sigma^2)^2/2\sigma^2}\, d\varphi
\;=\; e^{-\sigma^2/2} .
\end{aligned}
$$

La deuxième ligne met les deux exposants sur le même dénominateur. La troisième complète le carré,
car $(\varphi - i\sigma^2)^2 = \varphi^2 - 2i\sigma^2\varphi - \sigma^4$. La quatrième sort le terme
$\sigma^4/2\sigma^2 = \sigma^2/2$, qui ne dépend pas de $\varphi$. Il reste une cloche simplement
décalée, dont l'aire vaut 1 comme celle de toute cloche normalisée. On retient

```{math}
:label: eq-sg-moyenne-phase
\big\langle e^{i\varphi} \big\rangle = e^{-\langle\varphi^2\rangle/2}
```

Pour un petit éventail, $e^{-\langle\varphi^2\rangle/2} \approx 1 - \langle\varphi^2\rangle/2$, et
on retrouve le premier calcul. Le résultat est réel et positif, comme le montrait la figure, et il
ne dépend que de la dispersion des angles. Avec un écart-type de 1 rad, soit 57°, il reste
$e^{-0{,}5} = 0{,}61$ du signal. Avec 2 rad, il ne reste que $e^{-2} = 0{,}14$. La courbe de droite
de la @fig-sg-phaseurs trace exactement cette formule.

### Avec des lobes très courts

On peut maintenant tout assembler dans le cas le plus simple, celui du chapitre 1, où les lobes
sont si courts que le spin ne bouge pas pendant qu'ils sont allumés. Le spin diffuse pendant tout
le temps $\Delta$ qui sépare les deux lobes, donc $\langle\Delta x^2\rangle = 2D\Delta$, et
$\langle\varphi^2\rangle = 2\,q^2 D\,\Delta$. L'équation {eq}`eq-sg-moyenne-phase` donne

```{math}
:label: eq-sg-etroites
\frac{S}{S_0} = e^{-\langle\varphi^2\rangle/2} = e^{-q^2 D\,\Delta} \qquad (\delta \ll \Delta)
```

Avec le réglage clinique du chapitre 1, $q = 0{,}214$ rad/µm, $\Delta = 30$ ms, et dans la
substance blanche $D = 0{,}70$ µm²/ms, on trouve
$q^2 D\Delta = 0{,}0458 \times 0{,}70 \times 30 = 0{,}96$, et $S/S_0 = e^{-0{,}96} = 0{,}38$. Mais
avec des lobes de 20 ms, ce calcul est trop grossier. Les molécules bougent aussi pendant les
lobes, et la section suivante montre qu'il reste en fait 0,47 du signal.

(sec-sg-b)=
### La valeur de b

Pour tenir compte du mouvement pendant les lobes, on découpe la séquence en petits intervalles de
durée $dt$, et on regarde ce que coûte chaque petit pas $dx$ fait pendant l'un d'eux. On le fait en
quatre étapes.

1. Ce que coûte un pas. On note $q(t)$ la pente de la rampe de phase à l'instant $t$, c'est-à-dire
   l'aire du gradient depuis le début, multipliée par $\gamma$,

   $$
   q(t) = \gamma\int_0^t G_{\text{eff}}(t')\,dt' .
   $$

   Le gradient y est compté avec le signe opposé avant le 180°, puisque le 180° retourne tout ce
   qui le précède. Un pas $dx$ fait à l'instant $t$ décale la molécule pour tout le reste de la
   séquence. Les gradients joués après $t$ la voient donc ailleurs, et lui donnent
   $q(\text{TE}) - q(t)$ radians de plus par micromètre de décalage. À l'écho, le second lobe a
   exactement défait le premier, donc $q(\text{TE}) = 0$, et le pas change l'angle final de

   $$
   d\varphi = \big[\,q(\text{TE}) - q(t)\,\big]\,dx = -\,q(t)\,dx .
   $$

2. La somme des pas. L'angle final est la somme des coûts de tous les pas,

   $$
   \varphi = -\sum_k q(t_k)\,dx_k .
   $$

3. Sa variance. Les pas sont indépendants et de moyenne nulle. D'après la loi d'Einstein
   appliquée à un intervalle $dt$, chacun a pour variance $\langle dx_k^2\rangle = 2D\,dt$. Chaque
   pas est multiplié par $q(t_k)$, donc sa variance par $q(t_k)^2$, et les variances de termes
   indépendants s'additionnent,

   $$
   \begin{aligned}
   \langle\varphi^2\rangle &= \sum_k q(t_k)^2\,\langle dx_k^2\rangle = \sum_k q(t_k)^2 \times 2D\,dt \\
   &= 2D\int_0^{\text{TE}} q(t)^2\,dt .
   \end{aligned}
   $$

4. Le signal. L'angle est une somme d'un très grand nombre de petits termes indépendants. Comme
   pour la planche de Galton, sa répartition est une cloche, et l'équation
   {eq}`eq-sg-moyenne-phase` donne

   $$
   \frac{S}{S_0} = e^{-\langle\varphi^2\rangle/2} = \exp\!\Big(-D\int_0^{\text{TE}} q(t)^2\,dt\Big) .
   $$

Tout ce qui dépend de la séquence tient donc dans un seul nombre, la valeur $b$, qui est l'aire
sous la courbe $q(t)^2$,

```{math}
:label: eq-sg-b-integrale
b = \int_0^{\text{TE}} q(t)^2\,dt, \qquad \frac{S}{S_0} = e^{-b\,D}
```

On peut voir $q(t)$ comme un taux de change, qui convertit des micromètres parcourus en radians
perdus, et qui varie au cours de la séquence. Pendant l'attente entre les lobes, il vaut
$q = \gamma G\delta$, soit 0,214 rad/µm avec le réglage clinique, et chaque pas est payé au prix
fort. Un pas fait au tout début du premier lobe ne coûte presque rien, car les deux lobes voient la
nouvelle position, et l'étiquette est juste. Un pas fait à la toute fin du second lobe ne coûte
presque rien non plus, car les deux lobes ont vu l'ancienne position. Avec des lobes très courts,
le taux vaut $q$ pendant tout $\Delta$ et zéro ailleurs. L'aire vaut alors $q^2\Delta$, et on
retrouve l'équation {eq}`eq-sg-etroites`. L'[annexe B](#sec-e-intro) retrouve la même règle
autrement, en suivant l'aimantation plutôt que les molécules.

:::{iframe} /figures/valeur-b.html
:label: fig-sg-valeur-b
:class: fig-valeur-b
:width: 100%
:title: La valeur de b, aire sous q(t)²
:placeholder: ../img/placeholders/valeur-b.png

La séquence du chapitre 1. Au milieu, $q(t)$, le taux de change entre déplacement et angle à
chaque instant, tracé sans son signe. En bas, $q(t)^2$, dont l'aire est la valeur de $b$. Les trois
réglages types donnent à peu près le même $b$. *Source : figure interactive `figures/valeur-b.html`.*
:::

Dans la @fig-sg-valeur-b, $q(t)$ a la forme d'un trapèze. On compte le temps depuis le début du
premier lobe, et on calcule l'aire de $q^2$ morceau par morceau.

- Pendant le premier lobe, de $t = 0$ à $t = \delta$, le taux monte en ligne droite,
  $q(t) = \gamma G\,t$. L'aire de son carré vaut
  $\int_0^{\delta} \gamma^2 G^2 t^2\,dt = \gamma^2 G^2 \big[t^3/3\big]_0^{\delta} = \gamma^2 G^2\,\delta^3/3$.
- Pendant l'attente, de $\delta$ à $\Delta$, le taux reste à $\gamma G\delta$. L'aire est celle
  d'un rectangle, $\gamma^2 G^2\delta^2\,(\Delta - \delta)$.
- Pendant le second lobe, de $\Delta$ à $\Delta + \delta$, le taux redescend en ligne droite
  jusqu'à zéro. C'est la montée à l'envers, et l'aire vaut de nouveau $\gamma^2 G^2\,\delta^3/3$.

On additionne les trois morceaux, en mettant $\gamma^2G^2\delta^2$ en facteur,

$$
b = \gamma^2 G^2\delta^2\Big(\frac{\delta}{3} + \Delta - \delta + \frac{\delta}{3}\Big) = \gamma^2 G^2\delta^2\Big(\Delta - \frac{\delta}{3}\Big).
$$

```{math}
:label: eq-sg-b
\boxed{\;b = \gamma^2\,G^2\,\delta^2\,\Big(\Delta - \frac{\delta}{3}\Big)\;}
```

```{math}
:label: eq-sg-sb
\boxed{\;\frac{S}{S_0} = e^{-b\,D}\;}
```

Par rapport aux lobes très courts, le temps $\Delta$ est remplacé par $\Delta - \delta/3$, le temps
de diffusion effectif. Ce tiers vient des deux triangles. Pendant chaque lobe, le carré du taux ne
vaut en moyenne qu'un tiers de sa valeur pleine, car la moyenne de $(t/\delta)^2$ entre 0 et
$\delta$ vaut $1/3$. Les pas faits pendant les lobes comptent donc moins que ceux faits pendant
l'attente.

Faisons le calcul complet avec le réglage clinique, $G = 40$ mT/m, $\delta = 20$ ms et
$\Delta = 30$ ms, en unités du système international,

$$
\begin{aligned}
\gamma G \delta &= 2{,}675\times10^{8} \times 0{,}040 \times 0{,}020 = 2{,}14\times10^{5}\ \text{rad/m} \\
(\gamma G \delta)^2 &= 4{,}58\times10^{10}\ \text{rad}^2/\text{m}^2 \\
\Delta - \delta/3 &= 0{,}030 - 0{,}0067 = 0{,}0233\ \text{s} \\
b &= 4{,}58\times10^{10} \times 0{,}0233 = 1{,}07\times10^{9}\ \text{s/m}^2 = 1070\ \text{s/mm}^2 .
\end{aligned}
$$

La dernière ligne utilise $1\ \text{m}^2 = 10^{6}\ \text{mm}^2$. C'est le réglage « Clinique » de la
@fig-sg-valeur-b. Pour la substance blanche,
$bD = 1070\ \text{s/mm}^2 \times 0{,}70\times10^{-3}\ \text{mm}^2/\text{s} = 0{,}75$, un nombre sans
unité, et il reste $e^{-0{,}75} = 0{,}47$ du signal. Les lobes très courts donnaient 0,38. Ils
surestimaient $b$ dans le rapport $\Delta/(\Delta - \delta/3) = 30/23{,}3 = 1{,}29$, soit de 29 %.

La @fig-sq-phases du chapitre 1 permet aussi de vérifier l'équation {eq}`eq-sg-sb` sans calcul.
Quand on change $D$ ou $G$, le signal simulé à l'écho suit le trait en tirets $e^{-bD}$.

### Comment lire la formule

$b$ croît comme le carré de $G$ et le carré de $\delta$. Doubler l'amplitude du gradient multiplie
donc $b$ par quatre. Il ne croît en revanche qu'en proportion de $\Delta$. Surtout, seul le produit
$b\,D$ intervient. Deux séquences qui ont le même $b$ atténuent le même tissu de la même façon,
quels que soient $G$, $\delta$ et $\Delta$, du moins tant que la diffusion est libre. Le
[chapitre 4](#sec-r-dt) montre que ce n'est plus tout à fait vrai dans un tissu.

$b$ est le temps de pose de la photo du chapitre 1. Plus il est grand, plus ce qui bouge
s'efface. La ressemblance avec $e^{-\text{TE}/T_2}$ n'est d'ailleurs pas un hasard, $b$ joue le rôle
de TE, et $D$ celui de $1/T_2$. Augmenter $b$ donne plus de contraste de diffusion, mais aussi moins
de signal. Avec la valeur clinique $b = 1000$ s/mm², le produit $bD$ vaut simplement la valeur de
$D$ en $10^{-3}$ mm²/s. Pour la substance blanche, $bD = 1000 \times 0{,}70\times10^{-3} = 0{,}70$
et $e^{-0{,}70} = 0{,}50$. Voici ce qu'il reste de chaque tissu.

| Milieu | $b\,D$ | $S/S_0 = e^{-bD}$ |
|---|---|---|
| LCR | 3,0 | 5 % |
| Substance grise | 0,85 | 43 % |
| Substance blanche | 0,70 | 50 % |
| AVC aigu | 0,40 | 67 % |
| Œdème vasogénique | 1,1 | 33 % |

L'AVC garde les deux tiers de son signal quand la substance blanche voisine n'en garde que la
moitié. Sans gradient, il était 1,15 fois plus brillant qu'elle. Avec les gradients, il l'est
$1{,}15 \times 0{,}67/0{,}50 = 1{,}15 \times 1{,}35 = 1{,}55$ fois. Le LCR, lui, s'éteint presque
entièrement. La ligne de lecture de la @fig-sg-irm donne ces deux rapports avec le bouton
« ② AVC aigu ».

(sec-sg-t2)=
### Le signal complet et l'effet T₂ résiduel

La séquence reste un écho de spin. Avec un TR long devant $T_1$, l'aimantation a le temps de
repousser entre deux excitations, et $T_1$ n'intervient presque pas. Le signal est alors le produit
de trois facteurs

```{math}
:label: eq-sg-complet
S(b, \text{TE}) = \underbrace{\text{DP}\; e^{-\text{TE}/T_2}}_{S_0}\;\; e^{-b\,D}
```

Le facteur $S_0$ est le signal d'un écho de spin ordinaire. Il porte la densité de protons (DP) et
la pondération $T_2$. Le dernier facteur porte la diffusion. Comme le TE est long, de 60 à 100 ms
([chapitre 1](#sec-sq-reglages)), $S_0$ est fortement pondéré en $T_2$, et c'est là que tout se
joue.

Pensez à une lampe vue à travers une vitre teintée. Ce qu'on voit dépend de la puissance de la
lampe et de la teinte de la vitre. $S_0$ est la lampe, qui dépend de la densité de protons et de
$T_2$. $e^{-bD}$ est la vitre, qui dépend de la diffusion. Une lampe très puissante derrière une
vitre sombre peut paraître aussi brillante qu'une lampe faible derrière une vitre claire. Une
lésion peut donc être blanche sur l'image de diffusion pour deux raisons opposées.

Comparons les deux lésions de la @fig-sg-irm à la substance blanche, avec TE = 80 ms et
$b = 1000$ s/mm². Le simulateur donne à la substance blanche une densité de protons de 0,70 et un
$T_2$ de 80 ms, à l'AVC 0,72 et 90 ms, à l'œdème 0,90 et 220 ms. On calcule d'abord la lampe, le
rapport des $S_0$,

$$
\begin{aligned}
\text{AVC} &: \quad \frac{0{,}72\, e^{-80/90}}{0{,}70\, e^{-80/80}} = \frac{0{,}72 \times 0{,}411}{0{,}70 \times 0{,}368} = \frac{0{,}296}{0{,}258} = 1{,}15 \\
\text{Œdème} &: \quad \frac{0{,}90\, e^{-80/220}}{0{,}70\, e^{-80/80}} = \frac{0{,}90 \times 0{,}695}{0{,}258} = \frac{0{,}626}{0{,}258} = 2{,}43
\end{aligned}
$$

puis la vitre, le rapport des facteurs de diffusion,

$$
\begin{aligned}
\text{AVC} &: \quad \frac{e^{-0{,}40}}{e^{-0{,}70}} = e^{0{,}30} = 1{,}35 \\
\text{Œdème} &: \quad \frac{e^{-1{,}10}}{e^{-0{,}70}} = e^{-0{,}40} = 0{,}67
\end{aligned}
$$

Le signal de diffusion est le produit des deux, $1{,}15 \times 1{,}35 = 1{,}55$ pour l'AVC et
$2{,}43 \times 0{,}67 = 1{,}63$ pour l'œdème. Le tableau résume ce calcul.

| | AVC aigu | Œdème vasogénique |
|---|---|---|
| $T_2$ | 90 ms, presque normal | 220 ms, très allongé |
| $D$ | 0,40, réduit | 1,1, augmenté |
| La lampe, $S_0$ par rapport à la substance blanche | 1,15 | 2,43 |
| La vitre, $e^{-bD}$ par rapport à la substance blanche | 1,35 | 0,67 |
| Signal de diffusion par rapport à la substance blanche | 1,55 | 1,63 |
| Sur la carte d'ADC | sombre | clair |

L'œdème est une lampe très puissante derrière une vitre plus sombre. La diffusion rapide lui fait
bien perdre un tiers de son signal par rapport à la substance blanche, mais son $T_2$ très long lui
en avait donné presque deux fois et demie plus au départ. Les radiologues appellent cela l'effet
$T_2$ résiduel, ou T2 shine-through. C'est la réponse à la question de l'introduction.

:::{iframe} /figures/lampe-vitre.html
:label: fig-sg-lampe
:class: fig-lampe-vitre
:width: 100%
:title: La lampe et la vitre
:placeholder: ../img/placeholders/lampe-vitre.png

L'effet $T_2$ résiduel. Pour la substance blanche, l'AVC aigu et l'œdème vasogénique, la lampe
$S_0 = \text{DP}\,e^{-\text{TE}/T_2}$, la vitre $e^{-bD}$, et ce que montrent l'image de diffusion
et la carte d'ADC. En bas à gauche, les trois facteurs et l'ADC rapportés à la substance blanche. En
bas à droite, le rapport du signal de diffusion à celui de la substance blanche en fonction de $b$,
en trait plein, et celui de la carte d'ADC, en tirets.
*Source : figure interactive `figures/lampe-vitre.html`.*
:::

Le bouton « ① Le calcul du texte » de la @fig-sg-lampe reprend le tableau, lampe, vitre et produit
pour les deux lésions. Sur l'image de diffusion, les deux lésions sont presque aussi blanches l'une
que l'autre, alors que sur la carte d'ADC elles sont opposées. Avec « ③ TE plus long », la lampe de
l'œdème grossit encore, et le piège s'aggrave. Avec « ④ b plus fort », la vitre de l'œdème
s'assombrit plus vite que sa lampe ne brille, et il passe sous la substance blanche au-delà de
$b = 2200$ s/mm² environ. Monter $b$ réduit donc l'effet $T_2$ résiduel, mais seule la carte d'ADC
le supprime.

(sec-sg-ajustement)=
## Ajustement des données

### Deux images suffisent

Pour connaître la teinte d'une vitre, il suffit de regarder la lampe avec et sans la vitre, et de
faire le rapport. On acquiert de même deux images au même TE, l'une à $b = 0$ et l'autre à
$b > 0$. Le calcul tient en trois lignes.

1. D'après l'équation {eq}`eq-sg-complet`, un même voxel donne $S(0) = S_0$ et $S(b) = S_0\,e^{-bD}$.
2. Dans le rapport, $S_0$ disparaît, et avec lui la densité de protons et $T_2$,
   $S(0)/S(b) = 1/e^{-bD} = e^{bD}$.
3. Le logarithme défait l'exponentielle, $\ln\big(S(0)/S(b)\big) = bD$, et il reste à diviser
   par $b$.

```{math}
:label: eq-sg-adc2
\boxed{\;\text{ADC} = \frac{1}{b}\,\ln\frac{S(0)}{S(b)}\;}
```

On applique cette formule à chaque voxel, et la carte est faite. Prenons un voxel qui vaut 1000 à
$b = 0$ et 497 à $b = 1000$ s/mm². Le rapport vaut $1000/497 = 2{,}012$, son logarithme
$\ln 2{,}012 = 0{,}699$, et
$\text{ADC} = 0{,}699/1000\ \text{s/mm}^2 = 0{,}70\times10^{-3}$ mm²/s. C'est de la substance
blanche.

On appelle ce résultat le coefficient de diffusion apparent, ou ADC. Il est apparent, car dans un
tissu il dépend un peu de la séquence qui le mesure ([chapitre 4](#sec-r-dt)). Une diffusion
réduite donne donc un signal fort sur l'image de diffusion et une valeur faible sur la carte
d'ADC. Les radiologues lisent toujours les deux ensemble.

### Avec plus de deux valeurs de b

Si l'on dispose de plusieurs valeurs de $b$, on prend le logarithme de l'équation
{eq}`eq-sg-complet`. Le logarithme d'un produit est la somme des logarithmes, et
$\ln e^{-bD} = -bD$, donc

```{math}
:label: eq-sg-fit
\ln S(b) = \ln S_0 - b\,D
```

Le logarithme du signal est une droite en fonction de $b$, qui part de $\ln S_0$ et descend avec
une pente $-D$. Il suffit d'ajuster une droite par moindres carrés, ce que fait la
@fig-sg-ajustement.

:::{iframe} /figures/ajustement-adc.html
:label: fig-sg-ajustement
:class: fig-ajustement-adc
:width: 100%
:title: Ajuster l'ADC dans un voxel
:placeholder: ../img/placeholders/ajustement-adc.png

À gauche, un voxel. Le trait noir est la décroissance vraie, les points bleus les mesures bruitées
et la droite rouge l'ajustement. « Nouveau tirage » refait la mesure avec un autre bruit. À droite,
l'incertitude relative sur $D$ selon le $b$ choisi, et le point bleu est l'écart-type observé sur
3000 mesures simulées. *Source : figure interactive `figures/ajustement-adc.html`.*
:::

### Avec quelle précision ?

Mesurer l'ADC avec deux images, c'est un peu comme mesurer la pente d'un chemin avec deux piquets,
en lisant leur hauteur sur une règle qui tremble. Si les piquets sont trop proches, la différence de
hauteur est petite, et la moindre erreur de lecture fausse la pente. S'ils sont trop loin, le
second est dans le brouillard, et on lit mal sa hauteur. Entre les deux, il existe une distance
idéale. Ici, les piquets sont les deux images, leur distance est $b$, et le brouillard est le bruit
de l'image à fort $b$, dont le signal est devenu faible.

Chaque image contient du bruit, d'écart-type $\sigma$. On note $\text{SNR} = S_0/\sigma$ le rapport
signal sur bruit de l'image à $b = 0$. On propage ce bruit dans l'équation {eq}`eq-sg-adc2` en
quatre étapes.

1. Une petite erreur $dS$ sur un signal $S$ change $\ln S$ de $dS/S$, puisque la dérivée de $\ln S$
   vaut $1/S$. C'est l'erreur relative qui compte.
2. L'ADC vaut $\big[\ln S(0) - \ln S(b)\big]/b$. Chaque logarithme porte une erreur
   d'écart-type $\sigma/S$. Les deux images ont des bruits indépendants, et leurs variances
   s'additionnent,

   $$
   \sigma_{\text{ADC}}^2 = \frac{1}{b^2}\Big[\frac{\sigma^2}{S(0)^2} + \frac{\sigma^2}{S(b)^2}\Big] .
   $$

3. On remplace $S(0) = S_0$ et $S(b) = S_0\,e^{-bD}$, donc $1/S(b)^2 = e^{2bD}/S_0^2$, et

   $$
   \sigma_{\text{ADC}}^2 = \frac{\sigma^2}{b^2\,S_0^2}\,\big[1 + e^{\,2bD}\big] .
   $$

4. On prend la racine, on divise par $D$, et on fait apparaître le SNR,

```{math}
:label: eq-sg-sigma
\frac{\sigma_{D}}{D} = \frac{1}{\text{SNR}}\;\frac{\sqrt{1 + e^{\,2bD}}}{b\,D}
```

Avec $\text{SNR} = 30$ et $D = 0{,}8\times10^{-3}$ mm²/s, comparons trois valeurs de $b$.

| $b$ (s/mm²) | $bD$ | $\sqrt{1 + e^{2bD}}$ | $\sigma_D/D$ |
|---|---|---|---|
| 200 | 0,16 | $\sqrt{1 + 1{,}38} = 1{,}54$ | $1{,}54/(0{,}16 \times 30) = 32$ % |
| 1000 | 0,80 | $\sqrt{1 + 4{,}95} = 2{,}44$ | $2{,}44/(0{,}80 \times 30) = 10$ % |
| 4000 | 3,2 | $\sqrt{1 + 602} = 24{,}6$ | $24{,}6/(3{,}2 \times 30) = 26$ % |

Les piquets trop proches donnent 32 % d'erreur, les piquets dans le brouillard 26 %, et le bon
écart 10 %. On trouve le meilleur $b$ en cherchant le minimum de $f(x) = \sqrt{1 + e^{2x}}/x$, avec
$x = bD$. Il est plus simple de chercher celui de son logarithme,
$\ln f = \tfrac12\ln(1 + e^{2x}) - \ln x$, dont la dérivée doit s'annuler,

$$
\frac{e^{2x}}{1 + e^{2x}} - \frac{1}{x} = 0
\quad\Longleftrightarrow\quad x\,e^{2x} = 1 + e^{2x}
\quad\Longleftrightarrow\quad x = 1 + e^{-2x} .
$$

La deuxième forme s'obtient en multipliant par $x(1 + e^{2x})$, la troisième en divisant par
$e^{2x}$. On la résout en remplaçant $x$ par $1 + e^{-2x}$ jusqu'à ce que plus rien ne bouge. En
partant de $x = 1$, on trouve successivement $1{,}135$, $1{,}103$, $1{,}110$ puis $1{,}109$. Au
minimum, $f = \sqrt{1 + e^{2{,}22}}/1{,}11 = \sqrt{10{,}2}/1{,}11 = 2{,}9$. Donc

```{math}
:label: eq-sg-bopt
b_{\text{opt}} \approx \frac{1{,}11}{D}, \qquad \left.\frac{\sigma_D}{D}\right|_{\min} \approx \frac{2{,}9}{\text{SNR}}
```

Pour le cerveau, avec $D$ entre 0,70 et $0{,}85\times10^{-3}$ mm²/s, on trouve $b_{\text{opt}}$
entre $1{,}11/0{,}85\times10^{-3} = 1300$ et $1{,}11/0{,}70\times10^{-3} = 1600$ s/mm². La valeur
clinique de 1000 s/mm² n'en est pas loin, d'autant que le minimum est très plat. Avec un SNR de 30,
il ne faut pas espérer mieux que $2{,}9/30 = 10$ % d'incertitude par voxel à partir de deux images
{cite:p}`jones1999`. Pour le vérifier dans la @fig-sg-ajustement, réglez $D = 0{,}8$ et SNR = 30,
puis faites varier le $b$ le plus fort de 200 à 4000. Le point bleu suit la courbe violette, sauf
tout à droite.

### Le plancher de bruit

Ce « sauf tout à droite » a une explication. Un micro posé dans une pièce silencieuse n'affiche
jamais zéro, car il entend son propre souffle. Une image de module fait pareil. Le bruit s'ajoute
aux deux composantes de l'aimantation, et le module, qui ne peut pas être négatif, affiche toujours
une valeur positive. Là où le vrai signal est nul, il vaut en moyenne
$\sqrt{\pi/2}\,\sigma \approx 1{,}25\,\sigma$ ([annexe D](#sec-b-rice)). C'est le plancher de bruit,
la ligne pointillée de la @fig-sg-ajustement. Quand le signal à fort $b$ descend jusqu'à ce
plancher, il est surestimé, la pente paraît plus douce qu'elle n'est, et $D$ est sous-estimé. C'est
un biais, et répéter la mesure ne le fait pas disparaître.

Réglez $D = 3{,}0$ (le LCR), SNR = 20 et $b = 3000$. La moyenne des 3000 tirages ne vaut plus
qu'environ 1,0, trois fois moins que la vraie valeur. Le même biais se voit dans la @fig-sg-irm avec le bouton « ④ b trop fort », où le LCR
s'assombrit sur la carte d'ADC. En pratique, on garde le signal le plus faible au moins trois fois
au-dessus du plancher, soit $S(b) \ge 3 \times 1{,}25\,\sigma \approx 4\,\sigma$. Avec
$S(b) = S_0\,e^{-bD_{\max}}$ et $S_0 = \text{SNR}\times\sigma$, cela donne
$e^{-b\,D_{\max}} \ge 4/\text{SNR}$, où $D_{\max}$ est la diffusion du tissu le plus rapide qu'on
veut mesurer. Avec un SNR de 25, il faut $e^{-3{,}0\,b/1000} \ge 0{,}16$ pour le LCR, donc
$b \le 1000 \times \ln(6{,}25)/3{,}0 = 610$ s/mm². C'est pour cela que le LCR paraît souvent moins
rapide qu'il ne l'est sur les cartes cliniques acquises à $b = 1000$ s/mm².

(sec-sg-pieges)=
## Avantages et pièges

La carte d'ADC a de vraies qualités. C'est une grandeur physique, en mm²/s, que l'on peut comparer
d'un patient à l'autre et d'une machine à l'autre. Elle ne dépend ni de $T_2$, ni de la densité de
protons, ni de la sensibilité de l'antenne. Deux images suffisent à la calculer, avec un modèle à
deux paramètres seulement. Mais

- **une lésion blanche sur l'image de diffusion n'a pas forcément une diffusion réduite**. Une
  lampe puissante, un $T_2$ long, peut lui donner ce signal, et seule la carte d'ADC tranche ;
- **le plancher de bruit fait sous-estimer les grands ADC**, comme celui du LCR, dès que $b$ est
  trop fort pour le SNR disponible ;
- **les valeurs de $b$ affichées supposent des gradients parfaitement calibrés**. Comme $b$ varie
  comme $G^2$, une erreur de 2 % sur $G$ en donne $1{,}02^2 - 1 = 4$ % sur $b$, donc sur l'ADC ;
- **les deux images doivent se superposer exactement**. Un mouvement du patient, ou les
  distorsions dues aux courants de Foucault, qui changent avec $b$, faussent le rapport sur les
  bords des structures ;
- **l'ADC dépend de la direction du gradient** dans la substance blanche
  ([chapitre 3](#sec-tn-intro)), et du temps de diffusion dans tous les tissus
  ([chapitre 4](#sec-r-dt)).

## Résumé

| Ce que l'on écrit | Ce que cela veut dire |
|---|---|
| $\langle\Delta x^2\rangle = 2Dt$ | les molécules s'éloignent comme $\sqrt t$, en cloche |
| $\langle e^{i\varphi}\rangle = e^{-\langle\varphi^2\rangle/2}$ | des angles dispersés donnent un signal plus faible, sans tourner |
| $b = \int q(t)^2\,dt = \gamma^2G^2\delta^2(\Delta - \delta/3)$ | la pondération, fixée par la séquence |
| $S = \text{DP}\,e^{-\text{TE}/T_2}\,e^{-bD}$ | l'image de diffusion reste pondérée en $T_2$ |
| $\text{ADC} = \ln\big(S(0)/S(b)\big)/b$ | le rapport de deux images élimine $T_2$ |
| $b_{\text{opt}} \approx 1{,}11/D$ | le meilleur compromis entre contraste et bruit |

L'image de diffusion mélange la lampe et la vitre. La carte d'ADC ne garde que la vitre, à condition
que $b$ ne soit ni trop faible, ni trop fort pour le bruit.

## Exercice

**Exercice 2 — Deux lésions blanches**

Un patient présente deux lésions de la substance blanche, A et B. Elles sont toutes les deux
blanches sur l'image de diffusion à $b = 1000$ s/mm², acquise avec TE = 80 ms. L'une est un AVC
aigu, l'autre un œdème vasogénique.

a. Avant de mesurer quoi que ce soit, dites si l'image de diffusion seule permet de savoir laquelle
est l'AVC.

b. Dans la @fig-sg-ex, cliquez au centre de chaque lésion pour y placer une région d'intérêt, et
calculez leur ADC avec l'équation {eq}`eq-sg-adc2`.

c. Laquelle est l'AVC ? Mesurez aussi la substance blanche, et expliquez pourquoi l'autre lésion
est blanche quand même.

:::{iframe} /figures/ex-deux-lesions.html
:label: fig-sg-ex
:class: fig-ex-deux-lesions
:width: 100%
:title: Deux lésions blanches
:placeholder: ../img/placeholders/ex-deux-lesions.png

Exercice 2. Le cerveau simulé avec deux lésions, à $b = 0$ et à $b = 1000$ s/mm². Un clic place
une région d'intérêt et affiche son signal moyen sur les deux images. La carte d'ADC reste cachée
jusqu'à la conclusion. « Nouveau patient » tire un autre cas pour s'entraîner.
*Source : figure interactive `figures/ex-deux-lesions.html`.*
:::

:::{dropdown} Solution
a. Non. Une lésion peut être blanche à $b = 1000$ parce que l'eau y diffuse peu, une vitre claire,
ou parce que son $T_2$ long lui donnait déjà beaucoup de signal à $b = 0$, une lampe puissante. Il
faut l'image à $b = 0$ pour trancher.

b. Au centre de A, $S(0) \approx 1253$ et $S(1000) \approx 417$. Le rapport vaut
$1253/417 = 3{,}00$, son logarithme $\ln 3{,}00 = 1{,}10$, et
$\text{ADC} = 1{,}10/1000 = 1{,}10\times10^{-3}$ mm²/s. Au centre de B, $S(0) \approx 593$ et
$S(1000) \approx 395$. Le rapport vaut $1{,}50$, son logarithme $0{,}41$, et
$\text{ADC} \approx 0{,}41\times10^{-3}$ mm²/s.

c. Dans la substance blanche, par exemple en (60, 60), juste au-dessus de A, $S(0) \approx 515$ et
$S(1000) \approx 252$, soit un ADC de $\ln(515/252) = 0{,}71\times10^{-3}$ mm²/s. B, dont la
diffusion est réduite, est l'AVC. A est l'œdème. La lampe de A est $1253/515 = 2{,}4$ fois plus
puissante que celle de la substance blanche, à cause de son $T_2$ très long. Sa vitre est plus sombre, $e^{-1{,}10}/e^{-0{,}70} = 0{,}67$,
mais pas assez pour compenser, et A reste $2{,}4 \times 0{,}67 = 1{,}6$ fois plus brillante que la
substance blanche à $b = 1000$. C'est l'effet $T_2$ résiduel.
:::
