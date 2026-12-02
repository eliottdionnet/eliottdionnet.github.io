---
title: Annexe F — Calculer le tenseur avec beaucoup de directions
short_title: F. Le calcul du tenseur
description: Compléments du chapitre 3. Ajustement du tenseur par moindres carrés avec plus de six directions, calcul de la diffusivité moyenne et de l'anisotropie sans diagonaliser, direction principale, et raison pour laquelle le bruit gonfle la FA.
numbering:
  heading_2: true
  figure:
    enumerator: "F.%s"
  equation:
    enumerator: "F.%s"
---

(sec-f-intro)=
Le [chapitre 3](#sec-tn-ajustement) a calculé le tenseur à partir de six directions, en résolvant
les équations à la main. Les machines font autrement. Elles acquièrent une trentaine de directions,
ajustent le tenseur par moindres carrés, puis calculent la diffusivité moyenne, l'anisotropie et la
direction principale sans passer par les valeurs propres. Cette annexe détaille ces calculs, et
explique pourquoi le bruit gonfle la FA. Il suffit de connaître le produit de matrices et les
valeurs propres d'une matrice symétrique.

(sec-f-moindres-carres)=
## Plus de six directions

Chaque direction $\hat{\mathbf{g}}_k$ donne un ADC, $A_k = \ln(S_0/S_k)/b$, et donc une équation
linéaire entre les six inconnues (équation {eq}`eq-tn-signal`),

$$
A_k = g_x^2 D_{xx} + g_y^2 D_{yy} + g_z^2 D_{zz} + 2g_xg_y D_{xy} + 2g_xg_z D_{xz} + 2g_yg_z D_{yz}.
$$

Avec $N > 6$ directions, on a plus d'équations que d'inconnues. On les écrit sous forme de matrices,

$$
\mathbf{y} = \mathbf{B}\,\mathbf{d}, \qquad
\mathbf{d} = (D_{xx}, D_{yy}, D_{zz}, D_{xy}, D_{xz}, D_{yz})^{T},
$$

où $\mathbf{y}$ contient les $N$ valeurs $\ln(S_0/S_k)$, et où la ligne $k$ de $\mathbf{B}$ vaut
$b\,(g_x^2,\ g_y^2,\ g_z^2,\ 2g_xg_y,\ 2g_xg_z,\ 2g_yg_z)$. La solution des moindres carrés est

```{math}
:label: eq-f-moindres-carres
\hat{\mathbf{d}} = (\mathbf{B}^{T}\mathbf{B})^{-1}\,\mathbf{B}^{T}\,\mathbf{y}
```

C'est la généralisation à six paramètres de la droite ajustée au [chapitre 2](#sec-sg-ajustement).
La matrice $(\mathbf{B}^T\mathbf{B})^{-1}\mathbf{B}^T$ ne dépend que du protocole, et se calcule
une seule fois pour toute l'image. Avec des directions réparties uniformément sur la sphère,
l'incertitude sur le tenseur est la même quelle que soit l'orientation des fibres
{cite:p}`jones1999`.

(sec-f-invariants)=
## MD et FA sans diagonaliser

Les valeurs propres servent à définir MD et FA. On peut pourtant calculer ces deux grandeurs
directement à partir des éléments du tenseur. Deux quantités ne changent pas quand on fait tourner
les axes, la trace d'une matrice et la somme des carrés de tous ses éléments. Le chapitre 3 l'a
montré pour la trace, qui est une distance au carré divisée par $2t$. Dans les axes propres, le
tenseur est diagonal, avec les $\lambda_i$ sur la diagonale. Donc

$$
\lambda_1 + \lambda_2 + \lambda_3 = D_{xx} + D_{yy} + D_{zz},
$$

$$
\lambda_1^2 + \lambda_2^2 + \lambda_3^2 = D_{xx}^2 + D_{yy}^2 + D_{zz}^2 + 2\,(D_{xy}^2 + D_{xz}^2 + D_{yz}^2) = \lVert\mathbf{D}\rVert^2 .
$$

On développe ensuite le numérateur de la FA, l'équation {eq}`eq-tn-fa`. Comme
$\sum\lambda_i = 3\,\text{MD}$,

$$
\sum_i (\lambda_i - \text{MD})^2 = \sum_i\lambda_i^2 - 2\,\text{MD}\sum_i\lambda_i + 3\,\text{MD}^2 = \lVert\mathbf{D}\rVert^2 - 3\,\text{MD}^2 ,
$$

et la FA s'écrit

```{math}
:label: eq-f-fa
\text{FA} = \sqrt{\frac{3}{2}\Big(1 - \frac{3\,\text{MD}^2}{\lVert\mathbf{D}\rVert^2}\Big)}
```

C'est la formule qu'utilise la @fig-tn-fantome. Elle montre aussi pourquoi la FA ne dépend pas de
l'orientation de la tête, puisqu'elle ne contient que des quantités qui ne changent pas par
rotation. Avec les fibres tournées de 45° du chapitre 3, $D_{xx} = D_{yy} = 1{,}0$,
$D_{zz} = 0{,}3$ et $D_{xy} = 0{,}7$. On trouve $\text{MD} = 0{,}77$ et
$\lVert\mathbf{D}\rVert^2 = 1 + 1 + 0{,}09 + 2\times0{,}49 = 3{,}07$, exactement comme pour les
mêmes fibres alignées sur $x$, où $\lVert\mathbf{D}\rVert^2 = 2{,}89 + 0{,}09 + 0{,}09 = 3{,}07$. La
FA vaut 0,80 dans les deux cas.

La direction principale, elle, demande de trouver le vecteur propre associé à la plus grande
valeur propre. La figure le fait par itérations. On multiplie un vecteur quelconque par
$\mathbf{D}$, on le ramène à une longueur de 1, et on recommence. À chaque passage, la composante
selon l'axe de plus grande valeur propre est la plus amplifiée, et le vecteur s'aligne sur cet
axe.

(sec-f-bruit)=
## Pourquoi le bruit gonfle la FA

Supposons un tissu parfaitement isotrope, de diffusivité $D$. Les six ADC mesurés valent $D$ plus
un bruit. D'après l'équation {eq}`eq-tn-six`, les covariances $D_{xy}$, $D_{xz}$ et $D_{yz}$ ne
sont alors pas nulles. Elles valent chacune une demi-différence de deux bruits. Les termes
diagonaux ne sont pas égaux non plus.

Dans l'équation {eq}`eq-f-fa`, $\lVert\mathbf{D}\rVert^2$ additionne les carrés de toutes ces
erreurs. Il dépasse donc toujours $3\,\text{MD}^2$, et la FA calculée est strictement positive.
Plus l'incertitude relative sur chaque ADC est grande, plus cette FA artificielle est élevée. On le
vérifie dans la @fig-tn-fantome en baissant le rapport signal sur bruit. La FA de la substance
grise, qui vaut 0,07 en réalité, augmente.
