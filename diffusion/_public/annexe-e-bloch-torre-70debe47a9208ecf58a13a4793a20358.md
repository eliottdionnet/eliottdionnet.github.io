---
title: Annexe E — L'équation de Bloch-Torrey et la valeur de b
short_title: E. Bloch-Torrey
description: Démonstrations du chapitre 2. L'équation de Bloch avec un terme de diffusion, sa solution dans un gradient quelconque, la règle b = intégrale de q(t)², et ses applications à la séquence de Stejskal-Tanner, à l'écho de Hahn, aux gradients d'imagerie et au tenseur.
numbering:
  heading_2: true
  figure:
    enumerator: "E.%s"
  equation:
    enumerator: "E.%s"
---

(sec-e-intro)=
Le [chapitre 2](#sec-sg-b) a obtenu la règle $b = \int q(t)^2\,dt$ en suivant les molécules une
à une, et en additionnant le coût de chacun de leurs pas. Cette annexe retrouve la même règle
autrement, en suivant l'aimantation elle-même, avec une équation qui traite en même temps le
marquage par le gradient et la diffusion. Ce point de vue fait apparaître une hélice
d'aimantation qui s'efface, et il s'applique aussi à l'écho de Hahn, aux gradients d'imagerie et au
tenseur. Il suffit de connaître les équations de Bloch dans le référentiel tournant et la notation
complexe de l'aimantation transverse.

(sec-e-equation)=
## L'équation

On note $M(x, t) = M_x + i\,M_y$ l'aimantation transverse dans le référentiel tournant. Trois
phénomènes la font évoluer. Il y a d'abord la précession dans le gradient. En $x$, le champ
supplémentaire vaut $G(t)\,x$, l'aimantation tourne à la pulsation $\gamma G x$, et avec la
convention de signe du livre, $\partial M/\partial t = i\,\gamma\,G\,x\,M$. Vient ensuite la
relaxation transverse, $\partial M/\partial t = -M/T_2$. Le troisième phénomène est moins évident.
L'aimantation est portée par les molécules, et si les molécules diffusent, l'aimantation diffuse
avec elles. Elle obéit donc elle aussi à l'équation de diffusion de l'[annexe D](#sec-d-equation).
Torrey a ajouté ce terme aux équations de Bloch en 1956 {cite:p}`torrey1956` :

```{math}
:label: eq-e-bloch-torrey
\frac{\partial M}{\partial t} = i\,\gamma\,G(t)\,x\,M \;-\; \frac{M}{T_2} \;+\; D\,\frac{\partial^2 M}{\partial x^2}
```

À trois dimensions, $G\,x$ devient $\mathbf{G}\cdot\mathbf{r}$, et la dérivée seconde devient le
laplacien $\nabla^2 M$.

(sec-e-helice)=
## Une hélice qui s'efface

Si $D = 0$, chaque point évolue sans voir ses voisins, et la solution est immédiate,

$$
M(x, t) = M_0\; e^{-t/T_2}\; e^{\,i\,q(t)\,x}, \qquad q(t) = \gamma\int_0^t G(t')\,dt' .
$$

La phase est une rampe de pente $q(t)$, comme au [chapitre 1](#sec-sq-modele). Vue le long de $x$,
l'aimantation dessine une hélice, dont le pas vaut $2\pi/q$.

La diffusion mélange l'aimantation de points voisins. Sur une hélice, des points voisins ont des
phases différentes, et le mélange réduit l'amplitude. Plus l'hélice est serrée, plus l'effet est
rapide. Pour le montrer, on cherche une solution de l'équation {eq}`eq-e-bloch-torrey` qui garde
la forme d'une hélice, avec une amplitude $A(t)$ à déterminer,

$$
M(x, t) = M_0\,A(t)\; e^{-t/T_2}\; e^{\,i\,q(t)\,x} .
$$

On calcule chaque terme, en utilisant $dq/dt = \gamma G$ :

$$
\frac{\partial M}{\partial t} = \Big(\frac{1}{A}\frac{dA}{dt} - \frac{1}{T_2} + i\,\gamma\,G\,x\Big)M, \qquad
\frac{\partial^2 M}{\partial x^2} = -\,q(t)^2\,M .
$$

On reporte dans l'équation de Bloch-Torrey. Les termes de précession et de relaxation se
simplifient des deux côtés, et il reste une équation pour l'amplitude seule,

```{math}
:label: eq-e-amplitude
\frac{dA}{dt} = -\,D\,q(t)^2\,A
\quad\Longrightarrow\quad
A(t) = \exp\!\Big(-D\int_0^t q(t')^2\,dt'\Big)
```

L'hypothèse était donc la bonne. La forme en hélice est conservée, et seule son amplitude décroît.
Le taux de décroissance vaut $D\,q(t)^2$ à chaque instant. Une hélice de pas $2\pi/q$ s'efface en
un temps $1/Dq^2$, le temps qu'il faut à une molécule pour diffuser sur une fraction de ce pas.

:::{iframe} /figures/helice-bloch-torrey.html
:label: fig-e-helice
:class: fig-helice-bloch-torrey
:width: 100%
:title: L'hélice d'aimantation et son effacement
:placeholder: ../img/placeholders/helice-bloch-torrey.png

La séquence de la @fig-sq-phases vue par l'équation de Bloch-Torrey. À gauche, l'aimantation
transverse en 61 points d'un voxel de 80 µm. Le gradient l'enroule en hélice, le 180° la retourne,
le second lobe la déroule. À droite, l'amplitude $A(t)$ de l'hélice et le signal du voxel. À
l'écho, les deux se rejoignent sur $e^{-bD}$. *Source : figure interactive
`figures/helice-bloch-torrey.html`.*
:::

Cette image est sans doute la meilleure façon de comprendre la règle $b = \int q^2\,dt$. Lancez
l'animation de la @fig-e-helice. Pendant le premier lobe, l'hélice se resserre et le signal du
voxel s'effondre, simplement parce que les flèches pointent dans toutes les directions. Ce n'est
pas encore la diffusion. La diffusion, c'est la courbe violette, l'amplitude de l'hélice. Elle
baisse lentement tant que l'hélice existe, d'autant plus vite que l'hélice est serrée. Mettez
$D = 0$, et elle reste à 1. À l'écho, le signal remonte alors entièrement. Avec $D > 0$, il ne
remonte que jusqu'à $A(\text{TE}) = e^{-bD}$.

(sec-e-echo)=
## L'impulsion de 180° et l'écho

Une impulsion de 180° autour de $x$ transforme $M$ en son conjugué $M^*$. La phase $q\,x$ devient
$-q\,x$, et la pente de l'hélice change de signe. Tout se passe comme si le gradient appliqué avant
le 180° avait eu le signe opposé. On définit donc un gradient effectif $G_{\text{eff}}(t)$, égal à
$-G(t)$ avant le 180° et à $G(t)$ après, et on pose $q(t) = \gamma\int_0^t
G_{\text{eff}}(t')\,dt'$. L'amplitude $A$ ne dépend que de $q^2$, et ce changement de signe ne la
touche pas.

À l'écho, la séquence est construite pour que $q(\text{TE}) = 0$. L'hélice est entièrement
déroulée, tous les points du voxel ont la même phase, et le signal est proportionnel à
$A(\text{TE})$ :

```{math}
:label: eq-e-b
\boxed{\;\frac{S}{S_0} = e^{-b\,D}, \qquad b = \int_0^{\text{TE}} q(t)^2\,dt\;}
```

Aucune hypothèse n'a été faite sur la forme de $G(t)$. La règle vaut pour des lobes rectangulaires,
trapézoïdaux ou sinusoïdaux, et pour les gradients d'imagerie eux-mêmes.

(sec-e-applications)=
## Trois applications

### La séquence de Stejskal-Tanner

Le calcul est fait au [chapitre 2](#sec-sg-b). $q(t)$ est un trapèze, et
$b = \gamma^2 G^2\delta^2\,(\Delta - \delta/3)$. Avec des lobes réels, qui montent et descendent en
un temps $\varepsilon$, le même calcul donne un terme correctif,

$$
b = \gamma^2 G^2\Big[\delta^2\Big(\Delta - \frac{\delta}{3}\Big) + \frac{\varepsilon^3}{30} - \frac{\delta\,\varepsilon^2}{6}\Big],
$$

où $\delta$ est la durée du plateau plus une rampe. Pour $\varepsilon = 1$ ms et $\delta = 20$ ms,
la correction est inférieure à 0,1 %.

### Un gradient constant et l'écho de Hahn

Un gradient constant $G$ reste allumé pendant tout un écho de spin. Avant le 180°, $q$ croît en
ligne droite jusqu'à $\gamma G\,\text{TE}/2$. Après, il décroît jusqu'à zéro. La fonction $q(t)$ est
un triangle, et

```{math}
:label: eq-e-hahn
b = 2\int_0^{\text{TE}/2} (\gamma G t)^2\,dt = \frac{\gamma^2 G^2\,\text{TE}^3}{12},
\qquad \frac{S}{S_0} = \exp\!\Big(-\frac{\gamma^2 G^2 D\,\text{TE}^3}{12}\Big)
```

C'est le résultat de Hahn {cite:p}`hahn1950`, précisé par Carr et Purcell {cite:p}`carr1954`. Ils
s'en sont servis pour mesurer le coefficient de diffusion de l'eau, bien avant l'imagerie. Il a
aussi une conséquence très concrète. Même sans gradient de diffusion, un champ inhomogène atténue
l'écho de spin. Le 180° compense le déphasage dû au champ, mais pas celui des molécules qui ont
changé de place entre-temps, et la décroissance en $\text{TE}^3$ s'ajoute à $e^{-\text{TE}/T_2}$.

Carr et Purcell ont trouvé la parade. Avec un train de $n$ échos espacés de $\text{TE}/n$, chaque
intervalle contribue $(\text{TE}/n)^3/12$, et la somme ne vaut plus que $\text{TE}^3/12n^2$.
Rapprocher les 180° divise l'effet de la diffusion par $n^2$. C'est une des raisons pour lesquelles
une mesure de $T_2$ par train d'échos est plus juste qu'une mesure par échos de spin séparés.

### Les gradients d'imagerie

Les gradients de sélection de coupe et de lecture pondèrent eux aussi l'image en diffusion, très
faiblement. Un gradient de lecture de 10 mT/m appliqué pendant 5 ms donne, d'après
l'équation {eq}`eq-e-hahn` avec TE = 5 ms,

$$
b = \frac{(2{,}675\times10^{8}\times0{,}010)^2\times(0{,}005)^3}{12} = 7{,}5\times10^{4}\ \text{s/m}^2 = 0{,}07\ \text{s/mm}^2 .
$$

C'est négligeable en imagerie clinique. Ce ne l'est plus en microscopie par IRM, où les gradients
sont cent fois plus forts, et où la diffusion limite la résolution que l'on peut atteindre.

(sec-e-tenseur)=
## Avec un tenseur

Si la diffusion est anisotrope, le terme de diffusion devient $\nabla\cdot(\mathbf{D}\,\nabla M)$,
et $q$ devient un vecteur $\mathbf{q}(t)$. Le même calcul donne

```{math}
:label: eq-e-matrice
\ln\frac{S}{S_0} = -\int_0^{\text{TE}} \mathbf{q}(t)^{T}\,\mathbf{D}\,\mathbf{q}(t)\,dt
```

Quand le gradient garde une direction fixe $\hat{\mathbf{g}}$, on a $\mathbf{q}(t) =
q(t)\,\hat{\mathbf{g}}$, et on retrouve $-b\,\hat{\mathbf{g}}^T\mathbf{D}\,\hat{\mathbf{g}}$,
l'équation {eq}`eq-tn-signal` du chapitre 3.
