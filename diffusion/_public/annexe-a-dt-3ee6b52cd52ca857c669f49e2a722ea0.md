---
title: Annexe A — D(t) entre deux parois et ailleurs
short_title: A. D(t) entre deux parois
description: Démonstrations de la partie 2 du chapitre. Solution exacte entre deux parois, plafond aux temps longs, limite des temps courts par la méthode des images et sa généralisation à toute forme, frontières des trois régimes, rapport surface sur volume tiré de la pente, tortuosité d'un empilement de cellules.
numbering:
  heading_2: true
  figure:
    enumerator: "A.%s"
  equation:
    enumerator: "A.%s"
---

Cette annexe démontre les formules de $D(t)$ utilisées dans la [partie 2 du chapitre](#sec-r-dt).
On part du seul cas que l'on sait résoudre exactement, deux parois réfléchissantes en
$x = \pm a/2$, et on suit le déplacement $\Delta x$ d'une molécule le long de $x$. On en tire les
trois régimes et l'endroit où chacun s'arrête. On montre ensuite que les deux limites, et elles
seules, restent vraies pour une forme quelconque. C'est ce qui les rend utiles dans un tissu, dont
personne ne connaît la forme exacte.

(sec-a-exacte)=
## La solution exacte

On note $P(x, t \mid x_0)$ la probabilité de trouver en $x$ au temps $t$ une molécule partie de
$x_0$. Elle obéit à l'équation de diffusion $\partial_t P = D_0\,\partial_x^2 P$. Les parois
réfléchissent les molécules, donc le flux y est nul, $\partial_x P = 0$ en $x = \pm a/2$. Au départ,
toutes les molécules sont en $x_0$, donc $P(x, 0 \mid x_0) = \delta(x - x_0)$.

On cherche d'abord des solutions qui gardent leur forme et s'amortissent, $f(x)\,e^{-t/T}$. En les
remplaçant dans l'équation, on trouve $f'' = -f/(D_0T)$. On pose $u = x + a/2$, qui va de 0 à $a$.
Les solutions de dérivée nulle en $u = 0$ sont les $\cos(ku)$, et la dérivée nulle en $u = a$ impose
$\sin(ka) = 0$, donc $k = n\pi/a$. Le mode $n$ s'amortit avec le temps $T_n = a^2/(n^2\pi^2D_0)$ : plus
il oscille vite dans l'espace, plus il s'efface vite. Il reste à fixer le poids de chaque mode
grâce à la condition de départ. Les $\cos(n\pi u/a)$ forment une base, dans laquelle
$\delta(u - u_0) = \frac1a + \frac2a\sum_{n\ge1}\cos\frac{n\pi u}{a}\cos\frac{n\pi u_0}{a}$. Chaque
terme s'amortit ensuite à son rythme, d'où

$$
P(x, t \mid x_0) = \frac{1}{a} + \frac{2}{a}\sum_{n \ge 1} \cos\frac{n\pi u}{a}\,\cos\frac{n\pi u_0}{a}\;e^{-n^2\pi^2 D_0 t/a^2}.
$$

Le terme $1/a$ est la répartition uniforme vers laquelle tout finit par tendre.

On calcule ensuite la corrélation de la position, $C(t) = \langle x(0)\,x(t)\rangle$, en moyennant
sur une position de départ uniforme, de densité $1/a$ :

$$
C(t) = \frac1a\iint x_0\,x\;P(x, t \mid x_0)\;dx\,dx_0 .
$$

Le terme $1/a$ de $P$ donne $\langle x\rangle^2 = 0$. Le mode $n$ donne
$\frac{2}{a^2}\big[\int_0^a (u - a/2)\cos(n\pi u/a)\,du\big]^2 e^{-n^2\pi^2D_0t/a^2}$. Le terme en $a/2$
s'intègre à zéro, et une intégration par parties donne

$$
\int_0^a u\cos\frac{n\pi u}{a}\,du = \Big[\frac{a\,u}{n\pi}\sin\frac{n\pi u}{a}\Big]_0^a - \frac{a}{n\pi}\int_0^a \sin\frac{n\pi u}{a}\,du = \frac{a^2\,[(-1)^n - 1]}{n^2\pi^2}.
$$

Cette intégrale est nulle pour $n$ pair et vaut $-2a^2/(n^2\pi^2)$ pour $n$ impair. Seuls les $k$
impairs restent :

```{math}
:label: eq-r-correlation
C(t) = \sum_{k\ \text{impair}} \frac{8\,a^2}{k^4\pi^4}\;e^{-k^2\pi^2 D_0 t/a^2}
```

Comme $\sum_{k \text{ impair}} 1/k^4 = \pi^4/96$, on retrouve $C(0) = a^2/12$, la variance d'une
position uniforme. La répartition reste uniforme à tout instant, donc
$\langle x(t)^2\rangle = \langle x(0)^2\rangle = C(0)$, et le déplacement quadratique moyen vaut
$\langle\Delta x^2\rangle = \langle x(t)^2\rangle + \langle x(0)^2\rangle - 2C(t) = 2[C(0) - C(t)]$,
soit

```{math}
:label: eq-r-msd-plans
\langle\Delta x^2\rangle(t) = \frac{a^2}{6} - \frac{16\,a^2}{\pi^4}\sum_{k\ \text{impair}} \frac{1}{k^4}\,e^{-k^2\pi^2 D_0 t/a^2}
```

Divisée par $2D_0t$, c'est la courbe rouge de la @fig-r-regimes. Quand on sait que le pore est
fait de deux parois, c'est aussi le modèle complet qu'on peut ajuster sur toutes les mesures de
$D(t)$, pour en tirer $D_0$ et $a$ ensemble. Le premier mode ($k = 1$) est celui qui s'éteint le plus lentement,
avec le temps $a^2/(\pi^2 D_0)$.

## Le plafond des temps longs

Aux temps longs, la position d'arrivée ne dépend plus de la position de départ. Ce sont deux
tirages indépendants et uniformes entre $-a/2$ et $a/2$, chacun de variance

$$
\langle x^2\rangle = \frac{1}{a}\int_{-a/2}^{a/2} x^2\,dx = \frac{a^2}{12}.
$$

Le déplacement $\Delta x$ est leur différence, donc sa variance est la somme des deux, $a^2/6$. On
retrouve {eq}`eq-r-msd-plans` quand la somme s'est éteinte. En divisant par $2t$, on obtient
$D(t) \approx a^2/12t$, {eq}`eq-r-plafond`.

Le même raisonnement vaut pour n'importe quel pore fermé. Le plafond vaut alors $2\langle x^2\rangle$,
où $\langle x^2\rangle$ est la variance de la position dans le pore le long du gradient, et
$D(t) \approx \langle x^2\rangle/t$. Pour un cylindre de rayon $R$ en travers, $\langle x^2\rangle = R^2/4$.
Pour une sphère, $\langle x^2\rangle = R^2/5$ ([annexe C](#sec-c-guinier)). Dans tous les cas, $D_0$ a
disparu, et seule la taille compte.

La solution exacte se construit de la même façon pour une sphère de rayon $R$, avec les modes de la
sphère à la place des cosinus. Le long d'une direction, seuls comptent les modes qui varient comme
$\cos\theta$. Leur condition de flux nul à la paroi fait apparaître les zéros $\alpha_n$ de la
dérivée de la fonction de Bessel sphérique $j_1$ ($2{,}082$, $5{,}940$, $9{,}206$…), solutions de
$(\alpha^2 - 2)\sin\alpha + 2\alpha\cos\alpha = 0$. On obtient

```{math}
:label: eq-a-sphere
C(t) = R^2\sum_{n\ge1}\frac{2}{\alpha_n^2(\alpha_n^2 - 2)}\;e^{-\alpha_n^2D_0t/R^2},\qquad
D(t) = \frac{C(0) - C(t)}{t}
```

La somme des coefficients vaut $1/5$, et on retrouve $C(0) = R^2/5$. C'est la courbe de la
situation ⑤ de la @fig-r-ajust-dt.

(sec-a-images)=
## Les temps courts : la méthode des images

Aux temps courts, chaque molécule ne voit au plus qu'une paroi, et cette paroi lui paraît plate.
On considère donc une seule paroi, en $x = 0$, et une molécule partie de $y > 0$. Une marche qui se
réfléchit sur la paroi revient à une marche libre dont on replie la partie négative. La position
au temps $t$ est donc $x = |y + \xi|$, où $\xi$ est le déplacement libre, gaussien de variance
$\sigma^2 = 2D_0t$. Si $y + \xi \ge 0$, rien ne change. Sinon, $x - y = -(2y + \xi)$. Par rapport à
l'eau libre, le déplacement quadratique moyen perd donc

$$
\delta(y) = \big\langle \xi^2 - (2y + \xi)^2 ;\ \xi < -y \big\rangle
= -4y^2\,\Phi\!\Big(-\frac{y}{\sigma}\Big) - 4y\,\big\langle \xi ;\ \xi < -y\big\rangle
= 4\,y\,\sigma\,\varphi\!\Big(\frac{y}{\sigma}\Big) - 4\,y^2\,\Phi\!\Big(-\frac{y}{\sigma}\Big),
$$

où $\varphi$ et $\Phi$ sont la densité et la fonction de répartition de la loi normale centrée
réduite, et où l'on a utilisé $\langle \xi ;\ \xi < -y\rangle = -\sigma\,\varphi(y/\sigma)$. La perte
est forte pour les molécules proches de la paroi et devient négligeable au-delà de quelques
$\sigma$, c'est-à-dire de quelques $\ell_D$.

On intègre ensuite sur toutes les positions de départ, en posant $y = \sigma u$. Il faut deux
intégrales. La première vient de $\varphi'(u) = -u\,\varphi(u)$, d'où
$\int_0^\infty u\,\varphi(u)\,du = \varphi(0) = 1/\sqrt{2\pi}$. Pour la seconde, on intègre par
parties, avec $\frac{d}{du}\Phi(-u) = -\varphi(u)$, puis on utilise
$\int_0^\infty u^3\varphi(u)\,du = 2\varphi(0)$ :

$$
\int_0^\infty u^2\,\Phi(-u)\,du = \Big[\frac{u^3}{3}\Phi(-u)\Big]_0^\infty + \frac13\int_0^\infty u^3\varphi(u)\,du = \frac{2}{3\sqrt{2\pi}} .
$$

On obtient

$$
\int_0^\infty \delta(y)\,dy = \frac{4\sigma^3}{\sqrt{2\pi}} - \frac{8\sigma^3}{3\sqrt{2\pi}} = \frac{4\sigma^3}{3\sqrt{2\pi}} = \frac{8}{3\sqrt{\pi}}\,(D_0t)^{3/2}.
$$

Entre deux parois distantes de $a$, chaque paroi retire cette quantité, qu'on répartit sur les $a$
positions de départ. En divisant par $2t$, on trouve

$$
\frac{D(t)}{D_0} = 1 - \frac{8}{3\sqrt\pi\,a}\sqrt{D_0t}.
$$

(sec-a-forme)=
## Des deux parois à n'importe quelle forme

Le calcul précédent ne dépend que d'une chose, la quantité perdue par unité de surface de paroi.
On peut donc le transposer à un pore de forme quelconque, de volume $V$ et de surface $S$, en
dimension $d$ (2 en travers d'un axone, 3 pour une cellule).

Aux temps courts, la couche de molécules qui a touché une paroi a une épaisseur de l'ordre de
$\ell_D$. Si $\ell_D$ est petit devant le rayon de courbure des membranes, chaque morceau de
membrane paraît plat. Près d'un morceau de surface $dS$, la paroi ne gêne que le mouvement
perpendiculaire à la membrane, et le mouvement parallèle reste libre. Ce morceau retire donc
$\frac{8}{3\sqrt\pi}(D_0t)^{3/2}\,dS$ au déplacement quadratique total. On somme sur toute la
surface et on divise par le nombre de molécules, proportionnel à $V$ :

$$
\langle r^2\rangle = 2\,d\,D_0\,t - \frac{S}{V}\,\frac{8}{3\sqrt\pi}\,(D_0t)^{3/2} .
$$

Avec $D(t) = \langle r^2\rangle/(2\,d\,t)$, on obtient

$$
\frac{D(t)}{D_0} = 1 - \frac{4}{3\sqrt\pi\,d}\;\frac{S}{V}\;\sqrt{D_0t},
$$

ce qui est {eq}`eq-r-court` {cite:p}`mitra1992`. Si les membranes sont orientées dans tous les
sens, chaque direction perd la même part, et la formule vaut aussi pour le $D$ mesuré le long d'un
seul gradient. Pour deux parois, $d = 1$ et $S/V = 2/a$, et on retrouve le résultat précédent.

Le rapport $S/V$ se calcule simplement pour les formes usuelles :

- une sphère de diamètre $d_c$ a $S/V = \pi d_c^2 / (\pi d_c^3/6) = 6/d_c$, avec $d = 3$ ;
- un cylindre de diamètre $d_c$, vu en travers, a $S/V = \pi d_c / (\pi d_c^2/4) = 4/d_c$, avec
  $d = 2$.

La démonstration montre aussi la limite de la formule. Elle suppose des membranes plates à
l'échelle de $\ell_D$. Pour des membranes courbes, une correction en $t$ s'ajoute, d'autant plus
tôt que la courbure est forte {cite:p}`mitra1993`. Entre deux parois planes, il n'y a pas de
courbure, et la formule tient longtemps.

(sec-a-regimes)=
## Où commence et où finit chaque régime

On mesure le temps en unités du temps de traversée $\tau = a^2/2D_0$ de la partie 2. En comparant
les deux limites à la solution exacte {eq}`eq-r-msd-plans`, on trouve où chacune s'écarte de plus de
1 %. Ces valeurs ne dépendent que de $t/\tau$, donc elles valent pour toutes les tailles.

- Aux temps longs, l'écart relatif entre $a^2/12t$ et la valeur exacte vaut à peu près
  $(96/\pi^4)\,e^{-\pi^2D_0t/a^2}$, le poids du premier mode. Il passe sous 1 % à partir de
  $t \approx 0{,}93\,\tau$, soit 23 ms pour $a = 10$ µm.
- Aux temps courts, la formule de Mitra reste juste à 1 % près jusqu'à $t \approx 0{,}23\,\tau$,
  soit 5,7 ms pour $a = 10$ µm. À cet instant, $D$ a déjà perdu la moitié de sa valeur.

$D$ chute donc bien avant le temps de traversée. Une molécule partie au hasard est à une distance de
la paroi la plus proche répartie uniformément entre 0 et $a/2$, donc en moyenne à $a/4$ seulement.
Entre $0{,}23\,\tau$ et $0{,}93\,\tau$, à peu près de $\tau/5$ à $\tau$, aucune des deux formules ne
suffit. C'est le régime intermédiaire de la partie 2, où seule la solution exacte décrit $D(t)$.

Cette solution exacte n'existe que parce que la forme est connue. Dans un tissu, on ne connaît ni la
forme des cellules ni la répartition de leurs tailles. Les deux limites supposent moins de choses.
La limite courte donne $S/V$ pour toute forme, à condition que $\ell_D$ reste petit devant le rayon
de courbure des membranes. La limite longue donne $\langle x^2\rangle$, la variance de la position,
pour tout pore fermé, et il ne faut connaître la forme que pour en tirer un diamètre. La situation ⑤
de la @fig-r-ajust-dt montre ce qui arrive quand on se trompe de forme.

## Le rapport surface sur volume tiré de la pente

En pratique, on trace les mesures en fonction de $\sqrt t$ et on ajuste une droite
$D = A + B\sqrt t$. D'après {eq}`eq-r-court`, l'ordonnée à l'origine est $A = D_0$ et la pente vaut
$B = -\frac{4}{3\sqrt\pi\,d}\frac{S}{V}D_0^{3/2}$. On en tire

```{math}
:label: eq-r-sv-pente
\frac{S}{V} = -\frac{3\sqrt{\pi}\,d}{4}\;\frac{B}{A^{3/2}}
```

La largeur de la fenêtre des temps courts est un compromis. Trop étroite, la droite repose sur peu
de points bruités. Trop large, elle déborde au-delà de $0{,}23\,\tau$, là où {eq}`eq-r-court` n'est
plus valable. La pente est alors trop faible, et $S/V$ est sous-estimé. C'est la situation ② de la
@fig-r-ajust-dt.

(sec-a-tortuosite)=
## La tortuosité d'un empilement de cellules

Dans un milieu connecté, $D(t)$ tend vers un plateau $D_\infty = D_0/\lambda^2$, {eq}`eq-r-tortuosite`.
Pour calculer $\lambda$, on considère l'eau entre des cellules imperméables, qui occupent la
fraction $f$ du volume. L'eau extracellulaire occupe la fraction $\alpha = 1 - f$.

Aux temps longs, on peut raisonner comme pour un courant électrique. On impose un gradient moyen de
concentration $G$ le long de $z$ et on cherche le flux d'eau en régime permanent. Entre les
cellules, la concentration obéit à $\nabla^2 c = 0$, avec un flux nul à travers les membranes.

Autour d'une seule cellule sphérique de rayon $R$, la solution est

$$
c = -G\Big(r + \frac{R^3}{2r^2}\Big)\cos\theta .
$$

Les fonctions $r\cos\theta$ et $\cos\theta/r^2$ vérifient toutes deux $\nabla^2 c = 0$, et
$\partial_r c = -G(1 - R^3/r^3)\cos\theta$ s'annule bien en $r = R$. La cellule ajoute au gradient
uniforme un terme en $1/r^2$, un dipôle, qui dévie le flux autour d'elle.

Maxwell a trouvé comment additionner ces dipôles. On place $N$ cellules, de fraction de volume $f$,
dans une grande sphère de rayon $\mathcal R$. Vu de loin, l'ensemble ajoute un dipôle total
$-G\,f\mathcal R^3\cos\theta/(2r^2)$. On le compare à une grande sphère homogène de coefficient de
transport $\mathcal D$ plongée dans de l'eau libre de coefficient $D_0$. On raccorde la
concentration et le flux à sa surface, et on trouve un dipôle
$-G\,\mathcal R^3\,\frac{D_0 - \mathcal D}{2D_0 + \mathcal D}\cos\theta/r^2$. En égalant les deux
dipôles, on obtient

$$
\frac{D_0 - \mathcal D}{2D_0 + \mathcal D} = \frac f2 \qquad\Longrightarrow\qquad \frac{\mathcal D}{D_0} = \frac{2(1 - f)}{2 + f}.
$$

$\mathcal D$ donne le flux à travers une surface totale. Mais seule la fraction $\alpha$ du volume
contient de l'eau mobile, donc l'équation de diffusion des molécules s'écrit
$\alpha\,\partial_t c = \mathcal D\,\nabla^2 c$, et leur coefficient de diffusion vaut
$D_\infty = \mathcal D/\alpha$. Avec $\alpha = 1 - f$, on obtient

```{math}
:label: eq-a-maxwell
\frac{D_\infty}{D_0} = \frac{2}{3 - \alpha},\qquad \lambda^2 = \frac{3 - \alpha}{2}\quad\text{(sphères)} ;
\qquad
\frac{D_\infty}{D_0} = \frac{1}{2 - \alpha},\qquad \lambda^2 = 2 - \alpha\quad\text{(cylindres, en travers)}
```

Le cas des cylindres se traite de la même façon, avec un dipôle $-G R^2\cos\theta/r$ autour de
chaque cylindre.

Ce résultat a une conséquence étonnante. Même quand les cellules occupent presque tout le volume,
$\alpha \to 0$, la tortuosité ne dépasse pas $\sqrt{3/2} = 1{,}22$ pour des sphères, ni
$\sqrt 2 = 1{,}41$ pour des cylindres. Avec $\alpha = 0{,}2$, valeur typique du cerveau, on trouve
1,18 et 1,34. Or on mesure $\lambda \approx 1{,}6$ dans le cerveau {cite:p}`sykova2008`. Des obstacles
convexes ne suffisent donc pas à expliquer les détours de l'eau extracellulaire. Syková et Nicholson
attribuent l'écart à des recoins sans issue de l'espace extracellulaire, où l'eau entre et ressort
sans avancer {cite:p}`sykova2008`.

## L'approche du plateau dans un milieu connecté

Dans un milieu désordonné, $D(t)$ ne rejoint pas son plateau $D_\infty$ de façon exponentielle,
comme entre deux parois, mais selon une loi de puissance, $D(t) \approx D_\infty + A\,t^{-\vartheta}$.
Novikov et ses collègues ont montré que l'exposant $\vartheta$ ne dépend que du type de désordre de
la structure à grande échelle, et pas de ses détails {cite:p}`novikov2014`.
