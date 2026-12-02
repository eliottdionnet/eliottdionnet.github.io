---
title: Diffusion restreinte
short_title: 4. Diffusion restreinte
description: Chapitre sur la diffusion restreinte au format du mOOC d'IRM quantitative. Coefficient de diffusion dépendant du temps, kurtosis et échange, applications à l'AVC et au grade des gliomes, exercices interactifs. Les démonstrations et l'espace des q sont en annexe.
date: 2026-11-26
numbering:
  heading_2: true
  figure:
    enumerator: "4.%s"
  equation:
    enumerator: "4.%s"
---

(sec-r-intro)=
## Introduction

> Pourquoi l'eau du cerveau semble-t-elle diffuser quatre fois moins vite que
> l'eau pure, et pourquoi encore moins après un AVC ?

À 37 °C, l'eau pure diffuse avec un coefficient $D_0 = 3{,}0 \times 10^{-3}$ mm²/s. Dans la
substance blanche du cerveau, qui contient pourtant 70 % d'eau, la carte d'ADC (coefficient de
diffusion apparent) affiche environ $0{,}7 \times 10^{-3}$ mm²/s, quatre fois moins. Et quelques
minutes après un accident vasculaire cérébral (AVC), cette valeur chute encore d'un tiers, alors
que la quantité d'eau du tissu n'a presque pas changé {cite:p}`moseley1990`.

En effet, pendant la mesure, les molécules d'eau se heurtent aux membranes des
cellules. Le coefficient mesuré ne décrit donc plus seulement l'eau, il décrit aussi la géométrie
dans laquelle elle se déplace. C'est la diffusion restreinte. Elle explique pourquoi l'ADC dépend du tissu et de la séquence, et elle permet de mesurer dans le
signal des longueurs cent fois plus petites que le voxel, comme la taille des cellules.

Ce chapitre s'appuie sur les trois chapitres de base, la séquence au [chapitre 1](#sec-sq-intro),
le signal et la carte d'ADC au [chapitre 2](#sec-sg-intro), et le tenseur au
[chapitre 3](#sec-tn-intro). Nous verrons ici la dépendance au temps du
coefficient de diffusion ([section 2](#sec-r-dt)) et la courbure du signal quand plusieurs
compartiments coexistent ([section 3](#sec-r-compartiments)). La [section 4](#sec-r-applications)
les applique à l'AVC et au grade des gliomes. Chaque partie
se termine par un petit exercice, à faire dans une figure interactive qui vérifie les
réponses. Prédisez toujours avant de manipuler, car c'est l'écart entre ce que l'on attendait et ce
que l'on voit qui fait comprendre. Des [exercices de synthèse](#sec-r-exercices) mélangent les
parties à la fin du chapitre. Les démonstrations sont rassemblées dans les annexes A à C. L'annexe C présente aussi l'espace
des $q$, qui lit la forme des pores dans le signal, mais demande des gradients hors de portée d'une
IRM clinique.

(sec-r-adc-vs-micro)=
### Carte d'ADC et imagerie de la microstructure

On acquiert une image sans pondération ($S_0$) et une image pondérée en diffusion,
et l'on calcule dans chaque voxel le coefficient qui rend compte de la perte de signal :

```{math}
:label: eq-r-signal
S = S_0\,e^{-b\,\text{ADC}}, \qquad
b = \gamma^2G^2\delta^2\Big(\Delta - \frac{\delta}{3}\Big)
```

La valeur $b$ grandit avec l'amplitude $G$ et la durée $\delta$ des deux lobes de gradient, et
avec l'écart $\Delta$ qui les sépare ([annexe B](#sec-b-valeur-b)). La séquence est un écho de spin,
et les deux images sont acquises avec le même temps d'écho. $S_0$ est donc déjà une image pondérée en
$T_2$, et l'image de diffusion est cette image $T_2$ atténuée par le mouvement. Diviser les deux
images élimine tout ce qui ne dépend pas du mouvement : la quantité d'eau, $T_2$, les réglages de la
machine.
L'ADC ne dit donc pas combien d'eau il y a, mais à quel point elle peut bouger.

:::{iframe} /figures/classe-chante.html
:label: fig-r-classe
:class: fig-classe-chante
:width: 100%
:title: La classe qui chante
:placeholder: ../img/placeholders/classe-chante.png

Une classe vue de dessus : les élèves sont les molécules d'eau. Leur aiguille n'est pas la note
mais où chacun en est dans son chant (sa phase), deux aiguilles parallèles chantent à l'unisson.
① Sans gradient, tout le monde chante la même note et les aiguilles restent alignées, c'est le
volume $S_0$. ② Premier lobe : chacun chante plus aigu ou plus grave selon sa place, et son
aiguille avance ou recule d'autant. ③ Pause : tout le monde rechante la même note, les aiguilles
gardent leur décalage, et les élèves se promènent entre les tables. ④ Second lobe : l'inverse,
selon la nouvelle place. ⑤ Les aiguilles sont plus ou moins dispersées, c'est le volume $S$. En bas, le volume au cours du temps et la
comparaison des trois salles ; la case « entendre le chœur » fait entendre le son pendant la
lecture. *Source : figure interactive `figures/classe-chante.html`.*
:::

Les yeux bandés, on n'entend que la classe entière, comme l'IRM n'entend que le voxel entier. Un
élève resté sur place retrouve exactement son aiguille de départ, un élève qui s'est déplacé chante
de nouveau la bonne note, mais à contretemps des autres, et d'autant plus qu'il est allé loin. Le rapport des volumes $S/S_0$ ne dépend plus du nombre
d'élèves, seulement de leurs déplacements, et c'est lui qui donne l'ADC. Plus la salle est encombrée, moins les
élèves vont loin, plus le chœur reste juste, et plus l'ADC est faible. Dans un tissu, les tables
sont les cellules, et l'AVC les fait gonfler. Il y a autant d'eau, mais moins de place pour
bouger.

La carte d'ADC résume ainsi la diffusion par un seul nombre, mesuré à un seul temps de diffusion.
C'est un excellent détecteur de changement, mais elle ne dit pas ce qui a changé. L'imagerie de la microstructure fait varier
ce que la carte d'ADC tient fixe, le temps de diffusion ou la valeur de $q$, puis ajuste un modèle
dont les paramètres ont des unités physiques : une taille en µm, une surface de membrane, un
temps d'échange.

:::{iframe} /figures/tissu-avc.html
:label: fig-r-tissu
:class: fig-tissu-avc
:width: 100%
:title: L'eau entre les cellules
:placeholder: ../img/placeholders/tissu-avc.png

Les mêmes molécules d'eau dans trois tissus simplifiés : de l'eau sans cellule (à gauche), un
tissu sain (au milieu) et le même tissu après un AVC, où les cellules ont gonflé (à droite ; le
bouton « Œdème vasogénique » montre des cellules rétrécies). Trois molécules laissent une trace.
En bas, le coefficient de diffusion mesuré sur 40 ms dans chaque panneau. *Source : figure
interactive `figures/tissu-avc.html`.*
:::

Lancez l'animation de la @fig-r-tissu. Dans l'eau libre, les traces s'étalent largement. Dans le
tissu sain, une molécule extracellulaire suit les couloirs et une molécule intracellulaire rebondit
sur sa membrane, le coefficient est divisé par trois. Après l'AVC, les cellules ont gonflé
jusqu'à presque se toucher, la plupart des molécules sont enfermées, et le coefficient baisse
encore de près de 30 %. Le nombre de molécules n'a pas changé, seule la place qui leur est
laissée a changé.

:::{note} Deux valeurs de $D_0$
Dans tout le chapitre, $D_0$ désigne la diffusion de l'eau sans paroi. Elle vaut
$3{,}0$ µm²/ms pour l'eau libre (eau pure à 37 °C, liquide céphalo-rachidien, eau entre les
cellules) et environ $2$ µm²/ms pour l'eau à l'intérieur des cellules et des axones, déjà un
peu freinée par le cytoplasme, encombré de protéines et de filaments, avant même de toucher une
membrane.
:::

Tout se joue entre la taille $a$ des compartiments et la distance que parcourt
une molécule pendant la mesure, la longueur de diffusion

```{math}
:label: eq-r-ld
\ell_D = \sqrt{2\,D_0\,t}
```

Pour une eau intracellulaire ($D_0 = 2$ µm²/ms), $\ell_D$ vaut 2 µm en 1 ms et 13 µm en 40 ms, de l'ordre de la taille d'une cellule.

### Exercice

**Exercice 1 — La classe qui chante**

a. Avant de lancer la @fig-r-classe, prédisez dans quelle salle le chœur sera le plus juste à
la fin. Dans laquelle l'ADC sera-t-il le plus grand ?

b. Lancez les trois salles et vérifiez. Pourquoi le signal et l'ADC varient-ils en sens inverse ?

c. Dans la @fig-r-tissu, quel panneau correspond à quelle salle ? Sur une image de diffusion, la
lésion d'un AVC apparaît-elle claire ou sombre ? Et sur la carte d'ADC ?

:::{dropdown} Solution
a. Le chœur reste le plus juste dans la salle encombrée ($S/S_0 = 0{,}55$), parce que les élèves y
vont le moins loin. L'ADC est le plus grand dans la salle vide.

b. L'ADC se calcule à partir de la perte de signal, $\text{ADC} = \ln(S_0/S)/b$ : moins il reste
de signal, plus les élèves ont bougé, et plus l'ADC est grand.

c. Eau libre = salle vide, tissu sain = salle avec tables, AVC = salle encombrée. Dans l'AVC, le
signal est conservé : la lésion est claire sur l'image de diffusion et sombre sur la carte d'ADC.
C'est le couple qui signe une diffusion restreinte. À l'inverse, le liquide céphalo-rachidien est
sombre sur l'image de diffusion et clair sur la carte d'ADC.
:::

(sec-r-dt)=
## Diffusion dépendante du temps

> Si l'on fait varier le temps de mesure, que nous apprend la façon dont le
> coefficient de diffusion change sur la taille des cellules et la surface de leurs membranes ?

Dans l'eau libre, le déplacement quadratique moyen croît en proportion du temps,
$\langle\Delta x^2\rangle = 2D_0t$ (loi d'Einstein, [annexe B](#sec-b-einstein)). On généralise
cette relation en définissant, dans n'importe quel milieu, le coefficient de diffusion dépendant
du temps :

```{math}
:label: eq-r-dt
D(t) = \frac{\langle\Delta x^2\rangle(t)}{2\,t}
```

Dans l'eau libre, $D(t) = D_0$ à tout instant. Dès qu'il y a des obstacles, $D(t)$ baisse quand $t$
augmente, parce que plus on attend, plus les molécules ont rencontré de parois. Cette dépendance
au temps est la signature de la diffusion restreinte, et c'est ce que cache le mot apparent.
L'ADC est la valeur de $D(t)$ au temps de diffusion de la séquence.

:::{iframe} /figures/libre-parois.html
:label: fig-r-libre-parois
:class: fig-libre-parois
:width: 100%
:title: Eau libre et eau entre deux parois
:placeholder: ../img/placeholders/libre-parois.png

Les mêmes molécules, avec les mêmes pas au hasard, libres (à gauche) ou enfermées entre deux
parois distantes de $a$ (à droite). En dessous, le déplacement quadratique moyen et $D(t)$ : la
théorie en trait plein, les 400 molécules simulées en points. *Source : figure interactive
`figures/libre-parois.html`.*
:::

Dans la @fig-r-libre-parois, les deux nuages se ressemblent d'abord, puis celui de droite bute
contre les parois, son déplacement plafonne et $D(t)$ décroche de $D_0$. On distingue deux cas.
Quand les molécules sont enfermées pour toujours, comme dans une cellule ou en travers d'un axone,
$D(t)$ tend vers zéro, c'est la diffusion restreinte au sens strict. Quand les couloirs sont
connectés, comme entre les cellules, les molécules peuvent aller partout en faisant des détours, et
$D(t)$ tend vers une valeur non nulle, c'est la diffusion gênée. Un tissu mélange les deux.

### Modélisation du signal

Entre deux parois, $D(t)$ se calcule exactement ([annexe A](#sec-a-exacte)). La @fig-r-regimes
montre ses trois régimes, et chacun dit quelque chose de différent sur la géométrie.

:::{iframe} /figures/dt-regimes.html
:label: fig-r-regimes
:class: fig-dt-regimes
:width: 100%
:title: Les trois régimes de D(t)
:placeholder: ../img/placeholders/dt-regimes.png

$D(t)/D_0$ entre deux parois distantes de $a$ : solution exacte (rouge), limite des temps courts
(tirets), limite des temps longs (pointillés), eau libre (bleu). Le bouton « Pore ouvert : tissu »
montre $D(t)$ dans le tissu simulé de la @fig-r-tissu. *Source : figure interactive
`figures/dt-regimes.html`.*
:::

**Aux temps courts**, seules les molécules parties à moins de $\ell_D$ d'une paroi l'ont
rencontrée. Leur proportion vaut environ $(S/V)\,\ell_D$, la surface des membranes par unité de
volume multipliée par la longueur de diffusion. Elle grandit comme $\sqrt t$, et $D$ s'écarte de
$D_0$ de la même façon {cite:p}`mitra1992` ([annexe A](#sec-a-forme)) :

```{math}
:label: eq-r-court
\boxed{\;\frac{D(t)}{D_0} \approx 1 - \frac{4}{3\sqrt{\pi}\,d}\;\frac{S}{V}\;\sqrt{D_0\,t}\;}
```

où $d$ est la dimension de l'espace (1 pour deux parois, 3 pour une cellule). Sans rien savoir de
la forme des cellules, la pente donne la surface de leurs membranes.

**Aux temps longs, dans un pore fermé**, chaque molécule a exploré tout le compartiment : son
déplacement quadratique moyen plafonne à $a^2/6$ entre deux parois, et

```{math}
:label: eq-r-plafond
D(t) \approx \frac{a^2}{12\,t}
```

$D_0$ a disparu, la diffusion est devenue une règle graduée qui mesure $a$. Ce régime commence vers
le temps de traversée $\tau = a^2/2D_0$, le temps qu'il faut pour aller d'une paroi à l'autre : 25 ms
pour 10 µm. Mais $D$ n'attend pas ce temps pour baisser. Les molécules partent de partout, et la
paroi la plus proche n'est en moyenne qu'à $a/4$, entre deux parois de 10 µm, $D$ a déjà perdu la
moitié de sa valeur à 5 ms. Entre les deux limites, à peu près de $\tau/5$ à $\tau$, s'étend un
régime intermédiaire où aucune formule simple ne marche ([annexe A](#sec-a-regimes)).

**Aux temps longs, dans un milieu connecté**, $D(t)$ tend vers un plateau $D_\infty$, d'autant plus
bas que les détours sont longs. On définit la tortuosité $\lambda$ par

```{math}
:label: eq-r-tortuosite
D_\infty = \frac{D_0}{\lambda^2}
```

Dans l'espace extracellulaire du cerveau, $\lambda \approx 1{,}6$ {cite:p}`sykova2008`
([annexe A](#sec-a-tortuosite)). Le mode tissu de la @fig-r-regimes montre ce plateau : 0,93 µm²/ms pour le tissu sain, 0,69 après
l'AVC, déjà presque atteint à 40 ms. C'est ce plateau que voit la carte d'ADC.

(sec-r-sequence)=
### Ce que mesure la séquence

L'IRM ne mesure pas directement un déplacement. Pendant un lobe de gradient, l'aimantation de
chaque molécule tourne, comme une aiguille, à une vitesse proportionnelle à sa position, dans un
sens d'un côté du pore, dans l'autre sens de l'autre côté. Le second lobe la fait tourner en sens
inverse. Une molécule immobile retrouve donc son angle de départ, et une molécule qui s'est déplacée
garde un angle proportionnel à son déplacement. Le signal est la somme de toutes les aiguilles, donc
plus elles sont dispersées, plus il est faible, et plus l'ADC est grand.

:::{iframe} /figures/sequence-phase.html
:label: fig-r-sequence
:class: fig-sequence-phase
:width: 100%
:title: Ce que mesure vraiment la séquence
:placeholder: ../img/placeholders/sequence-phase.png

En haut, le gradient appliqué au cours du temps. Au milieu, des molécules entre deux parois
distantes de 10 µm, chacune avec son aiguille ; la bande de couleur indique le sens de rotation selon
la position, et le trait orange la position moyenne de la molécule suivie pendant un lobe long. À
droite, toutes les aiguilles réunies dans un cercle : la longueur de la flèche est le signal. En bas,
l'ADC mesuré pour les trois séquences, réglées pour avoir la même valeur de $b$. *Source : figure
interactive `figures/sequence-phase.html`, simulation de 1500 molécules.*
:::

Lancez la @fig-r-sequence avec les trois séquences.

- **Lobes brefs.** Chaque lobe est une photo des positions : les angles reflètent le vrai
  déplacement entre les deux photos, et l'ADC vaut $D(\Delta)$, ici $0{,}14\,D_0$.
- **Lobes longs, comme en clinique.** Pendant un lobe de 20 ms, l'angle dépend de la position
  moyenne de la molécule (trait orange), qui reste près du centre. L'ADC tombe à $0{,}07\,D_0$ et le
  pore paraît plus petit. Deux ADC ne se comparent donc qu'avec les mêmes $\delta$ et $\Delta$
  ([annexe B](#sec-b-gpa)). C'est aussi ce qui empêche de mesurer le diamètre des axones du
  cerveau ([annexe B](#sec-b-dmin)).
- **Gradient oscillant.** Le gradient change de sens toutes les 2 ms : seuls comptent les
  déplacements faits en une milliseconde environ. La séquence mesure $D$ à un temps effectif de
  l'ordre de $1/(4f)$ {cite:p}`stepisnik1993`, et l'ADC remonte à $0{,}80\,D_0$ : presque aucune
  molécule n'a eu le temps de toucher une paroi. C'est ainsi qu'on atteint les temps courts de
  {eq}`eq-r-court`.

### Ajustement des données

On mesure l'ADC à plusieurs temps de diffusion, puis on en tire une taille. Deux méthodes simples
utilisent chacune un bout de la courbe, et elles ne font pas les mêmes hypothèses :

| Méthode | Points utilisés | Ce qu'elle suppose | Ce qu'elle donne |
|---|---|---|---|
| **Temps courts** : $D$ en fonction de $\sqrt t$ est une droite, {eq}`eq-r-court` | les premiers | rien sur la forme, si $t$ est assez court | $D_0$ (à $t = 0$) et $S/V$ (la pente) |
| **Temps longs** : $a = \sqrt{12\,t\,D(t)}$, {eq}`eq-r-plafond` | les derniers | que le pore a été exploré en entier, et sa forme pour passer à une taille | $a$, sans connaître $D_0$ |

Si l'on connaît la forme, on peut aussi ajuster sa solution exacte sur tous les points
([annexe A](#sec-a-exacte)). C'est plus précis, mais rarement possible dans un tissu.

:::{iframe} /figures/ajustement-dt.html
:label: fig-r-ajust-dt
:class: fig-ajustement-dt
:width: 100%
:title: Ajuster D(t) pour mesurer une taille
:placeholder: ../img/placeholders/ajustement-dt.png

Quinze mesures bruitées de $D(t)$, de 0,5 à 100 ms, en échelles logarithmiques, et les deux
ajustements sur le même graphe. La vraie courbe est la bande grise, et un ajustement qui en sort se
trompe. Chaque méthode est en trait plein sur les points qu'elle utilise, la fenêtre bleue pour les
temps courts, la fenêtre violette pour les temps longs, puis prolongée en tirets fins. Les cases
permettent de masquer un ajustement. En dessous, la taille trouvée par chaque méthode, le point
pour cette mesure, la barre pour 100 mesures répétées et le trait pointillé pour la vraie valeur.
Les situations ① à ④ simulent deux parois, la situation ⑤ une sphère, pour laquelle les temps longs
sont lus aussi avec la formule d'une sphère (en vert). *Source : figure interactive
`figures/ajustement-dt.html`.*
:::

Le panneau du bas de la @fig-r-ajust-dt sépare les deux façons de se tromper. Une barre décalée
du trait pointillé est un biais, la méthode se trompe même sans bruit, parce qu'on l'utilise hors
de son domaine. Une barre longue est une dispersion, la méthode est juste en moyenne, mais une
seule mesure peut tomber loin. Dans la situation ①, les deux méthodes sont justes. Les autres
montrent un piège chacune :

- ② **fenêtre des temps courts trop large** : les derniers points ne sont plus sur la droite, la
  pente est trop faible et la taille trop grande. C'est un biais ;
- ③ **pore trop gros** : à 100 ms, les molécules n'ont pas fini d'explorer un pore de 25 µm, et la
  queue donne une taille trop petite. C'est un biais. La droite des temps courts, elle, profite du
  gros pore, car son régime dure plus longtemps et la fenêtre peut aller jusqu'à 30 ms ;
- ④ **bruit clinique** : les deux méthodes restent justes en moyenne mais se dispersent, car chacune
  ne repose que sur quelques points ;
- ⑤ **cellules sphériques** : les points viennent d'une sphère de 10 µm. La queue reste dans la
  bande grise et mesure bien $\langle x^2\rangle$, mais lue avec la formule de deux parois elle
  donne 7,7 µm, et avec celle d'une sphère 10 µm. La droite des temps courts trouve aussi environ
  8 µm, car la paroi courbée d'une petite sphère fausse la pente dès 0,5 ms.

La situation ⑤ montre la limite de toute la méthode. Sans rien supposer sur la forme, les mesures
donnent $S/V$ aux temps très courts et la variance de la position $\langle x^2\rangle$ aux temps
longs ([annexe A](#sec-a-regimes)). Pour en tirer un diamètre, il faut choisir une forme, et
$D(t)$ ne dit pas laquelle. L'espace des $q$ permet de trancher ([annexe C](#sec-r-q)), mais il
demande des gradients hors de portée d'une IRM clinique.

### Avantages et pièges

La dépendance au temps donne des grandeurs géométriques avec très peu d'hypothèses, $S/V$ quelle
que soit la forme des cellules, une taille sans connaître la viscosité de l'eau, la tortuosité d'un
milieu connecté. Mais :

- **les lobes longs faussent le temps de diffusion** : deux ADC ne se comparent qu'avec les mêmes
  $\delta$ et $\Delta$ ;
- **les temps courts coûtent cher** : un gradient oscillant rapide donne peu de pondération, donc
  peu de précision ([annexe B](#sec-b-ogse)) ;
- **les temps longs coûtent du signal** (le temps d'écho s'allonge) et l'eau finit par traverser
  les membranes ([section 3](#sec-r-compartiments)) ;
- **un voxel n'est pas un pore** : la taille ajustée est une moyenne dominée par les plus gros
  compartiments.

### Exercices

**Exercice 2.1 — Libre, restreinte ou gênée ?**

a. Dans la @fig-r-ex-milieux, prédisez pour chaque géométrie ce que devient $D(t)$ aux temps longs,
puis lancez la simulation.

b. Laquelle ressemble à l'eau intracellulaire, laquelle à l'eau extracellulaire ? Comment la même
eau peut-elle être libre dans une direction et restreinte dans l'autre ?

:::{iframe} /figures/ex-trois-milieux.html
:label: fig-r-ex-milieux
:class: fig-ex-trois-milieux
:width: 100%
:title: Libre, restreinte ou gênée ?
:placeholder: ../img/placeholders/ex-trois-milieux.png

Exercice 2.1. La même eau ($D_0 = 2$ µm²/ms) dans un axone vu en coupe, le même axone vu le long de
son axe, et entre des cellules serrées ; le déplacement est mesuré selon l'horizontale. *Source :
figure interactive `figures/ex-trois-milieux.html`.*
:::

:::{dropdown} Solution
a. En travers de l'axone, $D(t) \to 0$ (restreinte) ; le long de l'axe, $D(t) = D_0$ (libre) ; entre
les cellules, $D(t)$ se stabilise vers $0{,}6\,D_0$ (gênée).

b. L'eau intracellulaire ressemble aux deux premiers cas, l'eau extracellulaire au troisième. Une
molécule enfermée dans un axone est bloquée en travers mais libre le long de l'axe : le $D$ mesuré
dépend de la direction du gradient. C'est l'anisotropie de la substance blanche, que décrit le
tenseur de diffusion.
:::

**Exercice 2.2 — Un pore mystère**

a. Dans la @fig-r-ex-pore-long, un pore de taille inconnue vous attend et vous n'avez droit qu'à
quatre mesures. Avant de mesurer, décidez à quels temps le faire. Trouvez $a$.

b. Pourquoi une mesure aux temps courts ne vous aide-t-elle pas ? Que montre l'axe $1/t$ ?

:::{iframe} /figures/ex-pore-mystere.html
:label: fig-r-ex-pore-long
:class: fig-ex-pore-mystere
:width: 100%
:title: Pore mystère
:placeholder: ../img/placeholders/ex-pore-mystere.png

Exercice 2.2. Un pore entre deux parois, de taille $a$ et de $D_0$ inconnus. Choisissez un temps,
mesurez (bruit de 3 %), quatre fois au plus, puis entrez $a$. *Source : figure interactive
`figures/ex-pore-mystere.html`.*
:::

:::{dropdown} Solution
a. On mesure aux temps les plus longs (100 à 200 ms), où $D(t) = a^2/12t$, puis
$a = \sqrt{12\,t\,D}$, sans connaître $D_0$. Avec 3 % de bruit sur $D$, l'erreur sur $a$ n'est que
de 1,5 %.

b. Aux temps courts, $D \approx D_0$ : la mesure renseigne sur l'eau, pas sur le pore. En axe $1/t$,
les points des temps longs s'alignent sur une droite passant par l'origine, de pente $a^2/12$ ;
s'ils s'en écartent, on n'est pas encore aux temps longs.
:::

(sec-r-compartiments)=
## Plusieurs compartiments : kurtosis et échange

> Un voxel contient plusieurs sortes d'eau, plus ou moins libres. Comment le voir dans le signal, et
> que se passe-t-il quand l'eau passe de l'une à l'autre ?

Un voxel contient des millions de cellules, d'axones et de couloirs. Si l'eau ne passe pas d'un
compartiment à l'autre pendant la mesure, le signal normalisé $E(b) = S(b)/S_0$, c'est-à-dire la
fraction de signal qui reste après la pondération en diffusion, est la somme des contributions de
chaque compartiment $i$, pondérées par sa fraction d'eau $f_i$,

```{math}
:label: eq-r-somme
E(b) = \sum_i f_i\,e^{-b\,D_i}
```

Une somme d'exponentielles n'est pas une exponentielle. $\ln E$ n'est donc plus une droite en
fonction de $b$, et l'ADC dépend des valeurs de $b$ choisies. Il baisse toujours quand $b$
augmente ([annexe C](#sec-c-jensen)).

### Modélisation du signal

On mesure la courbure de $\ln E$ par le kurtosis $K$ {cite:p}`jensen2005`,

```{math}
:label: eq-r-kurtosis
\ln E \approx -\,b\,D + \frac{1}{6}\,b^2D^2K
```

$K$ mesure l'écart entre la répartition des déplacements et une gaussienne. Il est nul pour l'eau
libre, et positif quand il y a plus de petits et de grands déplacements qu'une gaussienne. Prenons
des compartiments où l'eau diffuse librement, chacun avec son propre $D$, qu'on appelle des
compartiments gaussiens. Chacun, pris seul, a un kurtosis nul, et c'est leur mélange qui le rend
positif ([annexe C](#sec-c-kurtosis)),

```{math}
:label: eq-r-k-compartiments
K = 3\,\frac{\text{Var}(D)}{\langle D\rangle^2} \ \ge 0
```

L'hétérogénéité donne donc toujours $K > 0$. À l'inverse, un pore fermé seul donne $K = -0{,}6$,
car ses déplacements ne dépassent jamais sa taille. Le kurtosis d'environ 1 de la substance blanche
vient donc du mélange de compartiments aux $D$ très différents, pas de la restriction elle-même.

:::{iframe} /figures/kurtosis-sens.html
:label: fig-r-k-sens
:class: fig-kurtosis-sens
:width: 100%
:title: Ce que mesure K
:placeholder: ../img/placeholders/kurtosis-sens.png

La répartition des déplacements pendant 40 ms (trait plein), comparée à la gaussienne de même
largeur (tirets). En vert ce qu'il y a en trop, en bleu ce qui manque. Les pointillés montrent
chaque compartiment seul. *Source : figure interactive `figures/kurtosis-sens.html`.*
:::

Dans la @fig-r-k-sens, chaque compartiment pris seul est une gaussienne, mais leur somme n'en est
plus une. L'eau lente forme un pic étroit, l'eau rapide des ailes larges, et le mélange a plus de
petits et de grands déplacements, moins de moyens. C'est cet écart à la gaussienne que mesure $K$.

Les membranes ne sont pas étanches. Si l'eau change de compartiment pendant la mesure, chaque
molécule voit plusieurs $D$ et le signal se rapproche d'une seule exponentielle, donc le kurtosis
baisse quand le temps de diffusion $\Delta$ augmente. Avec $\tau_{ex}$ le temps d'échange
{cite:p}`fieremans2010` ([annexe C](#sec-c-k-delta)),

```{math}
:label: eq-r-k-echange
K(\Delta) \approx K_0\;\frac{2\,\big(u - 1 + e^{-u}\big)}{u^2},\qquad u = \frac{\Delta}{\tau_{ex}}
```

En mesurant $K$ à plusieurs $\Delta$, on obtient $\tau_{ex}$, puis, avec la taille des cellules, la
perméabilité des membranes ([annexe C](#sec-c-echange)).

### Ajustement des données

Deux modèles sont courants. Ils décrivent tous les deux le signal normalisé $E(b)$ en
fonction de $b$, mais ils ne font pas les mêmes hypothèses.

1. Une seule exponentielle, le modèle de la carte d'ADC,

   $$E(b) = e^{-b\,\text{ADC}}$$

   Il suppose une seule sorte d'eau, donc une droite pour $\ln E$, dont la pente est l'ADC. Il n'a
   qu'un paramètre. On l'ajuste aux faibles $b$, jusqu'à 1000 s/mm² comme en clinique, là où la
   courbure ne se voit pas encore.

2. Le kurtosis, qui ajoute un terme en $b^2$, comme dans {eq}`eq-r-kurtosis`,

   $$\ln E(b) = -\,b\,D + \frac{1}{6}\,b^2D^2K$$

   C'est une parabole pour $\ln E$, avec deux paramètres, $D$ et $K$. Il ne suppose rien sur le
   nombre de compartiments, car $K$ résume la courbure quelle qu'en soit l'origine. Mais ce n'est
   qu'un développement aux faibles $b$, valable tant que $bD$ reste inférieur à 1 ou 2, et il ne
   retient que la moyenne et la variance des $D$.

| Modèle | Paramètres | Ce qu'il suppose | Où il est valable |
|---|---|---|---|
| Une seule exponentielle | ADC | une seule sorte d'eau | aux faibles $b$ |
| Kurtosis | $D$, $K$ | rien sur le nombre de compartiments | tant que $bD$ reste inférieur à 1 ou 2 |

La @fig-r-ajust-kurtosis les compare sur les mêmes données.

:::{iframe} /figures/ajustement-kurtosis.html
:label: fig-r-ajust-kurtosis
:class: fig-ajustement-kurtosis
:width: 100%
:title: Ajuster le signal en fonction de b
:placeholder: ../img/placeholders/ajustement-kurtosis.png

Signal bruité d'un voxel à plusieurs compartiments et les deux ajustements, une seule exponentielle
ajustée sur $b \le 1000$ s/mm² dont la pente est l'ADC (orange), et le kurtosis (bleu). Les cases
permettent d'afficher les modèles un par un. En échelle logarithmique, une seule exponentielle
serait une droite, c'est donc la courbure qui trahit plusieurs compartiments. Les mesures sont des
images en module, comme en clinique. Même sans signal, le bruit seul donne une valeur positive, le
plancher du bruit ([annexe B](#sec-b-rice)), et aux grands $b$ le signal mesuré en moyenne
(pointillés jaunes) s'aplatit sur ce plancher alors que le vrai signal continue de baisser. En
dessous, l'écart entre les points et chaque modèle, divisé par le bruit, un modèle par bande. Un
modèle admissible laisse de petits écarts, tantôt au-dessus, tantôt en dessous, dans la bande grise.
Un modèle incorrect laisse des écarts qui grandissent tous dans le même sens. Le tableau du bas donne
pour chaque modèle ses valeurs et ses deux verdicts. *Source : figure interactive
`figures/ajustement-kurtosis.html`.*
:::

La @fig-r-ajust-kurtosis juge chaque modèle deux fois. Il est admissible s'il suit les points de la
mesure affichée, sans écart plus grand que le bruit. Ses valeurs sont ensuite jugées une par une sur
80 mesures répétées, $D$ pour l'ADC, $D$ et $K$ pour le kurtosis. Une valeur est juste si elle
retombe en moyenne sur la vérité. Elle est dispersée si elle change beaucoup d'une mesure à l'autre,
et fausse seulement si son écart à la vérité dépasse cette dispersion. Un modèle peut être admissible
et donner pourtant des valeurs dispersées. Le tableau suivant résume les situations.

| Situation | Une seule exponentielle | Kurtosis |
|---|---|---|
| ① un seul compartiment | admissible, $D$ juste | admissible, $D$ et $K$ justes |
| ② deux compartiments | incorrect, $D = 0{,}69$ au lieu de 0,80 | admissible, $D = 0{,}76$ et $K = 1{,}00 \pm 0{,}07$ pour 0,80 et 1,12 |
| ③ $b$ jusqu'à 6000 s/mm² | incorrect | incorrect, $K = 0{,}79$ au lieu de 1,12 |
| ④ SNR de 15 | incorrect | admissible, mais $K = 0{,}97 \pm 0{,}53$ |
| ⑤ dix compartiments | incorrect, $D = 0{,}68$ au lieu de 0,77 | admissible, $D$ juste, mais $K = 0{,}79 \pm 0{,}11$ au lieu de 1,11 |
| ① avec $b$ jusqu'à 1000 s/mm² seulement | admissible, $D$ juste | admissible, mais $K = -0{,}6 \pm 1{,}5$ |

La dernière ligne montre le piège inverse de la situation ③. Avec des $b$ trop faibles, la courbe n'a
pas le temps de se courber. $K$ n'est alors pas faux mais indéterminé, et c'est pourquoi on mesure le
kurtosis avec des $b$ allant jusqu'à 2000 ou 3000 s/mm².

La situation ⑤ montre la limite du kurtosis lui-même. Le voxel contient dix compartiments au lieu de
deux, avec presque le même $D$ moyen et le même $K$ vrai que dans la situation ②. Le kurtosis suit
toujours les points, puisqu'il ne suppose rien sur le nombre de compartiments, et $D$ reste juste.
Mais $K$ sort trop bas, alors qu'il était juste avec deux compartiments. La parabole ne retient que
la moyenne et la variance des $D$. Ici, une queue d'eau rapide rend la répartition asymétrique, et
le signal descend plus vite que la parabole aux grands $b$. Pour suivre les points, l'ajustement
baisse $K$. Le $K$ mesuré est donc un $K$ apparent, qui dépend de la répartition des $D$ et des $b$
utilisés. Deux $K$ ne se comparent qu'avec les mêmes $b$, comme deux ADC avec les mêmes $\delta$ et
$\Delta$.

Aucun des deux modèles n'est juste partout. Une seule exponentielle ne vaut qu'aux faibles $b$,
puisqu'elle ne peut pas suivre une courbe. Le kurtosis capte la courbure avec un seul paramètre de
plus, à condition que $b$ ne soit ni trop faible ni trop élevé, et que le signal soit suffisant.

### Avantages et pièges

Le kurtosis est l'extension la plus simple de l'ADC. Il est sensible à l'hétérogénéité du tissu, et
l'échange donne en plus accès à la perméabilité des membranes. Mais

- un $K$ positif ne dit pas d'où vient l'hétérogénéité, qui peut venir de plusieurs compartiments,
  du sang des capillaires ou de fibres croisées ;
- la parabole {eq}`eq-r-kurtosis` n'est valable que tant que $bD$ reste inférieur à 1 ou 2. Dans la
  situation ③ de la @fig-r-ajust-kurtosis, avec $b$ jusqu'à 6000 s/mm², elle semble encore suivre
  les points, mais ses écarts forment une vague et le $K$ ajusté vaut 0,79 au lieu de 1,12 ;
- le $K$ ajusté est un $K$ apparent. Dans la situation ⑤, avec dix compartiments, il vaut 0,79 au
  lieu de 1,11, et il change avec les $b$ utilisés ;
- tout dépend du temps de diffusion, et un $K$ n'a de sens qu'avec son $\Delta$ et ses $b$.

### Exercice

**Exercice 3 — Ce que mesure le kurtosis**

a. Dans la @fig-r-ex-kurtosis, attribuez à chacune des trois répartitions des déplacements son
kurtosis. Essayez l'échelle logarithmique.

b. Construisez un voxel à deux compartiments avec $\langle D\rangle = 0{,}80$ µm²/ms et $K = 1{,}0$.
Peut-on obtenir un $K$ négatif avec un tel mélange ?

:::{iframe} /figures/ex-kurtosis.html
:label: fig-r-ex-kurtosis
:class: fig-ex-kurtosis
:width: 100%
:title: Ce que mesure le kurtosis
:placeholder: ../img/placeholders/ex-kurtosis.png

Exercice 3. En haut, trois répartitions des déplacements de même variance (violet), comparées à la
gaussienne de même variance (tirets). En bas, un mélange de deux compartiments que vous réglez.
*Source : figure interactive `figures/ex-kurtosis.html`.*
:::

:::{dropdown} Solution
a. A vaut $K = +1{,}6$, ce sont deux compartiments, avec des queues plus lourdes que la gaussienne.
B vaut $K = -0{,}6$, c'est un pore fermé, dont la répartition s'arrête net. C vaut $K = 0$, c'est
l'eau libre, une gaussienne.

b. Par exemple $f = 50$ %, $D = 1{,}26$ et $0{,}34$ µm²/ms. Il existe une infinité de solutions,
car deux nombres ne fixent pas trois paramètres. Un mélange ne donne jamais $K < 0$, puisque
$K = 3\,\text{Var}(D)/\langle D\rangle^2 \ge 0$. Seule la restriction rend $K$ négatif.
:::

(sec-r-applications)=
## Applications

> À quoi tout cela sert-il en pratique, au-delà de la carte d'ADC ?

Les parties 2 et 3 donnent chacune une information différente sur le tissu. On les applique ici à
deux cas réels. Dans l'AVC, elles expliquent ce que montre la carte d'ADC. Le grade des gliomes
montre ensuite la partie 3 seule à l'œuvre. Pour chaque cas, on dit ce que l'on applique et ce que
l'on obtient. Le {numref}`tab-r-applications` résume le tout.

(sec-r-avc-sequences)=
### L'AVC

#### La carte d'ADC détecte la lésion

On applique d'abord l'idée de l'introduction. L'ADC mesure à quel point l'eau peut bouger, et non
combien il y en a. En clinique, l'IRM d'un AVC enchaîne plusieurs contrastes. La
@fig-r-avc-sequences les simule sur une coupe de cerveau à 3 T, à partir de valeurs de tissu
mesurées ({numref}`tab-r-tissus`). D'un temps à l'autre, seule la lésion change.

:::{iframe} /figures/avc-sequences.html
:label: fig-r-avc-sequences
:class: fig-avc-sequences
:width: 100%
:title: Un AVC vu par quatre contrastes
:placeholder: ../img/placeholders/avc-sequences.png

Coupe axiale d'un cerveau à 3 T avec un AVC du territoire sylvien gauche, à droite de l'image selon
la convention radiologique, en T1, en T2, en diffusion à $b = 1000$ s/mm² et sur la carte d'ADC.
L'anatomie est celle du modèle BrainWeb {cite:p}`collins1998,cocosco1997`, qui donne pour chaque
pixel la fraction de substance blanche, de substance grise, de LCR, de graisse, d'os et de peau.
Chaque image est calculée à partir de ces fractions et des valeurs du {numref}`tab-r-tissus`, la
lésion étant ajoutée à la main. Sous chaque image, l'écart de signal entre la lésion et la substance
blanche saine. *Source : figure interactive `figures/avc-sequences.html`.*
:::

Dans les premières heures, seule la diffusion voit la lésion {cite:p}`moseley1990`. T1 et T2
dépendent de la quantité d'eau et de ses interactions avec les macromolécules. Or, dans l'œdème
cytotoxique, l'eau passe de l'espace extracellulaire aux cellules sans que sa quantité change, donc
T1 et T2 ne bougent pas. L'ADC, lui, mesure à quel point l'eau peut bouger, et il chute dès les
premières minutes. Quelques heures plus tard, la barrière hémato-encéphalique cède et de l'eau entre
dans le tissu (œdème vasogénique). T2 s'allonge alors, et la lésion apparaît en T2. Une lésion
visible en diffusion mais pas encore en T2 date donc probablement l'AVC de moins de 4 h 30 environ, la fenêtre de
la thrombolyse {cite:p}`thomalla2011`. En pratique, on la cherche en FLAIR, un T2 où le LCR est
éteint. Le T1 reste le moins sensible. L'allongement de T1 assombrit la lésion, mais l'eau en plus
l'éclaircit, et les deux effets se compensent en partie.

L'image de diffusion et la carte d'ADC ne disent pas la même chose. L'image de diffusion reste une
image pondérée en T2, atténuée par le mouvement. Une lésion dont le T2 est long y reste claire même
quand son ADC est redevenu normal, comme à 10 jours dans la @fig-r-avc-sequences. C'est l'effet de
« T2 shine-through ». La carte d'ADC, elle, ne garde que la mobilité, puisque T2 s'annule dans le
rapport des deux images. On lit donc toujours les deux ensemble, et une lésion claire en diffusion
n'est un AVC aigu que si elle est aussi sombre sur la carte d'ADC.

```{list-table} Valeurs à 3 T utilisées dans la @fig-r-avc-sequences.
:label: tab-r-tissus
:header-rows: 1

* -
  - T1 (ms)
  - T2 (ms)
  - eau (densité de protons)
  - ADC (10⁻³ mm²/s)
* - Substance blanche
  - 1084
  - 69
  - 0,69
  - 0,75
* - Substance grise
  - 1820
  - 99
  - 0,80
  - 0,85
* - Liquide céphalo-rachidien
  - ≈ 4300
  - ≈ 2000
  - 1
  - 3,0
```

Les temps de relaxation de la substance blanche et grise sont ceux de {cite:t}`stanisz2005`. Dans
la lésion, l'ADC baisse de 35 % à 2 heures et de 45 % entre 12 heures et 3 jours, revient à la
normale vers 10 jours, puis la dépasse, tandis que T1 et T2 s'allongent avec l'œdème. Ces facteurs
sont des ordres de grandeur, choisis d'après l'évolution décrite par {cite:t}`lansberg2001`.

Ce que l'on obtient, c'est une lésion visible dès les premières minutes, et datée par la comparaison
avec le T2.

(sec-r-avc)=
#### La dépendance au temps dit ce qui a changé

On applique ensuite la partie 2. Quelques minutes après l'occlusion d'une artère, l'ADC du
territoire touché baisse de 30 à 50 % {cite:p}`moseley1990`. Deux causes sont possibles. Soit l'eau
devient plus visqueuse, et $D_0$ baisse. Soit la géométrie change, car les cellules privées
d'énergie gonflent en absorbant l'eau extracellulaire, et l'espace entre elles devient plus étroit et
plus tortueux {cite:p}`sykova2008`. Les dendrites se déforment aussi en chapelet {cite:p}`budde2010`.

La dépendance au temps permet de trancher, car ces deux causes n'agissent pas aux mêmes temps. Une
eau plus visqueuse fait baisser $D$ dès les temps les plus courts. Un changement de géométrie, au
contraire, ne se voit qu'une fois que les molécules ont parcouru quelques micromètres, si bien que
la baisse doit être faible aux temps courts. C'est ce qu'ont mesuré Does et ses collègues avec des
gradients oscillants {cite:p}`does2003`. Dans le tissu simulé de la @fig-r-tissu, faire seulement
gonfler les cellules fait passer l'ADC à 40 ms de 1,00 à 0,72 µm²/ms, une baisse de 29 %, au bas de
la fourchette observée. L'exercice 6.4 refait ce raisonnement pas à pas.

Les jours suivants, les cellules meurent et du liquide s'accumule entre elles (œdème vasogénique,
second bouton de la @fig-r-tissu). L'ADC remonte, repasse par la normale vers la deuxième semaine,
puis la dépasse. Un ADC normal ne prouve donc pas qu'un tissu est sain.

Ce que l'on obtient, c'est la cause de la baisse. C'est la géométrie du tissu qui change, et non la
viscosité de l'eau.

#### Le kurtosis dit que la lésion devient hétérogène

On applique enfin la partie 3. Le kurtosis moyen augmente dans la lésion aiguë {cite:p}`hui2012`.
Les cellules gonflées et les couloirs rétrécis rendent l'eau plus hétérogène, et le signal s'écarte
davantage d'une seule exponentielle. Ce que l'on obtient, c'est une information que l'ADC n'a pas.
La lésion n'est pas seulement plus lente, elle est aussi plus hétérogène.

(sec-r-gliomes)=
### Le grade des gliomes

Le kurtosis mesure à quel point l'eau d'un voxel est hétérogène, ce que l'ADC
résume mal. Van Cauter et ses collègues ont mesuré le kurtosis de gliomes, des tumeurs du cerveau,
avant leur opération, puis l'ont comparé au grade donné ensuite par l'analyse du tissu
{cite:p}`vancauter2012`. Les gliomes de haut grade, les plus agressifs, ont un kurtosis plus élevé que
ceux de bas grade. Leur tissu est plus dense en cellules et plus hétérogène.

Ce que l'on obtient, c'est une estimation du grade avant la chirurgie, qui complète l'ADC. L'exercice 4
montre pourquoi deux tumeurs de même ADC peuvent avoir des kurtosis très différents.

### Ce que chaque partie apporte

```{list-table} Ce que chaque partie du chapitre apporte en pratique.
:label: tab-r-applications
:header-rows: 1

* - Partie
  - Dans l'AVC
  - D'autres usages en IRM
* - Introduction, la carte d'ADC
  - voit la lésion dès les premières minutes, et la date par comparaison avec T2
  - —
* - 2, la dépendance au temps
  - montre que c'est la géométrie qui change, et non la viscosité
  - la taille et la densité des cellules d'une tumeur {cite:p}`jiang2017`, aussi estimées par le modèle
    VERDICT avec le volume des vaisseaux {cite:p}`panagiotaki2014`
* - 3, kurtosis et échange
  - montre que la lésion devient plus hétérogène {cite:p}`hui2012`
  - le grade des gliomes {cite:p}`vancauter2012`, les modèles de la substance blanche où les axones
    sont des bâtons {cite:p}`zhang2012,novikov2019`
```

### Exercice

**Exercice 4 — Deux tumeurs de même ADC**

On mesure deux gliomes, A et B, à $b = 1000$ et $2000$ s/mm². Le signal normalisé vaut $E = 0{,}408$
dans les deux tumeurs à $b = 1000$ s/mm². À $b = 2000$ s/mm², il vaut $0{,}185$ dans A et $0{,}248$
dans B.

a. Calculez l'ADC clinique de chaque tumeur, avec les images à $b = 0$ et $b = 1000$ s/mm². Peut-on
les distinguer ?

b. Avec le modèle du kurtosis, $\ln E = -bD + b^2D^2K/6$, et les deux valeurs de $b$, trouvez $D$ et
$K$ dans chaque tumeur. On peut poser $x = D$ et $y = D^2K/6$, avec $b$ en ms/µm².

c. D'après {cite:t}`vancauter2012`, laquelle est probablement de haut grade ?

d. Pourquoi les deux tumeurs ont-elles le même ADC alors que leurs $D$ sont différents ?

:::{dropdown} Solution
a. $\text{ADC} = -\ln(0{,}408)/1 = 0{,}90$ µm²/ms dans les deux tumeurs. La carte d'ADC ne les
distingue pas.

b. Avec $b$ en ms/µm², $\ln E(1) = -x + y$ et $\ln E(2) = -2x + 4y$, d'où
$x = [\ln E(2) - 4\ln E(1)]/2$ et $y = \ln E(1) + x$. Dans A, $D = 0{,}95$ µm²/ms et $K = 0{,}35$.
Dans B, $D = 1{,}10$ µm²/ms et $K = 1{,}00$.

c. B, dont le kurtosis est près de trois fois plus élevé. Son eau est beaucoup plus hétérogène.

d. Dans B, l'eau est en moyenne plus rapide, mais sa courbure est plus forte. À $b = 1000$ s/mm², la
courbure relève le signal et compense exactement la diffusion plus rapide. L'ADC mélange les deux
effets en un seul nombre, et seul un second $b$ permet de les séparer. C'est aussi pourquoi l'ADC
reste inférieur au $D$ moyen dès que le kurtosis est positif ([annexe C](#sec-c-jensen)).
:::

## Résumé

| Ce que l'on mesure | Ce que cela révèle | À quelle condition |
|---|---|---|
| $D(t)$ aux temps courts | la surface des membranes $S/V$ | temps de l'ordre de la ms (gradients oscillants) |
| $D(t)$ aux temps longs, pore fermé | la taille $a$ ($D \approx a^2/12t$) | temps long devant $a^2/2D_0$ |
| $D(t)$ aux temps longs, milieu connecté | la tortuosité ($D_\infty = D_0/\lambda^2$) | temps long devant la traversée des cellules |
| la courbure de $\ln E$ (kurtosis) | l'hétérogénéité entre compartiments | $bD$ inférieur à 1 ou 2 |
| la baisse de $K$ avec $\Delta$ | le temps d'échange, la perméabilité | plusieurs $\Delta$ |

L'ADC clinique, mesuré à un seul temps autour de 40 ms, mélange toutes ces informations en un seul
nombre. C'est sa force pour détecter un AVC, et sa limite dès qu'on veut comprendre ce qui a changé.
Il faut alors faire varier le temps de diffusion, la forme des gradients et $b$.

(sec-r-exercices)=
## Exercices

Ces exercices de synthèse mélangent plusieurs parties du chapitre. Comme ceux de chaque partie, ils
se font en partie dans des figures interactives qui vérifient les réponses. Les exercices 6.5 et 6.6
se font sur papier.

**Exercice 6.1 — Lire un examen d'AVC**

a. Un patient arrive deux heures après le début de ses symptômes. Sur l'image pondérée en diffusion,
la lésion est-elle claire ou sombre ? Et sur la carte d'ADC ? Expliquez avec la classe qui chante
(@fig-r-classe).

b. Avec des gradients oscillants, on mesure dans la lésion un ADC de 0,90 µm²/ms à 2 ms et de
0,45 µm²/ms à 40 ms, contre 1,00 et 0,70 dans le tissu sain voisin. L'AVC a-t-il rendu l'eau plus
visqueuse, ou a-t-il changé la géométrie du tissu ? Aidez-vous du mode tissu de la @fig-r-regimes.

c. Dix jours plus tard, la carte d'ADC de la lésion est redevenue normale. Le tissu est-il guéri ?

:::{dropdown} Solution
a. La lésion est claire sur l'image de diffusion et sombre sur la carte d'ADC. Les cellules ont
gonflé, l'eau va moins loin et le chœur reste plus juste. Le signal est donc conservé, et
l'ADC $= \ln(S_0/S)/b$ est faible.

b. À 40 ms, l'ADC baisse de 36 %, à 2 ms de 10 % seulement. Une eau plus visqueuse ferait baisser
$D_0$, donc l'ADC aux temps courts d'au moins autant qu'aux temps longs. La baisse beaucoup plus
forte aux temps longs montre que c'est la géométrie qui a changé, car elle ne se sent qu'une fois
que les molécules ont parcouru quelques micromètres. C'est ce que montre la @fig-r-regimes en mode
tissu, où l'écart entre le tissu sain et l'AVC se creuse avec le temps.

c. Non. Vers la deuxième semaine, les cellules meurent et du liquide s'accumule entre elles (œdème
vasogénique). L'ADC remonte et repasse par des valeurs normales, c'est la pseudo-normalisation. Un
ADC normal ne prouve pas qu'un tissu est sain, il faut aussi l'image pondérée en T2 et l'histoire
clinique.
:::

**Exercice 6.2 — La surface des cellules par les temps courts**

a. Dans la @fig-r-ex-pore-court, votre machine n'a que des gradients oscillants, et les temps
accessibles vont de 0,2 à 4 ms. Avec cinq mesures, trouvez $D_0$ et la taille $a$ du pore.

b. Quelle représentation transforme le problème en un simple tracé de droite ? Où placer les
mesures pour que la pente soit la plus précise ?

c. Pourquoi ne peut-on pas faire la même mesure avec une séquence clinique à $\Delta = 30$ ms ?

:::{iframe} /figures/ex-pore-mystere.html#mode=court
:label: fig-r-ex-pore-court
:class: fig-ex-pore-mystere-court
:width: 100%
:title: Pore mystère : la surface par les temps courts
:placeholder: ../img/placeholders/ex-pore-mystere-court.png

Exercice 6.2. Un pore inconnu sondé par des gradients oscillants ($t \approx 1/(4f)$, de 0,2 à
4 ms). Cinq mesures, avec un bruit de 0,02 µm²/ms. Passez l'axe horizontal en $\sqrt t$.
*Source : figure interactive `figures/ex-pore-mystere.html#mode=court`.*
:::

:::{dropdown} Solution
a et b. Aux temps courts, $D$ est une droite en fonction de $\sqrt t$, {eq}`eq-r-court`. En axe
$\sqrt t$, l'ordonnée à l'origine donne $D_0$ et la pente donne $S/V$, donc $a = 2/(S/V)$ pour deux
parois ([annexe A](#sec-a-exacte)). Pour une pente précise, il faut un grand bras de levier, avec
des mesures aux deux bouts de l'intervalle (0,2 et 4 ms) plutôt que serrées au milieu.

c. À 30 ms, la longueur de diffusion vaut environ 11 µm, autant que le pore, et on n'est plus du
tout aux temps courts. Pour sonder la milliseconde, il faut un gradient qui oscille, dont le temps
effectif vaut environ $1/(4f)$ (@fig-r-sequence).
:::

**Exercice 6.3 — Mesurer la perméabilité d'une membrane**

a. La @fig-r-ex-echange donne le kurtosis d'un tissu inconnu mesuré à neuf temps de diffusion.
Prédisez d'abord si le kurtosis va monter ou baisser quand $\Delta$ augmente, et pourquoi.

b. Ajustez à la main $K_0$ et $\tau_{ex}$. Quels points fixent $K_0$, et lesquels fixent
$\tau_{ex}$ ?

c. Déduisez-en la perméabilité des membranes.

:::{iframe} /figures/ex-echange.html
:label: fig-r-ex-echange
:class: fig-ex-echange
:width: 100%
:title: Mesurer la perméabilité d'une membrane
:placeholder: ../img/placeholders/ex-echange.png

Exercice 6.3. Kurtosis d'un tissu inconnu mesuré à neuf temps de diffusion (bruit de 0,03), et le
modèle {eq}`eq-r-k-echange` que vous réglez. La somme des carrés des écarts, en unités de bruit,
indique la qualité de l'ajustement. *Source : figure interactive `figures/ex-echange.html`.*
:::

:::{dropdown} Solution
a. Il baisse. Plus on attend, plus l'eau a eu le temps de passer d'un compartiment à l'autre.
Chaque molécule voit alors plusieurs $D$, et le signal se rapproche d'une seule exponentielle.

b. Les points des $\Delta$ courts fixent $K_0$, car presque aucune molécule n'a encore changé de
compartiment. La décroissance fixe $\tau_{ex}$, le kurtosis tombant à la moitié de $K_0$ vers
$\Delta \approx 2{,}5\,\tau_{ex}$.

c. Avec la fraction intracellulaire $p$, le temps de séjour dans les cellules vaut
$\tau_i = \tau_{ex}/(1 - p)$, et pour une sphère de diamètre $d_c$, la perméabilité vaut
$\kappa = d_c/(6\tau_i)$ ([annexe C](#sec-c-echange)). On passe ainsi d'une courbe de signal à une
propriété d'une membrane de quelques nanomètres d'épaisseur.
:::

**Exercice 6.4 — Enquête sur une lésion**

Un patient présente une lésion dont l'ADC clinique a changé. Trois causes sont possibles, une eau
plus visqueuse, des cellules gonflées ou du liquide entre les cellules. La @fig-r-ex-enquete vous
fait mener l'enquête pas à pas. Chaque étape ne s'ouvre que quand la précédente est réussie, et vous
n'avez droit qu'à cinq mesures.

a. Étape 1. Que vous apprend la carte d'ADC, et que ne vous apprend-elle pas ?

b. Étape 2. Pour chaque cause, prédisez comment le rapport entre l'ADC de la lésion et celui du
tissu sain varie quand on allonge le temps de diffusion.

c. Étapes 3 et 4. Choisissez vos temps de diffusion, mesurez, puis concluez. Le bouton « Nouvelle
enquête » tire une autre lésion. Résolvez-en au moins deux.

:::{iframe} /figures/ex-enquete.html
:label: fig-r-ex-enquete
:class: fig-ex-enquete
:width: 100%
:title: Enquête sur une lésion
:placeholder: ../img/placeholders/ex-enquete.png

Exercice 6.4. Une lésion de cause inconnue et un tissu sain voisin, modélisés chacun par de l'eau
enfermée dans des cellules et de l'eau gênée entre elles. Vous choisissez le temps de diffusion de
chaque mesure, de 0,5 à 80 ms, et la figure donne le rapport entre les ADC de la lésion et du tissu
sain, avec un bruit de 2 %. *Source : figure interactive `figures/ex-enquete.html`.*
:::

:::{dropdown} Solution
a. La carte d'ADC dit qu'en 40 ms l'eau de la lésion se déplace moins loin, ou plus loin, que celle
du tissu sain. Elle ne dit ni combien il y a d'eau, puisque la division par $S_0$ l'élimine, ni
pourquoi l'eau bouge différemment. À 40 ms, une eau plus visqueuse et des cellules gonflées donnent
d'ailleurs des baisses presque identiques, d'environ 20 et 25 %.

b. Une eau plus visqueuse fait baisser $D_0$, donc l'ADC dès les temps les plus courts, d'environ un
tiers. Aux temps longs, l'eau enfermée dans les cellules est limitée par les parois, qui n'ont pas
changé, et la baisse s'atténue. Des cellules gonflées ne changent presque rien aux temps courts, car
peu de molécules ont alors touché une paroi, mais la baisse se creuse aux temps longs. Du liquide
entre les cellules libère l'eau, et l'ADC augmente, surtout aux temps longs.

c. Il faut au moins une mesure aux temps courts, vers 1 ms avec un gradient oscillant, et une aux
temps longs, vers 40 à 80 ms. C'est l'endroit où l'écart au tissu sain est le plus grand qui désigne
la cause. Des mesures toutes faites vers 40 ms, comme en clinique, ne permettent pas de trancher.
C'est le raisonnement de Does et ses collègues pour l'AVC ([partie 4](#sec-r-avc)).
:::

**Exercice 6.5 — Même ADC, tissus différents**

Deux voxels donnent le même ADC, mesuré comme en clinique avec $b = 0$ et $b = 1000$ s/mm². Le voxel
A contient une seule eau. Le voxel B contient deux eaux sans échange, en proportions égales, l'une à
$D = 1{,}2$ µm²/ms, l'autre à $D = 0{,}3$ µm²/ms. On rappelle que 1000 s/mm² valent 1 ms/µm².

a. Calculez le signal $S/S_0$ de B à $b = 1000$ s/mm², puis son ADC. Quel est donc le $D$ de A ?

b. Calculez $S/S_0$ pour A et pour B à $b = 2000$ s/mm². Quelle mesure supplémentaire permet de
distinguer les deux voxels, et avec quel rapport signal sur bruit environ ?

c. L'ADC de B est plus petit que la moyenne de ses deux $D$. Expliquez pourquoi sans calcul, puis
calculez le kurtosis de B.

d. Les membranes de B deviennent perméables, avec un temps d'échange $\tau_{ex} = 20$ ms. Que
devient le kurtosis mesuré à $\Delta = 20$ ms, puis à $\Delta = 100$ ms ? Qu'en concluez-vous sur le
choix de $\Delta$ ?

:::{dropdown} Solution
a. $S/S_0 = 0{,}5\,e^{-1{,}2} + 0{,}5\,e^{-0{,}3} = 0{,}151 + 0{,}370 = 0{,}521$, donc
$\text{ADC} = \ln(1/0{,}521) = 0{,}65$ µm²/ms. A a donc $D = 0{,}65$ µm²/ms.

b. Pour A, $e^{-2 \times 0{,}65} = 0{,}27$. Pour B, $0{,}5\,e^{-2{,}4} + 0{,}5\,e^{-0{,}6} = 0{,}045 +
0{,}274 = 0{,}32$. À $b = 2000$ s/mm², le signal de B est 18 % plus fort, parce que son eau lente
garde du signal quand l'eau rapide s'est éteinte. L'écart vaut 0,05 de $S_0$. Pour le voir, il faut
que le bruit soit nettement plus petit, environ 0,01 de $S_0$, soit un rapport signal sur bruit
d'environ 100 sur l'image sans pondération.

c. La moyenne vaut $\langle D\rangle = 0{,}75$ µm²/ms. Entre $b = 0$ et $b = 1000$, l'eau rapide perd
son signal la première, et le signal baisse de moins en moins vite. L'ADC mesure la pente moyenne sur
cet intervalle, plus faible que la pente de départ, qui vaut $\langle D\rangle$. Pour le kurtosis,
$\text{Var}(D) = 0{,}25 \times 0{,}9^2 = 0{,}2025$, donc $K = 3 \times 0{,}2025/0{,}75^2 = 1{,}08$.

d. Avec {eq}`eq-r-k-echange`, $u = 1$ donne $2(1 - 1 + e^{-1}) = 0{,}74$, donc $K = 0{,}79$. Et
$u = 5$ donne $2(5 - 1 + e^{-5})/25 = 0{,}32$, donc $K = 0{,}35$. Aux temps longs, l'échange mélange
les deux eaux et B ressemble de plus en plus à A. Pour voir les compartiments, il faut un $\Delta$
court devant le temps d'échange.
:::

**Exercice 6.6 — La taille des cellules d'une tumeur**

Dans une tumeur, on isole le signal de l'eau intracellulaire et on le mesure avec des gradients
oscillants. On trouve $D = 1{,}86$ µm²/ms à $t = 0{,}25$ ms et $D = 1{,}72$ µm²/ms à $t = 1$ ms. On
suppose les cellules sphériques, pour lesquelles $S/V = 6/d_c$, avec $d_c$ leur diamètre.

a. Vérifiez qu'on est bien aux temps courts. Il suffit que la longueur de diffusion reste petite
devant une cellule d'une dizaine de micromètres.

b. Avec {eq}`eq-r-court`, en dimension $d = 3$, trouvez $D_0$ puis $S/V$. Pensez à tracer $D$ en
fonction de $\sqrt t$.

c. Déduisez-en le diamètre des cellules.

d. Une chimiothérapie tue une partie des cellules, et l'espace entre les cellules restantes
s'élargit. Comment évoluent la surface de membrane par unité de volume du tissu et l'ADC clinique ?
Pourquoi ce changement peut-il se voir avant que la tumeur ne rétrécisse ?

:::{dropdown} Solution
a. À 1 ms, $\ell_D = \sqrt{2 \times 2 \times 1} = 2$ µm, bien moins qu'une cellule. Seules les
molécules proches de la membrane l'ont touchée, on est donc aux temps courts.

b. En fonction de $\sqrt t$, les deux points sont $(0{,}5\,;\,1{,}86)$ et $(1\,;\,1{,}72)$. La pente
vaut $(1{,}72 - 1{,}86)/0{,}5 = -0{,}28$, et l'ordonnée à l'origine
$D_0 = 1{,}86 + 0{,}28 \times 0{,}5 = 2{,}00$ µm²/ms. D'après {eq}`eq-r-court`, la pente vaut
$-\frac{4}{3\sqrt\pi\,d}\,\frac{S}{V}\,D_0^{3/2}$. Avec $d = 3$ et $D_0^{3/2} = 2{,}83$, on trouve
$S/V = 0{,}28 \times 3\sqrt\pi \times 3/(4 \times 2{,}83) = 0{,}39$ µm⁻¹.

c. $d_c = 6/(S/V) = 6/0{,}39 \approx 15$ µm.

d. Moins de cellules, c'est moins de membranes par unité de volume, donc la surface baisse et l'eau
bouge plus librement. L'ADC clinique augmente. Ce changement de microstructure apparaît en quelques
jours, alors que la taille de la tumeur ne diminue souvent qu'après plusieurs semaines. C'est ce qui
fait de la diffusion un marqueur précoce de la réponse au traitement, et ce qui motive les méthodes qui mesurent la
taille et la densité des cellules d'une tumeur {cite:p}`jiang2017`.
:::

:::{note} Utilisation de l'IA
Ce livre a été réalisé avec l'aide de Claude (Anthropic), un assistant d'intelligence artificielle,
qui a rédigé une grande partie du texte et programmé les figures interactives à ma demande.
:::
