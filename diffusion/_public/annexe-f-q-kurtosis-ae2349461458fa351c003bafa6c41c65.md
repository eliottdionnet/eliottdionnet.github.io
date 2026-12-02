---
title: Annexe F — Espace des q, kurtosis et échange
short_title: F. Espace des q, kurtosis, échange
description: L'espace des q, puis les démonstrations de la partie 3 du chapitre. Diffraction par diffusion et croisements de fibres, signal comme transformée de Fourier, forme d'un pore aux temps longs pour des parois, un cylindre et une sphère, temps intermédiaires à partir des modes, approximation de Guinier, kurtosis de compartiments et d'un pore fermé, pourquoi l'ADC baisse avec b, modèle d'échange de Kärger, kurtosis en fonction du temps de diffusion et perméabilité.
numbering:
  heading_2: true
  figure:
    enumerator: "F.%s"
  equation:
    enumerator: "F.%s"
---

Cette annexe commence par l'espace des $q$, une autre façon de lire la taille et la forme des pores,
qui ne tient pas dans le chapitre faute d'être accessible en clinique. Elle démontre ensuite les
formules de la [partie 3](#sec-r-compartiments) du chapitre. On y voit d'où vient la forme du pore
dans l'espace des q, ce que vaut le kurtosis d'un tissu à plusieurs compartiments ou d'un pore fermé, et comment l'échange d'eau entre compartiments
fait baisser ce kurtosis quand on allonge le temps de diffusion.

(sec-r-q)=
## L'espace des q

> Peut-on lire directement la taille des cellules dans le signal, sans passer par $D(t)$ ? Cette
> fois, on ne fait plus varier le temps de mesure, mais la force du codage, $q$.

Cette section prolonge la [partie 2](#sec-r-dt) du chapitre, mais le chapitre n'en a pas besoin.
Elle demande des gradients hors de portée d'une IRM clinique.

La situation ⑤ de la @fig-r-ajust-dt laisse une question ouverte. Aux temps longs, $D(t)$ ne
donne que la variance de la position $\langle x^2\rangle$, et la même valeur donne 7,7 µm si l'on
suppose deux parois, 10 µm si l'on suppose une sphère. Pour savoir quelle forme est la bonne, il
faut regarder le signal autrement. On garde un temps de diffusion long, pour que les molécules aient
exploré tout le pore, mais on fait varier $q$ jusqu'à de grandes valeurs. Aux petits $q$, le signal
ne dépend encore que de $\langle x^2\rangle$ ([plus bas](#sec-c-guinier)). Aux grands $q$, il dépend
de toute la forme du pore. Ce qui doit être court ici, c'est la durée des lobes, pas le temps de
diffusion.

Avec des lobes très brefs, une molécule qui s'est déplacée de $\Delta x$ prend la phase
$q\,\Delta x$, avec $q = \gamma G\delta$. Le signal normalisé $E(q) = S(q)/S_0$ est la fraction de
signal qui reste, il vaut 1 sans gradient. C'est la moyenne de $e^{iq\Delta x}$ sur toutes les
molécules, autrement dit la transformée de Fourier de la répartition des déplacements. La variable
$q$ joue pour les déplacements le rôle que joue $k$ pour les positions dans l'image
{cite:p}`callaghan1991`. Pour de l'eau libre, cette transformée est une gaussienne qui décroît sans
jamais s'annuler. Pour un pore fermé, elle s'annule pour certaines valeurs de $q$.

### Modélisation du signal

Aux temps longs, la position d'arrivée d'une molécule ne dépend plus de sa position de départ. Le
signal devient alors le carré de la transformée de Fourier de la forme du pore
([plus bas](#sec-c-forme)). Entre deux parois distantes de $a$,

```{math}
:label: eq-r-forme
E(q) = \left[\frac{\sin(qa/2)}{qa/2}\right]^2
```

C'est exactement l'intensité de la lumière diffractée par une fente, d'où le nom de diffraction par
diffusion. Le signal s'annule en $qa/2 = \pi, 2\pi, 3\pi\dots$ Pour un cylindre de rayon $R$, les
premiers zéros sont en $qR = 3{,}83$ et $7{,}02$, pour une sphère en $qR = 4{,}49$ et $7{,}73$. Une
sphère et deux parois qui ont le même $\langle x^2\rangle$ n'ont donc pas leurs zéros au même
endroit. C'est ce qui lève l'ambiguïté de la situation ⑤.

:::{iframe} /figures/diffraction.html
:label: fig-r-diffraction
:class: fig-diffraction
:width: 100%
:title: Diffraction par diffusion
:placeholder: ../img/placeholders/diffraction.png

Signal en fonction de $q/2\pi$, en échelle logarithmique. En gris l'eau libre, en bleu la forme du
pore aux temps longs, en rouge le signal au temps $\Delta$ choisi (deux parois), en jaune la même
forme pour des pores de tailles dispersées. *Source : figure interactive
`figures/diffraction.html`.*
:::

### Ajustement des données

Il n'y a presque rien à ajuster, puisque la position du premier zéro donne directement le
paramètre de taille, $a$ pour deux parois, $R$ pour un cylindre ou une sphère. On n'obtient pas pour
autant une image de la cellule. On suppose une forme simple, et le rapport des positions des deux
premiers zéros permet seulement de vérifier laquelle convient le mieux. Il vaut 2 pour des parois,
1,83 pour un cylindre et 1,72 pour une sphère. Quand les zéros sont hors d'atteinte, la courbure du
signal aux petits $q$ donne encore une taille ([plus bas](#sec-c-guinier)).

### Avantages et pièges

La taille se lit sur la position d'un zéro, sans ajuster de courbe ni connaître $D_0$, et l'on peut
en plus distinguer quelques formes simples. Mais on ne voit pas ces zéros dans un cerveau. Les
tailles y sont dispersées et chaque taille place ses zéros ailleurs. Dans la @fig-r-diffraction,
pour deux parois, le signal ne descend déjà plus à zéro avec 10 % de dispersion, et le léger creux
qui reste disparaît vers 20 %. Pour une sphère, il disparaît dès 14 %. Il faut aussi des lobes brefs et un
$q$ élevé. Pour le premier zéro d'un cylindre de 10 µm, il faudrait un gradient de l'ordre de
1 T/m, dix fois plus qu'une machine clinique. On en garde l'idée que le signal en fonction de $q$
porte l'empreinte de la taille des compartiments.

(sec-r-dsi)=
### Un usage : les croisements de fibres

On part de la même idée, le signal en fonction de $q$ est la transformée
de Fourier de la répartition des déplacements, {eq}`eq-r-propagateur`. L'imagerie du spectre de
diffusion (DSI) applique cette idée en trois dimensions {cite:p}`wedeen2005`. Dans chaque voxel, on
mesure le signal pour environ 500 vecteurs $q$, sur une grille qui couvre toutes les directions et
plusieurs intensités. Une transformée de Fourier inverse donne alors la répartition des déplacements
de l'eau dans chaque direction.

Dans la substance blanche, l'eau se déplace plus loin le long des axones qu'en travers. Quand un seul
faisceau traverse le voxel, la répartition des déplacements a une seule pointe, dans sa direction.
Quand deux faisceaux s'y croisent, elle en a deux, une par faisceau. Le tenseur de diffusion, qui
suppose une seule direction par voxel, ne voit qu'une direction moyenne entre les deux.

Ce que l'on obtient, c'est l'orientation de chaque faisceau dans le voxel, même quand ils se croisent.
La tractographie peut alors suivre les fibres à travers ces croisements. Elle sert par exemple à
repérer les faisceaux à épargner avant une chirurgie du cerveau.

### Exercice

**Exercice C — Une forme mystère**

a. La @fig-r-ex-forme montre le signal d'un échantillon inconnu, fait de compartiments tous
identiques, des parois, des cylindres ou des sphères. Repérez les deux premiers creux. Laquelle de
ces trois formes simples convient ?

b. Quel est leur paramètre de taille ?

:::{iframe} /figures/ex-forme-mystere.html
:label: fig-r-ex-forme
:class: fig-ex-forme-mystere
:width: 100%
:title: Forme mystère
:placeholder: ../img/placeholders/ex-forme-mystere.png

Exercice C. Signal d'un échantillon inconnu aux temps longs, avec des lobes brefs. Marquez les
creux, le rapport des deux premiers s'affiche sous le graphe. *Source : figure interactive
`figures/ex-forme-mystere.html`.*
:::

:::{dropdown} Solution
a. Le rapport des positions des deux premiers zéros vaut 2 pour des parois, $7{,}02/3{,}83 = 1{,}83$
pour un cylindre et $7{,}73/4{,}49 = 1{,}72$ pour une sphère.

b. Le premier zéro donne la taille. C'est $a = 1/(q/2\pi)$ pour des parois, un diamètre de
$1{,}22/(q/2\pi)$ pour un cylindre et de $1{,}43/(q/2\pi)$ pour une sphère. On n'a pas vu la forme,
on a choisi entre trois formes supposées, puis lu une taille, sans aucun ajustement.
:::

(sec-c-forme)=
## Le signal, transformée de Fourier des déplacements

Avec des impulsions brèves, une molécule qui s'est déplacée de $\Delta x$ contribue $e^{iq\Delta x}$
au signal ([annexe D](#sec-b-gpa)). On note $\bar P(\Delta x, \Delta)$ la probabilité qu'une molécule
prise au hasard se soit déplacée de $\Delta x$ pendant $\Delta$. On l'appelle le propagateur moyen.
Le signal vaut

```{math}
:label: eq-r-propagateur
E(q, \Delta) = \int \bar P(\Delta x, \Delta)\;e^{\,iq\,\Delta x}\;d\Delta x
```

Le signal en fonction de $q$ est donc la transformée de Fourier du propagateur. Pour de l'eau
libre, $\bar P$ est une gaussienne de variance $2D_0\Delta$, dont la transformée de Fourier est
encore une gaussienne, $E = e^{-q^2D_0\Delta}$.

Dans un pore fermé, aux temps longs, la position de départ $x_0$ et la position d'arrivée $x$ sont
des tirages indépendants de la densité uniforme $\rho(x)$ du pore. On remplace alors le propagateur
par le produit des deux densités :

$$
E(q) = \iint \rho(x_0)\,\rho(x)\;e^{\,iq(x - x_0)}\;dx_0\,dx
= \int\rho(x)\,e^{\,iqx}\,dx \times \int\rho(x_0)\,e^{-iqx_0}\,dx_0
= \big|\tilde\rho(q)\big|^2 .
$$

Le signal ne dépend plus que de la forme du pore, à travers la transformée de Fourier $\tilde\rho$
de sa densité.

## La forme de trois pores

Pour deux parois, la densité vaut $1/a$ entre $-a/2$ et $a/2$, et

$$
\tilde\rho(q) = \frac1a\int_{-a/2}^{a/2}e^{iqx}\,dx = \frac{\sin(qa/2)}{qa/2},
$$

ce qui donne {eq}`eq-r-forme`.

Pour un cylindre de rayon $R$ vu en travers, on intègre sur le disque, en coordonnées polaires. La
moyenne de $e^{iqr\cos\theta}$ sur l'angle vaut $J_0(qr)$, et $\frac{d}{ds}[sJ_1(s)] = sJ_0(s)$, donc

$$
\tilde\rho(q) = \frac{1}{\pi R^2}\int_0^R\!\!\int_0^{2\pi} e^{iqr\cos\theta}\,r\,d\theta\,dr = \frac{2}{R^2}\int_0^R J_0(qr)\,r\,dr = \frac{2}{(qR)^2}\int_0^{qR} s\,J_0(s)\,ds = \frac{2\,J_1(qR)}{qR}.
$$

Pour une sphère de rayon $R$, la moyenne de $e^{iqr\cos\theta}$ sur les directions vaut
$\sin(qr)/(qr)$, et $\int s\sin s\,ds = \sin s - s\cos s$, donc

$$
\tilde\rho(q) = \frac{3}{R^3}\int_0^R \frac{\sin(qr)}{qr}\,r^2\,dr = \frac{3}{(qR)^3}\int_0^{qR} s\sin s\,ds = \frac{3\,\big(\sin qR - qR\cos qR\big)}{(qR)^3}.
$$

En élevant au carré :

```{math}
:label: eq-r-forme-autres
E_{\text{cyl}}(q) = \left[\frac{2\,J_1(qR)}{qR}\right]^2, \qquad
E_{\text{sph}}(q) = \left[\frac{3\,\big(\sin qR - qR\cos qR\big)}{(qR)^3}\right]^2
```

Le signal s'annule là où $\tilde\rho$ s'annule. Pour deux parois, c'est quand $\sin(qa/2) = 0$.
Pour le cylindre, ce sont les zéros de $J_1$. Pour la sphère, c'est quand $\tan qR = qR$. Ces zéros
ne tombent pas au même endroit, et le rapport entre les deux premiers suffit à reconnaître la forme,
quelle que soit sa taille.

| Forme | Zéros | Rapport des deux premiers |
|---|---|---|
| Deux parois | $qa/2 = \pi$, $2\pi$, $3\pi$ | 2 |
| Cylindre | $qR = 3{,}832$, $7{,}016$, $10{,}17$ | 1,83 |
| Sphère | $qR = 4{,}493$, $7{,}725$, $10{,}90$ | 1,72 |

## Aux temps intermédiaires

Entre deux parois, on n'a pas besoin d'attendre les temps longs, car le propagateur est connu à
tout instant ([annexe E](#sec-a-exacte)). On remplace $\bar P$ par $P(x, \Delta \mid x_0)/a$, moyenné
sur les positions de départ. Avec $u = x + a/2$, chaque terme de $P$ donne le carré d'une même
intégrale :

$$
E(q, \Delta) = \frac{1}{a^2}\Big|\int_0^a e^{iqu}\,du\Big|^2 + \frac{2}{a^2}\sum_{n\ge1} e^{-n^2\pi^2D_0\Delta/a^2}\,\Big|\int_0^a\cos\frac{n\pi u}{a}\,e^{iqu}\,du\Big|^2 .
$$

Le premier terme vaut $2(1 - \cos qa)/(qa)^2$. Pour les autres, on écrit le cosinus comme une somme
de deux exponentielles et on utilise $e^{in\pi} = (-1)^n$ :

$$
\int_0^a\cos\frac{n\pi u}{a}\,e^{iqu}\,du = \frac{q\,\big[(-1)^ne^{iqa} - 1\big]}{i\,\big(q^2 - n^2\pi^2/a^2\big)},
\qquad
\Big|\dots\Big|^2 = \frac{2a^2\,(qa)^2\,\big[1 - (-1)^n\cos qa\big]}{\big[(qa)^2 - (n\pi)^2\big]^2}.
$$

On obtient ainsi la formule de Tanner et Stejskal {cite:p}`tanner1968` :

```{math}
:label: eq-r-diffraction-finie
E(q, \Delta) = \frac{2\,[1 - \cos(qa)]}{(qa)^2}
+ 4\,(qa)^2 \sum_{n=1}^{\infty} e^{-n^2\pi^2 D_0\Delta/a^2}\;\frac{1 - (-1)^n\cos(qa)}{\big[(qa)^2 - (n\pi)^2\big]^2}
```

Le premier terme est {eq}`eq-r-forme` écrit autrement, puisque $2(1 - \cos qa) = 4\sin^2(qa/2)$.
Chaque terme de la somme s'amortit avec le mode correspondant de $D(t)$. La somme disparaît quand
$\Delta$ atteint le temps de traversée $a^2/2D_0$ de la partie 2. À ce moment, $E$ ne s'écarte plus
de la forme des temps longs que de 0,004 au plus. C'est la courbe rouge de la @fig-r-diffraction.

(sec-c-guinier)=
## Aux petits q : l'approximation de Guinier

Quand le premier zéro est hors d'atteinte, on développe $\tilde\rho$ aux petits $q$. On place
l'origine au centre du pore, donc $\langle x\rangle = 0$, et
$\tilde\rho(q) = \langle e^{iqx}\rangle \approx 1 - q^2\langle x^2\rangle/2$. En élevant au carré :

```{math}
:label: eq-r-guinier
E(q) \approx 1 - q^2\,\langle x^2\rangle,\qquad
\langle x^2\rangle = \frac{a^2}{12}\ \text{(parois)},\quad \frac{R^2}{4}\ \text{(cylindre)},\quad \frac{R^2}{5}\ \text{(sphère)}
```

où $\langle x^2\rangle$ est la variance de la position dans le pore, le long du gradient. Pour le
disque, $\langle r^2\rangle = \frac{2}{R^2}\int_0^R r^3\,dr = R^2/2$, partagé entre deux directions.
Pour la sphère, $\langle r^2\rangle = \frac{3}{R^3}\int_0^R r^4\,dr = 3R^2/5$, partagé entre trois.

C'est l'approximation de Guinier, utilisée pour la diffusion des rayons X aux petits angles. Une
régression de $\ln E$ en fonction de $q^2$ donne $\langle x^2\rangle$, donc une taille, mais pas la
forme. Avec $b = q^2\Delta$, elle donne aussi $\text{ADC} = -\ln E/b = \langle x^2\rangle/\Delta$, et
pour deux parois on retrouve le plafond $a^2/12\Delta$ de l'annexe E.

(sec-c-kurtosis)=
## Le kurtosis

On poursuit le développement {eq}`eq-r-cumulant` d'un terme. Avec $b = q^2\Delta$ et
$D = \langle\Delta x^2\rangle/2\Delta$, le terme en $q^4$ vaut
$\frac{q^4}{24}\,K\langle\Delta x^2\rangle^2 = \frac{1}{6}\,b^2D^2K$, ce qui donne {eq}`eq-r-kurtosis`
avec

$$
K = \frac{\langle\Delta x^4\rangle}{\langle\Delta x^2\rangle^2} - 3 .
$$

### Plusieurs compartiments gaussiens

Si chaque compartiment donne $e^{-bD_i}$, on développe chaque exponentielle au second ordre, puis le
logarithme :

$$
\ln\sum_i f_ie^{-bD_i} = \ln\Big(1 - b\langle D\rangle + \frac{b^2}{2}\langle D^2\rangle - \dots\Big)
= -b\langle D\rangle + \frac{b^2}{2}\big(\langle D^2\rangle - \langle D\rangle^2\big) + \dots
$$

avec $\langle D\rangle = \sum f_iD_i$ et $\langle D^2\rangle = \sum f_iD_i^2$. Le terme en $b^2$ est
la variance des $D$. En identifiant avec {eq}`eq-r-kurtosis`, on trouve
$K = 3\,\text{Var}(D)/\langle D\rangle^2$, {eq}`eq-r-k-compartiments`. Par exemple, 70 % d'eau à
$D = 0{,}5$ µm²/ms et 30 % à $D = 2{,}0$ µm²/ms donnent $\langle D\rangle = 0{,}95$ µm²/ms,
$\text{Var}(D) = 0{,}47$ et $K = 1{,}57$.

(sec-c-jensen)=
### Pourquoi l'ADC baisse quand b augmente

Pour ces compartiments, on mesure $\text{ADC}(b) = -\ln E(b)/b$. La fonction $e^{-bD}$ est convexe
en $D$, donc la moyenne des exponentielles dépasse l'exponentielle de la moyenne (inégalité de
Jensen) :

$$
E(b) = \sum_i f_i\,e^{-bD_i} \;\ge\; e^{-b\langle D\rangle} \qquad\Longrightarrow\qquad \text{ADC}(b) \le \langle D\rangle .
$$

L'égalité n'a lieu que si tous les $D_i$ sont égaux. Il y a mieux. La dérivée seconde de $\ln E$
vaut la variance des $D_i$ pondérés par $f_ie^{-bD_i}$, qui est positive. $\ln E$ est donc une
courbe convexe qui part de 0, et la pente de la corde qui la relie à l'origine, $-\text{ADC}(b)$,
remonte quand $b$ augmente. L'ADC baisse donc quand $b$ augmente. Dans l'exemple précédent, il vaut
0,85 µm²/ms à $b = 500$ s/mm², 0,77 à 1000 et 0,67 à 2000. Aux grands $b$, l'eau rapide a disparu du
signal, et il ne reste que l'eau lente. C'est pourquoi un ADC n'a de sens qu'avec le $b$ qui a servi
à le mesurer.

### Un pore fermé seul

Aux temps longs entre deux parois, $E = [\sin x/x]^2$ avec $x = qa/2$. On développe
$\sin x/x = 1 - x^2/6 + x^4/120$, puis le logarithme :

$$
\ln E = 2\ln\Big(1 - \frac{x^2}{6} + \frac{x^4}{120}\Big) = 2\Big(-\frac{x^2}{6} + \frac{x^4}{120} - \frac{x^4}{72}\Big) = -\frac{x^2}{3} - \frac{x^4}{90} + \dots
$$

Le premier terme vaut $-q^2a^2/12$, ce qui correspond à $\langle\Delta x^2\rangle = a^2/6$. Le second
vaut $-q^4a^4/1440$ et doit être égal à $\frac{q^4}{24}\langle\Delta x^2\rangle^2K = \frac{q^4a^4}{864}K$,
d'où $K = -864/1440 = -0{,}6$.

On peut aussi le voir directement. Le déplacement est la différence de deux positions uniformes,
donc sa répartition est triangulaire. Comme $\langle x^4\rangle = a^4/80$, on a
$\langle\Delta x^4\rangle = 2\langle x^4\rangle + 6\langle x^2\rangle^2 = a^4/15$. Le rapport
$\langle\Delta x^4\rangle/\langle\Delta x^2\rangle^2$ vaut donc $36/15 = 2{,}4$, et $K = -0{,}6$. Les
déplacements d'un pore fermé ne dépassent jamais sa taille, d'où moins de grands déplacements qu'une
gaussienne et un kurtosis négatif.

(sec-c-echange)=
## L'échange : le modèle de Kärger

Le modèle de Kärger décrit deux compartiments bien mélangés qui échangent leur eau
{cite:p}`karger1988`. On note $p$ la fraction intracellulaire, $D_i$ et $D_e$ les coefficients de
diffusion, et $\tau_i$, $\tau_e$ les temps de séjour moyens dans chaque compartiment. À l'équilibre,
autant d'eau sort des cellules qu'il en entre, donc $p/\tau_i = (1-p)/\tau_e$. Avec des impulsions
brèves, les aimantations $m_i$ et $m_e$ évoluent pendant $\Delta$ selon

```{math}
:label: eq-r-karger
\frac{dm_i}{dt} = -q^2D_i\,m_i - \frac{m_i}{\tau_i} + \frac{m_e}{\tau_e},\qquad
\frac{dm_e}{dt} = -q^2D_e\,m_e - \frac{m_e}{\tau_e} + \frac{m_i}{\tau_i}
```

avec $m_i(0) = p$, $m_e(0) = 1 - p$ et $E = m_i(\Delta) + m_e(\Delta)$. Chaque compartiment perd du
signal par diffusion, perd l'eau qui en sort et gagne celle qui y entre. Ce système linéaire a deux
valeurs propres,

$$
\lambda_\pm = -\frac12\Big[q^2(D_i + D_e) + \frac{1}{\tau_i} + \frac{1}{\tau_e}\Big] \pm \frac12\sqrt{\Big[q^2(D_e - D_i) + \frac{1}{\tau_e} - \frac{1}{\tau_i}\Big]^2 + \frac{4}{\tau_i\tau_e}} ,
$$

et $E$ est une somme de deux exponentielles $e^{\lambda_\pm\Delta}$. Sans échange, les deux valeurs
propres valent $-q^2D_i$ et $-q^2D_e$, et on retrouve les deux compartiments séparés. Avec un
échange infiniment rapide, on obtient une seule exponentielle $e^{-b\langle D\rangle}$.

(sec-c-k-delta)=
## Le kurtosis en fonction du temps de diffusion

Le modèle de Kärger a une lecture simple, molécule par molécule. Chaque molécule saute au hasard d'un
compartiment à l'autre. Son coefficient de diffusion $D(s)$ vaut $D_i$ ou $D_e$ selon l'endroit où
elle se trouve à l'instant $s$. Sachant ce parcours, son déplacement pendant $\Delta$ est une somme de
petits pas gaussiens indépendants de variance $2D(s)\,ds$. Il est donc gaussien, de variance
$2\int_0^\Delta D(s)\,ds = 2\Delta\,\bar D$, où $\bar D$ est le coefficient moyen vu par cette
molécule pendant la mesure. Sa contribution au signal vaut $e^{-q^2\Delta\bar D} = e^{-b\bar D}$, et

$$
E = \big\langle e^{-b\bar D}\big\rangle .
$$

C'est la même formule que pour des compartiments sans échange, sauf que chaque molécule apporte son
propre $\bar D$ au lieu du $D$ de son compartiment. Le développement fait plus haut pour plusieurs
compartiments gaussiens donne donc

$$
D = \langle\bar D\rangle, \qquad K = 3\,\frac{\text{Var}(\bar D)}{\langle D\rangle^2}.
$$

La moyenne ne dépend pas de l'échange. À chaque instant, une fraction $p$ des molécules est dans
les cellules, donc $\langle\bar D\rangle = pD_i + (1 - p)D_e = \langle D\rangle$. Dans la
@fig-r-echange, le $D$ affiché reste bien égal à cette moyenne quel que soit l'échange. Tout l'effet
de l'échange passe par la variance de $\bar D$,

$$
\text{Var}(\bar D) = \frac{1}{\Delta^2}\int_0^\Delta\!\!\int_0^\Delta \text{Cov}\big[D(s_1), D(s_2)\big]\,ds_1\,ds_2 .
$$

Il faut savoir combien de temps une molécule garde la mémoire de son compartiment. Soit $P(s)$ la
probabilité d'être dans les cellules au temps $s$. Elle évolue selon
$dP/ds = -P/\tau_i + (1 - P)/\tau_e$, donc elle revient vers $p$ de façon exponentielle, avec le
taux $1/\tau_i + 1/\tau_e$. Le temps de retour est le temps d'échange

$$
\tau_{ex} = \frac{1}{1/\tau_i + 1/\tau_e} = \frac{\tau_i\,\tau_e}{\tau_i + \tau_e} = \tau_i\,(1 - p),
$$

et la covariance s'efface au même rythme,
$\text{Cov}[D(s_1), D(s_2)] = \text{Var}(D)\,e^{-|s_1 - s_2|/\tau_{ex}}$. Il reste une intégrale simple,
avec $u = \Delta/\tau_{ex}$ :

$$
\text{Var}(\bar D) = \frac{2\,\text{Var}(D)}{\Delta^2}\int_0^\Delta(\Delta - s)\,e^{-s/\tau_{ex}}\,ds = \text{Var}(D)\;\frac{2\,\big(u - 1 + e^{-u}\big)}{u^2}.
$$

En divisant par $\langle D\rangle^2$ et en multipliant par 3, on trouve {eq}`eq-r-k-echange`. Cette
formule est exacte dans le modèle de Kärger, et Fieremans et ses collègues l'ont testée par
simulation dans des tissus plus réalistes {cite:p}`fieremans2010`. Dans la @fig-r-echange, elle se
superpose au kurtosis calculé à partir de la solution complète de {eq}`eq-r-karger`.

Les deux limites se lisent directement sur la formule.

- Si $\Delta \ll \tau_{ex}$, on développe $e^{-u}$ et on trouve $K \approx K_0(1 - u/3)$. Le
  kurtosis commence à baisser linéairement avec $\Delta$.
- Si $\Delta \gg \tau_{ex}$, on trouve $K \approx 2K_0\,\tau_{ex}/\Delta$. Le kurtosis décroît comme
  $1/\Delta$, et le produit $K\Delta$ tend vers $2K_0\tau_{ex}$. C'est ainsi qu'on lit $\tau_{ex}$
  sur des mesures à plusieurs $\Delta$.

:::{iframe} /figures/echange.html
:label: fig-r-echange
:class: fig-echange
:width: 100%
:title: Deux compartiments qui échangent leur eau
:placeholder: ../img/placeholders/echange.png

À gauche, le signal en fonction de $b$ sans échange (vert), avec l'échange réglé (rouge, solution
exacte de {eq}`eq-r-karger`) et avec un échange infiniment rapide (gris). À droite, le kurtosis en
fonction de $\Delta$, tiré de la solution exacte (rouge) et donné par la formule {eq}`eq-r-k-echange`
(pointillés bleus). *Source : figure interactive `figures/echange.html`.*
:::

## Du temps de séjour à la perméabilité

Le flux d'eau à travers une membrane de surface $S$ et de perméabilité $\kappa$ vaut $\kappa S$ fois
la concentration. Il vide un compartiment de volume $V$ en un temps $\tau_i = V/(\kappa S)$. Pour
une sphère de diamètre $d_c$, $V/S = d_c/6$, donc $\kappa = d_c/(6\tau_i)$. Par exemple, des cellules
de 10 µm avec un temps de séjour de 100 ms ont $\kappa = 0{,}017$ µm/ms, soit $1{,}7\times10^{-5}$ m/s.
Une méthode dédiée, l'imagerie d'échange par filtrage (FEXI), mesure directement la vitesse à
laquelle l'équilibre se rétablit entre une population d'eau lente et une population rapide
{cite:p}`lasic2011`.
