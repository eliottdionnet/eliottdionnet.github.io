---
title: Le tenseur de diffusion
short_title: 3. Le tenseur
description: Chapitre 3 du livre. Dans la substance blanche, le signal de diffusion dépend de la direction du gradient. Diffusivités le long et en travers des fibres, tenseur de diffusion, six directions au minimum, diffusivité moyenne et anisotropie fractionnelle, avec chaque calcul détaillé, les cartes en couleur et un exercice interactif.
numbering:
  heading_2: true
  figure:
    enumerator: "3.%s"
  equation:
    enumerator: "3.%s"
---

(sec-tn-intro)=
## Introduction

> Pourquoi la même substance blanche paraît-elle claire ou sombre selon la direction du gradient ?

Jusqu'ici, le gradient de diffusion avait bien une direction, mais elle ne jouait aucun rôle. C'est
vrai dans le LCR, à peu près vrai dans la substance grise, et franchement faux dans la substance
blanche.

:::{iframe} /figures/dti-fantome.html
:label: fig-tn-fantome
:class: fig-dti-fantome
:width: 100%
:title: L'imagerie du tenseur de diffusion sur un fantôme
:placeholder: ../img/placeholders/dti-fantome.png

Un fantôme synthétique. Le disque central est du LCR, le fond de la substance grise. L'anneau est
fait de fibres qui tournent autour du centre, et les deux pastilles latérales de fibres
perpendiculaires à l'image. À gauche, l'image de diffusion pour la direction de gradient choisie.
Les trois autres cartes sont calculées à partir d'une image à $b = 0$ et de six directions.
*Source : figure interactive `figures/dti-fantome.html`.*
:::

Regardez l'image de gauche de la @fig-tn-fantome et changez la direction du gradient. Avec un
gradient selon $x$, l'anneau est sombre en haut et en bas, là où les fibres sont horizontales, et
clair sur les côtés, là où elles sont verticales. Avec un gradient selon $y$, c'est l'inverse. Selon
$z$, l'anneau devient clair partout, et ce sont les deux pastilles qui s'assombrissent. Le disque de
LCR et le fond, eux, ne changent pas.

Le signal baisse donc le plus quand le gradient est parallèle aux fibres. Pensez à un paquet de
pailles. De l'eau versée dedans file le long des pailles, mais ne peut pas les traverser. Un
faisceau de fibres de la substance blanche est un paquet de pailles microscopiques. Chaque axone
est un tube d'environ un micromètre de diamètre, entouré d'une gaine de myéline. L'eau y circule
facilement le long de l'axe, et se cogne aux membranes dès qu'elle part en travers. On dit que la
diffusion est anisotrope {cite:p}`pierpaoli1996`. Ce chapitre décrit cette anisotropie avec un
seul objet, le tenseur de diffusion, en faisant chaque calcul, et en tire deux cartes, la
diffusivité moyenne et l'anisotropie fractionnelle.

(sec-tn-modele)=
## Modélisation du signal

### Deux diffusivités pour un faisceau de fibres

Un faisceau de fibres parallèles se décrit avec deux nombres, la diffusivité $\lambda_\parallel$
le long des fibres et la diffusivité $\lambda_\perp$ en travers. Dans le corps calleux, on trouve
$\lambda_\parallel \approx 1{,}7$ et $\lambda_\perp \approx 0{,}3$, en $10^{-3}$ mm²/s.

La séquence ne mesure que le déplacement le long du gradient (équation {eq}`eq-sq-dephasage`).
Elle fait comme un radar de police, qui ne mesure que la vitesse dans sa propre direction. Une
voiture qui roule en travers de son faisceau passe inaperçue. Calculons ce que mesure ce radar
quand le gradient fait un angle $\theta$ avec les fibres.

1. On sépare le déplacement d'une molécule en une partie $\Delta u$ le long des fibres et une
   partie $\Delta v$ en travers, dans le plan qui contient le gradient. Les deux sont
   indépendantes, de moyenne nulle, et d'après la loi d'Einstein (équation {eq}`eq-sg-einstein`)
   $\langle\Delta u^2\rangle = 2\lambda_\parallel t$ et $\langle\Delta v^2\rangle = 2\lambda_\perp t$.
2. Le gradient ne voit que la projection du déplacement sur sa direction,

   $$
   \Delta x = \Delta u\cos\theta + \Delta v\sin\theta .
   $$

3. On élève au carré,

   $$
   \Delta x^2 = \Delta u^2\cos^2\theta + 2\,\Delta u\,\Delta v\,\cos\theta\sin\theta + \Delta v^2\sin^2\theta .
   $$

4. On fait la moyenne. Le produit croisé $\Delta u\,\Delta v$ disparaît, car les deux déplacements
   sont indépendants, comme les pas du promeneur au chapitre 2. Il reste

   $$
   \langle\Delta x^2\rangle = 2\lambda_\parallel t\cos^2\theta + 2\lambda_\perp t\sin^2\theta .
   $$

5. C'est encore une loi d'Einstein, $\langle\Delta x^2\rangle = 2\,\text{ADC}\,t$, avec le
   coefficient

```{math}
:label: eq-tn-adc-dir
\text{ADC}(\theta) = \lambda_\parallel \cos^2\theta + \lambda_\perp \sin^2\theta
```

Pour le corps calleux, on trouve $\text{ADC} = 1{,}7$ avec un gradient parallèle aux fibres
($\cos^2 0 = 1$), $0{,}3$ avec un gradient perpendiculaire ($\sin^2 90° = 1$), et
$(1{,}7 + 0{,}3)/2 = 1{,}0$ à 45°, où $\cos^2\theta = \sin^2\theta = 1/2$. À $b = 1000$ s/mm², il
reste $e^{-1{,}7} = 0{,}18$, $e^{-0{,}3} = 0{,}74$ et $e^{-1{,}0} = 0{,}37$ du signal.

:::{iframe} /figures/tenseur.html
:label: fig-tn-tenseur
:class: fig-tenseur
:width: 100%
:title: Le tenseur de diffusion d'un voxel
:placeholder: ../img/placeholders/tenseur.png

Un voxel dont les fibres sont alignées sur $x$. À gauche, l'ellipsoïde de diffusion, la flèche du
gradient et, en rouge, l'ADC mesuré pour chaque direction du plan. À droite, le signal en fonction
de l'angle entre le gradient et les fibres. *Source : figure interactive `figures/tenseur.html`.*
:::

Dans la @fig-tn-tenseur, faites tourner le gradient de 0 à 90° pour le corps calleux, à
$b = 1000$ s/mm². Le signal passe de 0,18 à 0,74, soit un facteur quatre, en suivant la courbe de
l'équation {eq}`eq-tn-adc-dir`. Avec le LCR, la courbe est parfaitement plate, car
$\lambda_\parallel = \lambda_\perp$ et $\cos^2\theta + \sin^2\theta = 1$.

### Le tenseur

Dans un voxel quelconque, on ne connaît pas à l'avance la direction des fibres. On repart donc des
axes de la machine, $x$, $y$ et $z$, et on refait le même calcul pour un gradient de direction
quelconque $\hat{\mathbf{g}} = (g_x, g_y, g_z)$, de longueur 1.

1. Le déplacement d'une molécule a trois composantes, $\Delta x$, $\Delta y$ et $\Delta z$. Le
   gradient ne voit que sa projection, $g_x\,\Delta x + g_y\,\Delta y + g_z\,\Delta z$.
2. On élève au carré et on fait la moyenne. On obtient les trois carrés, et cette fois trois
   produits croisés,

   $$
   \begin{aligned}
   &\big\langle (g_x\Delta x + g_y\Delta y + g_z\Delta z)^2 \big\rangle \\
   &\quad = g_x^2\langle\Delta x^2\rangle + g_y^2\langle\Delta y^2\rangle + g_z^2\langle\Delta z^2\rangle \\
   &\qquad + 2g_xg_y\langle\Delta x\Delta y\rangle + 2g_xg_z\langle\Delta x\Delta z\rangle + 2g_yg_z\langle\Delta y\Delta z\rangle .
   \end{aligned}
   $$

3. Les produits croisés ne disparaissent plus. Si les fibres sont en diagonale entre $x$ et $y$,
   une molécule qui file le long des fibres avance à la fois selon $x$ et selon $y$. Les deux
   déplacements vont ensemble, et leur produit est en moyenne positif.
4. On divise chaque moyenne par $2t$, comme dans la loi d'Einstein. On pose
   $D_{xx} = \langle\Delta x^2\rangle/2t$, $D_{xy} = \langle\Delta x\,\Delta y\rangle/2t$, et ainsi
   de suite. On range ces six nombres dans un tableau symétrique, le tenseur de diffusion,
   introduit en IRM par Basser au début des années 1990 {cite:p}`basser1994`,

```{math}
:label: eq-tn-tenseur
\mathbf{D} = \begin{pmatrix} D_{xx} & D_{xy} & D_{xz} \\ D_{xy} & D_{yy} & D_{yz} \\ D_{xz} & D_{yz} & D_{zz} \end{pmatrix}
```

Le tenseur n'est donc rien d'autre que le tableau des variances et des covariances des
déplacements, divisées par $2t$. L'ADC mesuré dans la direction $\hat{\mathbf{g}}$ s'en déduit, et
le signal avec,

```{math}
:label: eq-tn-signal
\begin{gathered}
\boxed{\;S = S_0\; e^{-b\;\hat{\mathbf{g}}^{T}\mathbf{D}\,\hat{\mathbf{g}}}\;} \\[6pt]
\begin{aligned}
\hat{\mathbf{g}}^{T}\mathbf{D}\,\hat{\mathbf{g}} &= D_{xx}g_x^2 + D_{yy}g_y^2 + D_{zz}g_z^2 \\
&\quad + 2D_{xy}g_xg_y + 2D_{xz}g_xg_z + 2D_{yz}g_yg_z
\end{aligned}
\end{gathered}
```

$D_{xx}$ n'est rien d'autre que l'ADC mesuré avec un gradient selon $x$. Les termes hors de la
diagonale disent si les déplacements selon deux axes vont ensemble.

Vérifions sur deux cas. Si les fibres sont alignées sur $x$, $D_{xx} = \lambda_\parallel$,
$D_{yy} = D_{zz} = \lambda_\perp$, et les covariances sont nulles. Avec un gradient
$\hat{\mathbf{g}} = (\cos\theta, \sin\theta, 0)$, l'équation {eq}`eq-tn-signal` donne
$\lambda_\parallel\cos^2\theta + \lambda_\perp\sin^2\theta$, et on retrouve l'équation
{eq}`eq-tn-adc-dir`.

Tournons maintenant les mêmes fibres de 45° dans le plan $(x, y)$. Le déplacement le long des
fibres, $\Delta u$, et celui en travers, $\Delta v$, se projettent sur les axes de la machine,
$\Delta x = (\Delta u - \Delta v)/\sqrt2$ et $\Delta y = (\Delta u + \Delta v)/\sqrt2$. On calcule
les moyennes, en se rappelant que $\langle\Delta u\,\Delta v\rangle = 0$,

$$
\begin{aligned}
D_{xx} &= \frac{\langle\Delta x^2\rangle}{2t} = \frac{\langle\Delta u^2\rangle + \langle\Delta v^2\rangle}{2 \times 2t} = \frac{\lambda_\parallel + \lambda_\perp}{2} = \frac{1{,}7 + 0{,}3}{2} = 1{,}0 \\
D_{yy} &= \frac{\langle\Delta y^2\rangle}{2t} = \frac{\lambda_\parallel + \lambda_\perp}{2} = 1{,}0 \\
D_{xy} &= \frac{\langle\Delta x\,\Delta y\rangle}{2t} = \frac{\langle\Delta u^2\rangle - \langle\Delta v^2\rangle}{2 \times 2t} = \frac{\lambda_\parallel - \lambda_\perp}{2} = \frac{1{,}7 - 0{,}3}{2} = 0{,}7
\end{aligned}
$$

Selon $x$ comme selon $y$, l'ADC vaut 1,0, et on ne voit rien de l'anisotropie. Elle est tout
entière dans la covariance $D_{xy} = 0{,}7$, qui dit que les déplacements selon $x$ et selon $y$
vont ensemble.

Tout tenseur symétrique possède trois directions perpendiculaires, ses axes propres, dans
lesquelles les covariances sont nulles. Pour un faisceau, ce sont la direction des fibres et deux
directions en travers. Les diffusivités le long de ces axes sont les valeurs propres
$\lambda_1 \ge \lambda_2 \ge \lambda_3$. La direction associée à $\lambda_1$, celle où l'eau
diffuse le plus vite, est prise comme direction des fibres. Pour se représenter le tout, déposez
une goutte d'encre sur une feuille de papier, et elle s'étale en rond. Déposez-la sur un tissu, et
elle s'allonge le long des fils. L'ellipsoïde de diffusion est la forme de cette tache au bout d'un
temps donné, avec des demi-axes proportionnels à $\sqrt{\lambda_i}$. C'est la surface bleue de la
@fig-tn-tenseur, ronde dans le LCR et allongée en cigare dans un faisceau de fibres.

### Deux nombres qui ne dépendent pas de l'orientation

Les six éléments du tenseur changent quand le patient tourne la tête dans la machine, comme on
vient de le voir en tournant les fibres de 45°. Pour résumer le tenseur, on utilise donc deux
grandeurs qui, elles, ne changent pas, la taille de la tache et sa forme.

```{math}
:label: eq-tn-md
\text{MD} = \frac{\lambda_1 + \lambda_2 + \lambda_3}{3} = \frac{D_{xx} + D_{yy} + D_{zz}}{3}
```

```{math}
:label: eq-tn-fa
\text{FA} = \sqrt{\frac{3}{2}}\;
\frac{\sqrt{(\lambda_1 - \text{MD})^2 + (\lambda_2 - \text{MD})^2 + (\lambda_3 - \text{MD})^2}}
{\sqrt{\lambda_1^2 + \lambda_2^2 + \lambda_3^2}}
```

La diffusivité moyenne MD mesure la taille de la tache. C'est l'ADC moyenné sur toutes les
directions. La seconde égalité de l'équation {eq}`eq-tn-md` se démontre en une ligne. La somme
$D_{xx} + D_{yy} + D_{zz}$ vaut $\langle\Delta x^2 + \Delta y^2 + \Delta z^2\rangle/2t$, la
distance parcourue au carré, divisée par $2t$. Une distance ne dépend pas des axes avec lesquels on
la mesure. On peut donc la calculer dans les axes des fibres, où elle vaut
$\lambda_1 + \lambda_2 + \lambda_3$. Dans l'exemple des fibres à 45°,
$1{,}0 + 1{,}0 + 0{,}3 = 2{,}3 = 1{,}7 + 0{,}3 + 0{,}3$. Trois directions perpendiculaires suffisent
donc pour obtenir la MD, et c'est ainsi que les protocoles cliniques produisent une carte d'ADC qui
ne dépend pas de l'orientation des fibres.

L'anisotropie fractionnelle FA mesure la forme de la tache. C'est l'écart des trois valeurs
propres à leur moyenne, rapporté à leur grandeur, et le facteur $\sqrt{3/2}$ la fait varier de 0
pour une sphère à 1 pour une aiguille infiniment fine. Faisons le calcul pour le corps calleux.
On calcule d'abord MD, puis les écarts à MD, $1{,}7 - 0{,}77 = 0{,}93$ pour la première valeur
propre et $0{,}3 - 0{,}77 = -0{,}47$ pour les deux autres. On additionne leurs carrés, puis ceux
des valeurs propres, et on assemble,

$$
\begin{aligned}
\text{MD} &= (1{,}7 + 0{,}3 + 0{,}3)/3 = 0{,}77 \\
\textstyle\sum_i (\lambda_i - \text{MD})^2 &= 0{,}93^2 + 0{,}47^2 + 0{,}47^2 = 0{,}87 + 0{,}22 + 0{,}22 = 1{,}31 \\
\textstyle\sum_i \lambda_i^2 &= 1{,}7^2 + 0{,}3^2 + 0{,}3^2 = 2{,}89 + 0{,}09 + 0{,}09 = 3{,}07 \\
\text{FA} &= \sqrt{1{,}5 \times 1{,}31 / 3{,}07} = \sqrt{0{,}64} = 0{,}80
\end{aligned}
$$

Le même calcul donne les autres lignes du tableau.

| Tissu | $\lambda_1$, $\lambda_2$, $\lambda_3$ | MD | FA |
|---|---|---|---|
| LCR | 3,0 · 3,0 · 3,0 | 3,0 | 0 |
| Substance grise | 0,9 · 0,8 · 0,8 | 0,83 | 0,07 |
| Corps calleux | 1,7 · 0,3 · 0,3 | 0,77 | 0,80 |

La substance grise et le corps calleux ont presque la même diffusivité moyenne. C'est pour cela que
le cerveau sain est si peu contrasté sur une carte d'ADC. Leurs FA, en revanche, diffèrent d'un
facteur dix. La tache a la même taille, mais pas du tout la même forme.

(sec-tn-ajustement)=
## Ajustement des données

### Six directions au minimum

Le tenseur a six inconnues, auxquelles s'ajoute $S_0$. Il faut donc au moins une image à $b = 0$ et
six images de diffusion, dans six directions qui ne soient pas toutes dans un même plan. Chaque
image donne un ADC par l'équation {eq}`eq-sg-adc2`, et chaque ADC donne une équation de la forme
{eq}`eq-tn-signal`. C'est un peu comme deviner la forme d'un objet caché en mesurant son étalement
dans quelques directions. Une seule mesure ne dit rien de la forme, et il en faut assez, bien
choisies.

Un choix classique utilise les six directions qui joignent le centre d'un cube au milieu de ses
arêtes, $(1, \pm1, 0)/\sqrt2$, $(1, 0, \pm1)/\sqrt2$ et $(0, 1, \pm1)/\sqrt2$, numérotées de 1 à 6
dans cet ordre. On note $A_k$ l'ADC mesuré dans la direction $k$, et on résout en quatre étapes.

1. Pour les directions 1 et 2, $g_x^2 = g_y^2 = 1/2$, $g_z = 0$ et $g_xg_y = \pm 1/2$. L'équation
   {eq}`eq-tn-signal` donne

   $$
   A_1 = \tfrac12(D_{xx} + D_{yy}) + D_{xy}, \qquad A_2 = \tfrac12(D_{xx} + D_{yy}) - D_{xy} .
   $$

2. Leur différence donne la covariance, $A_1 - A_2 = 2D_{xy}$, et leur somme
   $s_{xy} = A_1 + A_2 = D_{xx} + D_{yy}$.
3. Les paires (3, 4) et (5, 6) donnent de même $D_{xz}$ et $s_{xz} = D_{xx} + D_{zz}$, puis $D_{yz}$
   et $s_{yz} = D_{yy} + D_{zz}$.
4. Il reste trois sommes pour trois inconnues. Pour isoler $D_{xx}$, on ajoute les deux sommes qui
   le contiennent et on retire la troisième,

   $$
   \begin{aligned}
   s_{xy} + s_{xz} - s_{yz} &= (D_{xx} + D_{yy}) + (D_{xx} + D_{zz}) - (D_{yy} + D_{zz}) \\
   &= 2D_{xx} .
   \end{aligned}
   $$

   On fait de même pour $D_{yy}$ et $D_{zz}$.

```{math}
:label: eq-tn-six
\begin{aligned}
D_{xy} &= \tfrac12(A_1 - A_2), & D_{xx} &= \tfrac12(s_{xy} + s_{xz} - s_{yz}) \\
D_{xz} &= \tfrac12(A_3 - A_4), & D_{yy} &= \tfrac12(s_{xy} + s_{yz} - s_{xz}) \\
D_{yz} &= \tfrac12(A_5 - A_6), & D_{zz} &= \tfrac12(s_{xz} + s_{yz} - s_{xy})
\end{aligned}
```

En additionnant les trois dernières formules, on trouve $\text{MD} = (A_1 + \dots + A_6)/6$. La
diffusivité moyenne est simplement la moyenne des six ADC.

Appliquons ces formules aux fibres du corps calleux, d'abord alignées sur $x$. Les directions 1 à 4
font toutes 45° avec les fibres et donnent $A = 1{,}0$. Les directions 5 et 6 leur sont
perpendiculaires et donnent $A = 0{,}3$. Les trois différences sont nulles, donc les covariances
aussi. Les sommes valent $s_{xy} = 2{,}0$, $s_{xz} = 2{,}0$ et $s_{yz} = 0{,}6$, d'où
$D_{xx} = \tfrac12(2{,}0 + 2{,}0 - 0{,}6) = 1{,}7$ et $D_{yy} = D_{zz} = \tfrac12(2{,}0 + 0{,}6 - 2{,}0) = 0{,}3$.
On retrouve bien le faisceau.

Tournons maintenant les fibres de 45° dans le plan $(x, y)$. La direction 1 est parallèle aux
fibres, $A_1 = 1{,}7$, et la direction 2 perpendiculaire, $A_2 = 0{,}3$. Les directions 3 à 6 font
60° avec les fibres, car le produit scalaire de $(1, 1, 0)/\sqrt2$ et $(1, 0, 1)/\sqrt2$ vaut
$1/2 = \cos 60°$. Elles donnent
$A = 1{,}7 \times 0{,}25 + 0{,}3 \times 0{,}75 = 0{,}65$. Les formules donnent
$D_{xy} = \tfrac12(1{,}7 - 0{,}3) = 0{,}7$, puis $s_{xy} = 2{,}0$ et $s_{xz} = s_{yz} = 1{,}3$, d'où
$D_{xx} = D_{yy} = 1{,}0$ et $D_{zz} = 0{,}3$. C'est exactement le tenseur calculé plus haut à partir
des déplacements.

Trois directions ne suffisent pas. Selon $x$, $y$ et $z$, les fibres tournées de 45° donnent 1,0,
1,0 et 0,3. Un croisement de deux faisceaux, moitié selon $x$, moitié selon $y$, donne exactement
les mêmes trois nombres, car $(1{,}7 + 0{,}3)/2 = 1{,}0$ selon $x$ comme selon $y$. Les deux voxels
ont la même MD, 0,77, mais l'un contient un faisceau très ordonné et l'autre deux faisceaux
croisés. La direction 1 les sépare, car elle donne 1,7 pour le faisceau en diagonale et 1,0 pour le
croisement. En pratique, on acquiert plutôt une trentaine de directions et on ajuste le tenseur par
moindres carrés, ce qui réduit le bruit ([annexe C](#sec-f-intro)). On calcule ensuite les valeurs
propres de chaque voxel, puis MD et FA.

:::{iframe} /figures/croisement-fibres.html
:label: fig-tn-croisement
:class: fig-croisement-fibres
:width: 100%
:title: Un faisceau ou deux ?
:placeholder: ../img/placeholders/croisement-fibres.png

Deux voxels vus presque de dessus. À gauche, un seul faisceau tourné de 45° dans le plan $(x, y)$,
dont la tache est un cigare penché. À droite, deux faisceaux croisés à angle droit, dont le tenseur
moyen est une galette. La courbe rouge est l'ADC mesuré dans chaque direction du plan, et les points
noirs les directions que mesure la machine. En bas, les ADC des deux voxels côte à côte, avec en
dernier la direction choisie par le curseur.
*Source : figure interactive `figures/croisement-fibres.html`.*
:::

La @fig-tn-croisement montre ce piège. Avec « x, y et z », les barres des deux voxels sont
identiques deux à deux, et la FA calculée vaut 0,48 pour les deux, alors que celle du faisceau vaut
en réalité 0,80. Tournez le gradient vers 45°, et le faisceau donne 1,70 quand le croisement donne
1,00. Avec « les six directions », les directions 1 et 2 séparent les deux voxels, et chacun
retrouve sa vraie FA.

### Les cartes

La @fig-tn-fantome montre les trois cartes que produit l'imagerie du tenseur de diffusion (DTI). Sur
la carte de MD, l'anneau est presque invisible, alors que les images de diffusion le montraient très
contrasté. Les variations liées à la direction ont disparu. Sur la carte de FA, toutes les fibres
sont blanches quelle que soit leur orientation, y compris les deux pastilles perpendiculaires à
l'image. Sur la carte en couleur, la couleur code la direction principale, rouge pour
gauche-droite, vert pour haut-bas dans l'image, bleu pour la direction perpendiculaire, et la
luminosité vaut la FA. L'anneau passe ainsi du rouge au vert en faisant le tour. Dans un vrai
cerveau, cette convention fait apparaître le corps calleux en rouge, les faisceaux qui relient
l'avant et l'arrière en vert, et ceux qui descendent vers la moelle en bleu.

(sec-tn-pieges)=
## Avantages et pièges

Le tenseur résume en six nombres par voxel toute la diffusion gaussienne. Ses deux cartes, MD et
FA, ne dépendent pas de la façon dont le patient est placé dans la machine, et la direction
principale permet de suivre les faisceaux de fibres d'un voxel à l'autre. Mais

- **le bruit gonfle la FA**. Mesurez un cercle avec une règle qui tremble, et vous trouverez
  toujours un diamètre un peu plus grand dans une direction que dans l'autre. Le cercle paraîtra
  ovale, jamais plus rond qu'un cercle. Dans la @fig-tn-fantome, descendez le rapport signal sur
  bruit à 10. La FA de la substance grise, qui vaut 0,07 en réalité, dépasse alors 0,5. Comme la FA
  ne peut pas être négative, l'erreur va toujours dans le même sens. C'est un biais, cousin du
  plancher de bruit du [chapitre 2](#sec-sg-ajustement) ([annexe C](#sec-f-bruit)) ;
- **un voxel contient des milliers d'axones**. Deux paquets de pailles croisés ressemblent, vus de
  loin, à une galette. Pour le croisement de la section précédente, le tenseur moyen a pour valeurs
  propres 1,0, 1,0 et 0,3, et sa FA vaut 0,48, contre 0,80 pour chaque faisceau pris seul
  (@fig-tn-croisement). Une FA basse ne veut donc pas forcément dire des fibres abîmées ;
- **trois directions donnent la MD, mais pas la FA**, ni la direction des fibres ;
- **le tenseur suppose que les déplacements suivent une gaussienne**. Ce n'est qu'une approximation
  dans les tissus, où les membranes gênent la diffusion ([chapitre 4](#sec-r-compartiments)).

## Résumé

| Ce que l'on écrit | Ce que cela veut dire |
|---|---|
| $\text{ADC}(\theta) = \lambda_\parallel\cos^2\theta + \lambda_\perp\sin^2\theta$ | le gradient ne voit que la projection du déplacement |
| $\text{ADC} = \hat{\mathbf{g}}^T\mathbf{D}\,\hat{\mathbf{g}}$ | six nombres décrivent la diffusion dans toutes les directions |
| $\text{MD} = (\lambda_1 + \lambda_2 + \lambda_3)/3$ | la taille de la tache, trois directions suffisent |
| FA, de 0 à 1 | sa forme, ronde ou allongée, il faut au moins six directions |

Le tenseur est le tableau des variances et des covariances des déplacements. Ses covariances
portent la direction des fibres, et c'est pour elles qu'il faut plus de trois directions.

## Exercice

**Exercice 3 — Trouver les fibres**

Un voxel de substance blanche contient un faisceau de fibres dans le plan de l'image, dans une
direction inconnue. Vous pouvez mesurer l'ADC dans la direction de votre choix.

a. Un gradient selon $x$ et un gradient selon $y$ donnent le même ADC. Avant de toucher à la
@fig-tn-ex, dites ce que vous pouvez en conclure.

b. Mesurez dans d'autres directions et trouvez celle des fibres.

c. Selon $z$, l'ADC vaut 0,40. Calculez la FA du voxel avec l'équation {eq}`eq-tn-fa`.

:::{iframe} /figures/ex-directions-tenseur.html
:label: fig-tn-ex
:class: fig-ex-directions-tenseur
:width: 100%
:title: Trouver les fibres
:placeholder: ../img/placeholders/ex-directions-tenseur.png

Exercice 3. À gauche, le voxel vu de dessus, avec la flèche du gradient. Chaque mesure ajoute un
point à la distance ADC du centre, dans la direction du gradient. À droite, les mêmes mesures en
fonction de l'angle. Les fibres et la vraie courbe n'apparaissent qu'une fois la direction trouvée.
« Nouveau voxel » tire un autre cas pour s'entraîner.
*Source : figure interactive `figures/ex-directions-tenseur.html`.*
:::

:::{dropdown} Solution
a. On ne peut pas en conclure que le tissu est isotrope. Si les fibres font un angle $\theta_0$ avec $x$, l'équation
{eq}`eq-tn-adc-dir` donne
$\text{ADC}_x = \lambda_\parallel\cos^2\theta_0 + \lambda_\perp\sin^2\theta_0$ et
$\text{ADC}_y = \lambda_\parallel\sin^2\theta_0 + \lambda_\perp\cos^2\theta_0$. Leur différence vaut
$(\lambda_\parallel - \lambda_\perp)(\cos^2\theta_0 - \sin^2\theta_0)$. Elle est nulle si le tissu
est isotrope, mais aussi si $\cos^2\theta_0 = \sin^2\theta_0$, c'est-à-dire pour des fibres à 45°
ou à 135°. Les deux ADC valent alors $(\lambda_\parallel + \lambda_\perp)/2$, ici 0,95.

b. On mesure dans les deux diagonales. À 45°, l'ADC vaut 0,40, et à 135°, il vaut 1,50. Les fibres
sont dans la direction où l'eau diffuse le plus vite, à 135°.

c. Les valeurs propres sont 1,50, 0,40 et 0,40, donc $\text{MD} = 2{,}30/3 = 0{,}77$. Les écarts à
MD valent $0{,}733$, $-0{,}367$ et $-0{,}367$, et la somme de leurs carrés vaut
$0{,}538 + 0{,}134 + 0{,}134 = 0{,}807$. La somme des carrés des valeurs propres vaut
$2{,}25 + 0{,}16 + 0{,}16 = 2{,}57$. On trouve
$\text{FA} = \sqrt{1{,}5 \times 0{,}807 / 2{,}57} = \sqrt{0{,}471} = 0{,}69$. Avec seulement $x$, $y$ et
$z$, on aurait pris 0,95, 0,95 et 0,40 pour les valeurs propres. On aurait trouvé la bonne MD,
$(0{,}95 + 0{,}95 + 0{,}40)/3 = 0{,}77$, mais une FA de 0,39 seulement.
:::
