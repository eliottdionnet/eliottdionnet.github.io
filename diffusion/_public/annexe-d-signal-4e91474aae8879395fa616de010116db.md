---
title: Annexe D — Du mouvement au signal
short_title: D. Du mouvement au signal
description: Démonstrations sur le lien entre le mouvement de l'eau et le signal. Loi d'Einstein, valeur de b, développement en cumulants, approximation de la phase gaussienne pour deux parois et un cylindre, régime des gradients longs, limite de résolution des axones, bruit sur l'ADC et choix de b, bruit de Rice, gradients oscillants.
numbering:
  heading_2: true
  figure:
    enumerator: "D.%s"
  equation:
    enumerator: "D.%s"
---

Le chapitre décrit le mouvement des molécules par $D(t)$. Cette annexe montre comment ce mouvement
devient un signal, ce que la séquence mesure vraiment quand ses gradients durent un certain temps,
et comment le bruit de l'image déforme la mesure.

(sec-b-einstein)=
## La loi d'Einstein

Une molécule d'eau fait un pas de longueur $\ell$ tous les $\tau$, dans une direction au hasard.
Selon $x$, chaque pas vaut $+\ell$ ou $-\ell$ avec la même probabilité, et les pas sont
indépendants. Après $N = t/\tau$ pas, le déplacement est une somme de $N$ termes de moyenne nulle et
de variance $\ell^2$. Les variances de termes indépendants s'additionnent, donc

$$
\langle\Delta x^2\rangle = N\,\ell^2 = \frac{\ell^2}{\tau}\,t = 2\,D_0\,t, \qquad D_0 = \frac{\ell^2}{2\tau}.
$$

Le déplacement quadratique moyen croît en proportion du temps, et non comme le carré du temps,
comme ce serait le cas pour un mouvement en ligne droite. D'après le théorème central limite, la
répartition des déplacements est une gaussienne de variance $2D_0t$. En trois dimensions, chaque
direction se comporte de la même façon, et $\langle r^2\rangle = 6D_0t$. C'est l'eau libre de la
[partie 2](#sec-r-dt).

(sec-b-valeur-b)=
## La valeur de b

Un gradient $g(t)$ décale de $\gamma g(t)\,x$ la fréquence d'une molécule placée en $x$. À la fin de
la séquence, sa phase vaut

$$
\varphi = \gamma\int_0^T g(t)\,x(t)\,dt ,
$$

où l'on compte $g$ négativement avant l'impulsion de 180°, puisque celle-ci inverse les phases
accumulées. La condition d'écho $\int_0^T g\,dt = 0$ garantit qu'une molécule immobile retrouve sa
phase. On note $F(t) = \int_0^t g$, qui vaut zéro au début et à la fin de la séquence. Une
intégration par parties donne

$$
\varphi = \gamma\big[F\,x\big]_0^T - \gamma\int_0^T F(t)\,dx(t) = -\gamma\int_0^T F(t)\,dx(t).
$$

Seule compte donc la façon dont la molécule bouge, et pas l'endroit où elle se trouve. Pour de l'eau
libre, les petits déplacements $dx$ sont gaussiens, indépendants et de variance $2D_0\,dt$. La phase
est une somme de termes gaussiens indépendants, donc elle est gaussienne, de variance

$$
\langle\varphi^2\rangle = 2D_0\,\gamma^2\int_0^T F(t)^2\,dt .
$$

Pour une phase gaussienne de moyenne nulle, la moyenne de $e^{i\varphi}$ vaut
$e^{-\langle\varphi^2\rangle/2}$. Le signal vaut donc $S = S_0\,e^{-bD_0}$ avec

$$
b = \gamma^2\int_0^T F(t)^2\,dt .
$$

Dans la séquence de Stejskal-Tanner, $F$ monte linéairement jusqu'à $G\delta$ pendant le premier
lobe, reste constant jusqu'au second, puis redescend à zéro. Les trois morceaux donnent

$$
b = \gamma^2G^2\left[\int_0^\delta t^2\,dt + \delta^2(\Delta - \delta) + \int_0^\delta t^2\,dt\right] = \gamma^2G^2\left[\frac{\delta^3}{3} + \delta^2(\Delta - \delta) + \frac{\delta^3}{3}\right] = \gamma^2G^2\delta^2\Big(\Delta - \frac{\delta}{3}\Big),
$$

ce qui est {eq}`eq-r-signal`.

(sec-b-gpa)=
## Impulsions brèves et lobes longs

### Avec des impulsions brèves

Si les lobes sont très courts, chacun photographie la position des molécules. La phase vaut alors
$q\,\Delta x$, avec $q = \gamma G\delta$, et le signal normalisé $E = S/S_0$, la fraction de signal qui reste, vaut
$E = \langle e^{iq\Delta x}\rangle$. On développe
l'exponentielle. Les moments impairs sont nuls, car un déplacement vers la droite est aussi probable
qu'un déplacement vers la gauche :

$$
E = 1 - \frac{q^2}{2}\langle\Delta x^2\rangle + \frac{q^4}{24}\langle\Delta x^4\rangle - \dots
$$

On prend ensuite le logarithme, avec $\ln(1 + \varepsilon) = \varepsilon - \varepsilon^2/2 + \dots$
Au carré, $\varepsilon^2$ apporte un terme $\frac{q^4}{4}\langle\Delta x^2\rangle^2$, d'où

```{math}
:label: eq-r-cumulant
\ln E = -\frac{q^2}{2}\,\langle\Delta x^2\rangle + \frac{q^4}{24}\Big(\langle\Delta x^4\rangle - 3\langle\Delta x^2\rangle^2\Big) - \dots
```

Avec $b = q^2\Delta$, le premier terme vaut $-q^2D(\Delta)\Delta = -b\,D(\Delta)$. Aux faibles $b$,
l'ADC est donc exactement $D(\Delta)$. Le second terme est nul pour une gaussienne, puisque
$\langle\Delta x^4\rangle = 3\langle\Delta x^2\rangle^2$ dans ce cas. Il mesure l'écart à la
gaussienne, c'est le kurtosis de la [partie 3](#sec-r-compartiments).

### Avec des lobes de durée finie

Si les lobes durent, la molécule bouge pendant chacun d'eux. L'approximation de la phase gaussienne
suppose que $\varphi$ reste gaussienne. C'est exact pour l'eau libre, et c'est une bonne
approximation dans un pore tant que l'atténuation reste modérée. On a alors
$\ln E = -\langle\varphi^2\rangle/2$, avec

$$
\langle\varphi^2\rangle = \gamma^2\iint g(t_1)\,g(t_2)\,\langle x_1x_2\rangle\,dt_1\,dt_2 ,
$$

où $x_1 = x(t_1)$ et $x_2 = x(t_2)$. On écrit
$\langle x_1x_2\rangle = \tfrac12\big(\langle x_1^2\rangle + \langle x_2^2\rangle - \langle(x_1 - x_2)^2\rangle\big)$.
Les deux premiers termes ne dépendent que d'un des deux temps, et ils s'annulent dans l'intégrale
grâce à $\int g = 0$. Il reste

```{math}
:label: eq-r-gpa
\ln E \approx \frac{\gamma^2}{4}\iint g(t_1)\,g(t_2)\;\big\langle[x(t_1) - x(t_2)]^2\big\rangle\;dt_1\,dt_2
```

Le signal est une moyenne du déplacement quadratique moyen sur tous les écarts de temps que
contient la forme du gradient.

On peut vérifier cette formule sur l'eau libre, où $\langle[x(t_1) - x(t_2)]^2\rangle = 2D_0|t_1 - t_2|$.
On écrit $g = F'$ et on intègre deux fois par parties. Comme $\partial^2|t_1 - t_2|/\partial t_1\partial t_2 = -2\,\delta(t_1 - t_2)$,
on obtient $\iint g_1g_2\,|t_1 - t_2| = -2\int F^2$, et donc $\ln E = -\gamma^2D_0\int F^2 = -bD_0$.
On retrouve bien la valeur de $b$.

### Entre deux parois

Entre deux parois, on remplace le déplacement par $2[C(0) - C(|t_1 - t_2|)]$, avec
{eq}`eq-r-correlation`. On note $\beta_k = k^2\pi^2D_0/a^2$ et $c_k = 8a^2/(k^4\pi^4)$. Le terme
constant $C(0)$ s'annule encore grâce à $\int g = 0$, et il reste

$$
\ln E = -\frac{\gamma^2}{2}\sum_{k\ \text{impair}} c_k \iint g(t_1)\,g(t_2)\,e^{-\beta_k|t_1 - t_2|}\,dt_1\,dt_2 .
$$

Le gradient vaut $+G$ pendant le premier lobe et $-G$ pendant le second, en comptant l'effet de
l'impulsion de 180°. L'intégrale double se coupe en deux morceaux. Quand $t_1$ et $t_2$ sont dans le
même lobe,

$$
\int_0^\delta\!\!\int_0^\delta e^{-\beta|t_1 - t_2|}\,dt_1\,dt_2 = 2\int_0^\delta\frac{1 - e^{-\beta t_1}}{\beta}\,dt_1 = \frac{2}{\beta^2}\big(\beta\delta - 1 + e^{-\beta\delta}\big),
$$

et il y a deux lobes. Quand $t_1$ et $t_2$ sont dans deux lobes différents, le produit des
gradients vaut $-G^2$, et

$$
\int_0^\delta\!\!\int_\Delta^{\Delta + \delta} e^{-\beta(t_2 - t_1)}\,dt_2\,dt_1 = \frac{1}{\beta^2}\big(e^{-\beta(\Delta - \delta)} + e^{-\beta(\Delta + \delta)} - 2e^{-\beta\Delta}\big),
$$

compté deux fois. Au total,

```{math}
:label: eq-r-gpa-plans
\ln E = -\frac{\gamma^2G^2}{2}\sum_{k\ \text{impair}} c_k\,I(\beta_k),\qquad
I(\beta) = \frac{4}{\beta^2}\big(\beta\delta - 1 + e^{-\beta\delta}\big) - \frac{2}{\beta^2}\big(e^{-\beta(\Delta - \delta)} + e^{-\beta(\Delta + \delta)} - 2e^{-\beta\Delta}\big)
```

### Dans un cylindre

Dans un cylindre de rayon $R$, avec un gradient perpendiculaire à son axe, le même calcul fait
intervenir les modes de la diffusion dans un disque. Ils s'écrivent avec la fonction de Bessel
$J_1$, et la condition de flux nul à la paroi fait apparaître les zéros $x_m$ de $J_1'$ ($1{,}841$,
$5{,}331$, $8{,}536$…). Avec $\alpha_m = x_m/R$, on obtient la formule de van Gelderen
{cite:p}`vangelderen1994` :

```{math}
:label: eq-r-cylindre
\ln E_\perp = -2\gamma^2G^2\sum_m \frac{1}{\alpha_m^2\,(R^2\alpha_m^2 - 1)}
\left[\frac{2\delta}{D_0\alpha_m^2} - \frac{2 + e^{-D_0\alpha_m^2(\Delta - \delta)} - 2e^{-D_0\alpha_m^2\delta} - 2e^{-D_0\alpha_m^2\Delta} + e^{-D_0\alpha_m^2(\Delta + \delta)}}{(D_0\alpha_m^2)^2}\right]
```

Ces deux formules ont été vérifiées par une simulation de Monte-Carlo, avec un écart de quelques
pour cent. La @fig-r-gpa montre l'ADC qu'elles prédisent, selon $\Delta$ et selon la taille du pore.

:::{iframe} /figures/gpa-adc.html
:label: fig-r-gpa
:class: fig-gpa-adc
:width: 100%
:title: Ce que la séquence mesure vraiment
:placeholder: ../img/placeholders/gpa-adc.png

L'ADC mesuré, divisé par $D_0$, entre deux parois ou en travers d'un cylindre, selon l'écart
$\Delta$ entre les lobes (à gauche) et selon la taille du pore (à droite). En bleu l'eau libre, en
rouge des impulsions brèves, pour lesquelles l'ADC vaut $D(\Delta)$, et en violet des lobes de
durée $\delta$. *Source : figure interactive `figures/gpa-adc.html`, équations {eq}`eq-r-gpa-plans`
et {eq}`eq-r-cylindre`.*
:::

### Pourquoi des lobes longs rétrécissent le pore

Prenons deux parois distantes de 10 µm, avec $\delta = 20$ ms et $\Delta = 30$ ms. Des impulsions
brèves donneraient $\text{ADC} = 0{,}14\,D_0$, mais des lobes de 20 ms donnent $0{,}07\,D_0$, deux
fois moins. On le comprend en reprenant la phase. Le gradient vaut $+G$ pendant le premier lobe et
$-G$ pendant le second, donc

$$
\varphi = \gamma G\Big(\int_{\text{lobe 1}} x\,dt - \int_{\text{lobe 2}} x\,dt\Big) = \gamma G\delta\,(m_1 - m_2),
$$

où $m_1$ et $m_2$ sont les positions moyennes de la molécule pendant les deux lobes, et non ses
positions à un instant donné. Pendant un lobe long, la molécule fait plusieurs allers-retours, et
sa position moyenne reste près du centre. Les phases sont donc moins dispersées, et le pore paraît
plus petit. La @fig-r-ex-lobe le montre molécule par molécule.

:::{iframe} /figures/ex-moyenne-lobe.html
:label: fig-r-ex-lobe
:class: fig-ex-moyenne-lobe
:width: 100%
:title: Pourquoi des lobes longs rétrécissent le pore
:placeholder: ../img/placeholders/ex-moyenne-lobe.png

À gauche, une molécule entre deux parois distantes de 10 µm pendant la séquence. Les bandes bleues
sont les lobes, et les traits violets sa position moyenne pendant chacun d'eux. À droite, la
répartition de $m_2 - m_1$ sur 2000 molécules (violet), comparée au déplacement instantané que
verraient des impulsions brèves (gris). Faites d'abord votre prédiction, puis faites varier
$\delta$. *Source : figure interactive `figures/ex-moyenne-lobe.html`.*
:::

## Le régime des gradients longs

Quand $\delta$ est long devant le temps de corrélation de la position, {eq}`eq-r-gpa` se simplifie.
Pendant un lobe, le gradient crée un décalage de fréquence $\gamma G\,x(t)$ qui fluctue au rythme
des allers-retours. Sa variance vaut $\gamma^2G^2a^2/12$. Son temps de corrélation vaut

$$
\tau_c = \frac{1}{C(0)}\int_0^\infty C(t)\,dt = \frac{12}{a^2}\sum_{k\ \text{impair}}\frac{8a^2}{k^4\pi^4}\cdot\frac{a^2}{k^2\pi^2D_0} = \frac{96\,a^2}{\pi^6D_0}\cdot\frac{\pi^6}{960} = \frac{a^2}{10\,D_0},
$$

d'après {eq}`eq-r-correlation` et $\sum_{k\text{ impair}} 1/k^6 = \pi^6/960$. Une fréquence qui
fluctue vite déphase les spins comme une relaxation, au taux $\gamma^2G^2\langle x^2\rangle\tau_c$,
pendant la durée $2\delta$ des deux lobes. On obtient la même chose à partir de
{eq}`eq-r-gpa-plans`, car $I(\beta) \approx 4\delta/\beta$ quand $\beta\delta \gg 1$. Le résultat est

```{math}
:label: eq-r-long
\ln E \approx -\frac{\gamma^2G^2\,\delta\,a^4}{60\,D_0}
\qquad\text{(deux parois)}, \qquad
\ln E_\perp \approx -\frac{7}{48}\,\frac{\gamma^2G^2\,\delta\,R^4}{D_0}\qquad\text{(cylindre)}
```

Le résultat pour le cylindre se déduit de {eq}`eq-r-cylindre` en ne gardant que le terme en
$2\delta/(D_0\alpha_m^2)$, avec $\sum_m 1/\big(x_m^4(x_m^2 - 1)\big) = 7/192$ {cite:p}`neuman1974`.
Le signal ne dépend plus de $\Delta$, et l'atténuation est inversement proportionnelle à $D_0$. Une
molécule rapide moyenne mieux les écarts de fréquence qu'elle traverse. C'est le rétrécissement
par le mouvement, le même mécanisme qui allonge $T_2$ dans les liquides.

Cette limite demande des lobes nettement plus longs que $\tau_c$. Entre deux parois de 10 µm,
$\tau_c = 5$ ms, et avec des lobes de 20 ms la formule surestime encore l'atténuation d'un tiers.
Dans un axone de quelques micromètres, $\tau_c$ est inférieur à la milliseconde, et la formule est
alors très bonne.

(sec-b-dmin)=
## La limite de résolution des axones

D'après {eq}`eq-r-long`, la perte de signal en travers d'un axone de diamètre $d = 2R$ vaut

$$
1 - E_\perp \approx \frac{7}{48}\,\frac{\gamma^2G^2\,\delta}{D_0}\Big(\frac{d}{2}\Big)^4 = \frac{7\,\gamma^2G^2\,\delta\,d^4}{768\,D_0}.
$$

On ne peut distinguer l'axone d'un axone de diamètre nul que si cette perte dépasse la plus petite
baisse détectable $\bar\sigma$, par exemple deux fois le bruit relatif. En résolvant
$1 - E_\perp = \bar\sigma$, on obtient le diamètre minimal
{cite:p}`nilsson2017`,

```{math}
:label: eq-r-dmin
d_{\min} = \left(\frac{768}{7}\;\frac{\bar\sigma\,D_0}{\gamma^2G^2\,\delta}\right)^{1/4}
```

Prenons $D_0 = 2$ µm²/ms, $\delta = 20$ ms et $\bar\sigma = 0{,}02$. À 80 mT/m,
$\gamma G = 0{,}0214$ rad·ms⁻¹·µm⁻¹ et $d_{\min} = 4{,}7$ µm. À 300 mT/m, $d_{\min} = 2{,}4$ µm.
Comme $d_{\min}$ varie comme $G^{-1/2}$, il faudrait des gradients 16 fois plus forts pour diviser
$d_{\min}$ par 4. Or la plupart des axones du cerveau mesurent de 0,2 à 2 µm. Leur diamètre reste
donc hors de portée, et les modèles de la substance blanche les traitent comme des bâtons de
diamètre nul {cite:p}`zhang2012,novikov2019`.

(sec-b-bruit-adc)=
## Le bruit sur l'ADC et le choix de b

On calcule l'ADC à partir d'une image à $b = 0$ et d'une image à $b$,
$\text{ADC} = (\ln S_0 - \ln S_b)/b$. On note $\sigma$ le bruit de chaque image et
$\text{SNR} = S_0/\sigma$. Pour un petit bruit, une erreur $\delta S$ sur $S$ donne une erreur
$\delta S/S$ sur $\ln S$. Les deux images ont des bruits indépendants, dont les variances
s'additionnent :

$$
\sigma_{\text{ADC}}^2 = \frac{1}{b^2}\left(\frac{\sigma^2}{S_0^2} + \frac{\sigma^2}{S_b^2}\right), \qquad S_b = S_0\,e^{-b\,\text{ADC}},
$$

d'où

```{math}
:label: eq-r-sigma-adc
\sigma_{\text{ADC}} \approx \frac{\sqrt{1 + e^{2b\,\text{ADC}}}}{b\cdot\text{SNR}}
```

C'est le bruit utilisé dans la @fig-r-ajust-dt. Il est plus grand quand $D$ est grand, donc aux
temps courts. La droite des temps courts est ainsi moins précise que la queue des temps longs.

Cette formule explique aussi le choix de $b$ en clinique. Si $b$ est trop petit, le signal baisse à
peine et la différence entre les deux images se perd dans le bruit. Si $b$ est trop grand, l'image à
$b$ n'a presque plus de signal. Entre les deux, on pose $x = b\,\text{ADC}$ et on cherche le minimum
de $(1 + e^{2x})/x^2$. La dérivée s'annule quand $e^{2x}(x - 1) = 1$, soit $x \approx 1{,}1$. Le
meilleur choix est donc $b \approx 1{,}1/\text{ADC}$, qui fait tomber le signal à $e^{-1{,}1} = 33$ %.
Pour un ADC de 0,8 µm²/ms, cela donne $b \approx 1400$ s/mm², proche des 1000 s/mm² des
protocoles cliniques.

(sec-b-rice)=
## Le bruit de Rice et le plancher du bruit

Une image de diffusion est une image en module. La machine reconstruit un signal complexe, dont la
partie réelle et la partie imaginaire reçoivent chacune un bruit gaussien indépendant de variance
$\sigma^2$. Si le vrai signal vaut $A$, on mesure

$$
M = \sqrt{(A + n_1)^2 + n_2^2}.
$$

Sans signal, $A = 0$, et $M$ est la distance à l'origine d'un point gaussien du plan. En passant en
coordonnées polaires, la densité $\frac{1}{2\pi\sigma^2}e^{-M^2/2\sigma^2}$ est multipliée par le
périmètre $2\pi M$, et on obtient la loi de Rayleigh

$$
p(M) = \frac{M}{\sigma^2}\,e^{-M^2/2\sigma^2}, \qquad \langle M\rangle = \int_0^\infty \frac{M^2}{\sigma^2}\,e^{-M^2/2\sigma^2}\,dM = \sigma\sqrt{\frac{\pi}{2}} \approx 1{,}25\,\sigma .
$$

C'est le plancher du bruit. Une image en module n'est jamais nulle en moyenne, même sans signal.
C'est une moyenne et non un minimum, car $M$ peut prendre toutes les valeurs de 0 à l'infini. Une
mesure isolée peut donc tomber sous le plancher.

Avec beaucoup de signal, $A \gg \sigma$, on développe la racine au second ordre :

$$
M = A\sqrt{1 + \frac{2n_1}{A} + \frac{n_1^2 + n_2^2}{A^2}} \approx A + n_1 + \frac{n_2^2}{2A},
\qquad \langle M\rangle \approx A + \frac{\sigma^2}{2A}.
$$

Le bruit est alors presque gaussien, avec un petit biais positif.

Entre les deux, la loi exacte est celle de Rice,
$p(M) = \frac{M}{\sigma^2}\,e^{-(M^2 + A^2)/2\sigma^2}\,I_0\big(AM/\sigma^2\big)$, dont la moyenne vaut

```{math}
:label: eq-b-rice
\langle M\rangle = \sigma\sqrt{\frac{\pi}{2}}\;e^{-x/2}\Big[(1 + x)\,I_0\Big(\frac x2\Big) + x\,I_1\Big(\frac x2\Big)\Big],\qquad x = \frac{A^2}{2\sigma^2},
```

où $I_0$ et $I_1$ sont des fonctions de Bessel modifiées. Elle redonne $\sigma\sqrt{\pi/2}$ pour
$A = 0$ et $A + \sigma^2/2A$ pour $A \gg \sigma$. C'est la courbe jaune « mesuré » de la
@fig-r-ajust-kurtosis. Aux grands $b$, le vrai signal $A$ continue de baisser, mais $\langle M\rangle$
s'aplatit sur le plancher. La courbe mesurée de $\ln S$ se courbe donc vers le haut. Si on ne corrige
pas ce biais, l'ADC est sous-estimé et le kurtosis surestimé.

(sec-b-ogse)=
## Les gradients oscillants

Un gradient qui oscille à la fréquence $f$ pendant plusieurs périodes est surtout sensible aux
mouvements de période $1/f$. Il mesure le coefficient de diffusion à un temps effectif de l'ordre
de $1/(4f)$ {cite:p}`stepisnik1993`, soit 1 ms à 250 Hz.

Ce gain se paie en pondération. Prenons $g(t) = G\cos(2\pi ft)$ pendant une durée totale $T$ qui
contient un nombre entier de périodes. Alors $F(t) = G\sin(2\pi ft)/(2\pi f)$, dont le carré vaut
en moyenne $G^2/(8\pi^2f^2)$, et

$$
b = \gamma^2\int_0^T F^2\,dt = \frac{\gamma^2G^2\,T}{8\pi^2f^2}.
$$

À amplitude et durée fixées, $b$ diminue comme $1/f^2$. Avec 80 mT/m pendant 40 ms, $b$ vaut
93 s/mm² à 50 Hz, et seulement 3,7 s/mm² à 250 Hz. Il faut 1000 mT/m, une valeur de machine
préclinique, pour atteindre 580 s/mm² à 250 Hz. C'est pourquoi les temps de l'ordre de la
milliseconde restent difficiles à sonder chez le patient.
