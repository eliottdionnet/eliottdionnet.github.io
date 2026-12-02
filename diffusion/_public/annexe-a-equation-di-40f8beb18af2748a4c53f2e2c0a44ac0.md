---
title: Annexe A — L'équation de diffusion
short_title: A. L'équation de diffusion
description: Compléments du chapitre 2. De la marche aléatoire à l'équation de diffusion, la loi d'Einstein sans modèle, la solution gaussienne des déplacements, et l'origine de la valeur de D.
numbering:
  heading_2: true
  figure:
    enumerator: "A.%s"
  equation:
    enumerator: "A.%s"
---

(sec-d-intro)=
Le [chapitre 2](#sec-sg-modele) a obtenu la loi d'Einstein en comptant les pas d'une marche
aléatoire, et a seulement montré, avec la planche de Galton, pourquoi les déplacements se
répartissent en cloche. Cette annexe va plus loin. Elle passe de la marche aléatoire à une
équation qui ne parle plus de pas, l'équation de diffusion. Elle en tire de nouveau la loi
d'Einstein, sans aucun modèle, montre que la cloche est exactement une gaussienne, et explique
d'où vient la valeur de $D$. Il suffit de connaître les développements de Taylor, les dérivées
partielles et l'intégration par parties.

(sec-d-equation)=
## L'équation de diffusion

On reprend le modèle du chapitre 2. Toutes les $\tau$ secondes, la molécule fait un pas de longueur
$\ell$, vers la droite ou vers la gauche avec la même probabilité, et $D = \ell^2/2\tau$. On note
$P(x, t)$ la probabilité de la trouver en $x$ au temps $t$. Pour être en $x$ au temps $t + \tau$,
elle devait être en $x - \ell$ ou en $x + \ell$ un pas plus tôt, donc

$$
P(x, t + \tau) = \tfrac{1}{2}\,P(x - \ell, t) + \tfrac{1}{2}\,P(x + \ell, t) .
$$

Les pas sont minuscules devant les distances qui nous intéressent. On développe donc chaque terme
au premier ordre non nul,

$$
P(x, t+\tau) \approx P + \tau\,\frac{\partial P}{\partial t}, \qquad
P(x \pm \ell, t) \approx P \pm \ell\,\frac{\partial P}{\partial x} + \frac{\ell^2}{2}\,\frac{\partial^2 P}{\partial x^2} .
$$

Dans le membre de droite, les termes en $\pm\ell$ se compensent. Il reste
$\tau\,\partial P/\partial t = (\ell^2/2)\,\partial^2 P/\partial x^2$. On divise par $\tau$ et on
reconnaît $D = \ell^2/2\tau$ :

```{math}
:label: eq-d-diffusion
\frac{\partial P}{\partial t} = D\,\frac{\partial^2 P}{\partial x^2}
```

C'est l'équation de diffusion, ou seconde loi de Fick. La probabilité augmente là où sa courbure
est positive, dans les creux, et diminue sur les bosses. La diffusion lisse les inégalités, comme
la goutte d'encre qui s'étale dans le verre d'eau.

(sec-d-sans-modele)=
## La loi d'Einstein sans modèle

L'équation {eq}`eq-d-diffusion` redonne la loi d'Einstein sans plus parler de pas. Le déplacement
quadratique moyen est $\langle x^2\rangle = \int x^2 P\,dx$. On le dérive par rapport au temps, et
on remplace $\partial P/\partial t$ par l'équation de diffusion,

$$
\frac{d\langle x^2\rangle}{dt} = D\int_{-\infty}^{\infty} x^2\,\frac{\partial^2 P}{\partial x^2}\,dx .
$$

On intègre deux fois par parties. Les termes de bord sont nuls, car $P$ et sa dérivée s'annulent à
l'infini :

$$
\int x^2\,\frac{\partial^2 P}{\partial x^2}\,dx = -\int 2x\,\frac{\partial P}{\partial x}\,dx = \int 2\,P\,dx = 2 .
$$

La dernière égalité vient de ce que la probabilité totale vaut 1. Donc
$d\langle x^2\rangle/dt = 2D$, et si la molécule part de $x = 0$, on retrouve
$\langle x^2\rangle = 2Dt$. Ce résultat ne dépend plus ni de $\ell$ ni de $\tau$. Il vaut pour tout
mouvement qui obéit à l'équation de diffusion.

(sec-d-gauss)=
## La solution gaussienne

On vérifie que la fonction

$$
P(x, t) = \frac{1}{\sqrt{4\pi D t}}\,\exp\!\Big(-\frac{x^2}{4Dt}\Big)
$$

est solution de l'équation {eq}`eq-d-diffusion`. Ses dérivées valent

$$
\begin{aligned}
\frac{\partial P}{\partial x} &= -\frac{x}{2Dt}\,P \\
\frac{\partial^2 P}{\partial x^2} &= \Big(\frac{x^2}{4D^2t^2} - \frac{1}{2Dt}\Big)P \\
\frac{\partial P}{\partial t} &= \Big(\frac{x^2}{4Dt^2} - \frac{1}{2t}\Big)P .
\end{aligned}
$$

La troisième vaut bien $D$ fois la deuxième. Le préfacteur assure que l'aire sous la courbe vaut 1
à tout instant. Quand $t$ tend vers zéro, la gaussienne devient un pic infiniment fin en $x = 0$,
et la molécule est bien à son point de départ.

C'est l'équation {eq}`eq-sg-gauss` du chapitre 2. Sa variance vaut $2Dt$, en accord avec la section
précédente. C'est aussi ce que disait la planche de Galton. La position est la somme d'un très
grand nombre de pas indépendants, et une telle somme suit toujours une loi gaussienne, c'est le
théorème central limite.

(sec-d-stokes)=
## D'où vient la valeur de D

Einstein a aussi relié $D$ aux propriétés du liquide {cite:p}`einstein1905`. Pour une sphère de
rayon $r$ dans un liquide de viscosité $\eta$ à la température $T$,

```{math}
:label: eq-d-stokes
D = \frac{k_B\,T}{6\pi\,\eta\,r}
```

Le numérateur est l'énergie d'agitation thermique, et le dénominateur le frottement visqueux qui
freine la sphère. Pour l'eau à 37 °C, avec $\eta = 0{,}69$ mPa·s et un rayon effectif de 0,11 nm,
on trouve

$$
D = \frac{1{,}38\times10^{-23}\times310}{6\pi\times6{,}9\times10^{-4}\times1{,}1\times10^{-10}} = 3{,}0\times10^{-9}\ \text{m}^2/\text{s},
$$

soit $3{,}0\times10^{-3}$ mm²/s, la valeur du LCR. La formule explique aussi pourquoi $D$ augmente
avec la température, d'environ 2,4 % par degré pour l'eau, car la viscosité baisse quand l'eau se
réchauffe. Un fantôme d'eau mesuré à 25 °C au lieu de 20 °C donne ainsi un ADC
$1{,}024^5 = 1{,}13$ fois plus grand. C'est pour cela que les fantômes de contrôle de qualité sont
accompagnés d'un thermomètre, ou maintenus à 0 °C dans un bain de glace.
