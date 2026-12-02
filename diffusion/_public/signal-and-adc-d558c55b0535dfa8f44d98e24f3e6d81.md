---
title: The Signal and the ADC Map
short_title: 2. The signal and the ADC
description: Chapter 2 of the book. How the random walk of water molecules gives S = S0 exp(-bD), with every calculation in detail, what the b-value measures, why a lesion that is bright on the diffusion image does not necessarily have reduced diffusion, and how the ADC map and its precision are computed, with an interactive exercise.
numbering:
  heading_2: true
  figure:
    enumerator: "2.%s"
  equation:
    enumerator: "2.%s"
---

(sec-sg-intro-en)=
## Introduction

> An acute stroke and an edema have opposite diffusion. Why are they both bright on the diffusion
> image?

[Chapter 1](#sec-sq-intro-en) showed that a spin that moves by $\Delta x$ during the sequence keeps
an angle $\varphi = q\,\Delta x$. This chapter does the calculation for a whole voxel, from the
motion of the molecules to the signal, without skipping a step. Out of it comes a very simple
formula, $S = S_0\,e^{-bD}$, and a tool, the ADC map, that radiologists read next to every diffusion
image.

:::{iframe} /figures/irm-diffusion.html#lang=en
:label: fig-sg-irm-en
:class: fig-irm-diffusion
:width: 100%
:title: A virtual diffusion MRI, full version
:placeholder: ../img/placeholders/irm-diffusion-en.png

The simulated brain of chapter 1, this time with the sliders for $b$ and TE. On the left the image
at $b = 0$, in the middle the diffusion-weighted image, on the right the ADC map computed from the
two. The buttons of the guided tour are used throughout the chapter.
*Source: interactive figure `figures/irm-diffusion.html`.*
:::

Click on "② Acute stroke" in @fig-sg-irm-en. The lesion is bright on the diffusion image and dark on
the ADC map, because water diffuses more slowly there. Then click on "③ Edema". The lesion is still
bright on the diffusion image, even a little brighter, although water diffuses faster there than in
the healthy tissue. Only the ADC map tells the truth, and on it the lesion is light. This chapter
explains where this trap comes from, and how to build the map that avoids it.

(sec-sg-modele-en)=
## Signal modelling

The signal of a voxel is the sum of the magnetizations of all its spins. Divided by the signal
without gradients, $S_0$, it is simply an average

```{math}
:label: eq-sg-moyenne-en
\frac{S}{S_0} = \big\langle e^{\,i\varphi} \big\rangle = \big\langle e^{\,i\,q\,\Delta x} \big\rangle
```

where $e^{i\varphi}$ is the arrow of length 1 that represents a spin of angle $\varphi$, and where
the brackets $\langle\ \rangle$ denote the average over all the spins of the voxel. To compute it,
two things are needed, knowing how the displacements $\Delta x$ are distributed, then knowing how to
average $e^{i\varphi}$. The next two sections take care of this.

### Water molecules perform a random walk

A water molecule undergoes about $10^{12}$ collisions per second. Between two collisions, it moves a
fraction of a nanometre, then sets off again in any direction. Its path looks like that of a walker
who, at each step, would toss a coin to go left or right. This is called a random walk. Let us
compute how far this walker goes.

We only look at the motion along $x$, the only one the sequence measures. Every $\tau$ seconds, the
molecule takes a step of length $\ell$, to the right ($s = +\ell$) or to the left ($s = -\ell$),
with the same probability. After $N$ steps, it is at

$$
x = s_1 + s_2 + \dots + s_N .
$$

1. The mean of a sum is the sum of the means. Each step is $+\ell$ or $-\ell$ with the same
   probability, so $\langle s_i\rangle = 0$, and $\langle x\rangle = 0$. On average, the walker
   goes nowhere.
2. What grows is the distance from the starting point. We measure it by its square, which does not
   depend on the direction. For two steps, $(s_1 + s_2)^2 = s_1^2 + s_2^2 + 2\,s_1 s_2$. For $N$
   steps, we likewise get all the squares, plus all the cross products,

   $$
   x^2 = \sum_{i} s_i^2 + \sum_{i\ne j} s_i\,s_j .
   $$

3. We average term by term. Each square is always $\ell^2$. A cross product $s_i s_j$ is $+\ell^2$
   when the two steps go the same way and $-\ell^2$ otherwise. The steps are independent, so both
   cases are equally frequent, and the mean of the product is zero. Only the $N$ squares remain,

   $$
   \langle x^2\rangle = N\,\ell^2 .
   $$

4. In a time $t$, the molecule takes $N = t/\tau$ steps. Therefore

```{math}
:label: eq-sg-einstein-en
\langle x \rangle = 0, \qquad \boxed{\;\langle x^2 \rangle = N\,\ell^2 = \frac{\ell^2}{\tau}\,t = 2\,D\,t\;}, \qquad D = \frac{\ell^2}{2\,\tau}
```

This is Einstein's law, published in 1905 {cite:p}`einstein1905`. It serves as the definition of
the diffusion coefficient $D$, which gathers the two parameters of the model. Neither $\ell$ nor
$\tau$ is known separately, and they are not needed, since only $D$ can be measured. Step 3
contains a rule that will be used again throughout the chapter. When independent terms are added,
the cross products vanish on average, and the variances add up.

Let us put in numbers. For free water, $D = 3.0\times10^{-9}$ m²/s. If the time between two
collisions is $\tau = 10^{-12}$ s, a step measures $\ell = \sqrt{2D\tau} = \sqrt{6\times10^{-21}}$ m,
or 0.08 nm, less than the size of a molecule. In 50 ms, the molecule takes
$N = 0.05/10^{-12} = 5\times10^{10}$ steps, nearly 4 m of path. Yet it only moves
$\sqrt{2Dt} = \sqrt{2 \times 3.0\times10^{-9} \times 0.05} = 17$ µm away from its starting point.
The walker walks a lot and hardly gets anywhere.

:::{iframe} /figures/marche-aleatoire.html#lang=en
:label: fig-sg-marche-en
:class: fig-marche-aleatoire
:width: 100%
:title: The random walk of water molecules
:placeholder: ../img/placeholders/marche-aleatoire-en.png

On the left, 600 molecules released at the same point. At the top right, the mean square of their
displacement along $x$ over time, compared with the line $2Dt$. At the bottom, the distribution of
these displacements, compared with a Gaussian of standard deviation $\sqrt{2Dt}$. The "Between two
walls" mode is used in [chapter 4](#sec-r-dt-en).
*Source: interactive figure `figures/marche-aleatoire.html`.*
:::

Start the animation of @fig-sg-marche-en. The 600 molecules leave from the same point, like a drop of
ink placed in a glass of water. The cloud spreads without ever drifting, because no direction is
favoured. At the top right, the mean square of the displacements rises in a straight line with
time, on the line $2Dt$ of equation {eq}`eq-sg-einstein-en`. The dashed circle has the typical
displacement in two dimensions as its radius. The motions along $x$ and along $y$ are independent,
their squares add up, and $\langle x^2 + y^2\rangle = 2Dt + 2Dt = 4Dt$. In three dimensions, we
would find $6Dt$. But the sequence only measures the displacement along the gradient, and it is
$2Dt$ that counts throughout the book.

:::{note} Why a square root
A molecule that went straight ahead would cover a distance proportional to $t$. In a random walk,
the steps partly cancel out and only their squares add up. The typical distance therefore only
grows as $\sqrt{t}$, and it takes four times longer to go twice as far.
:::

At the bottom of the figure, the displacements are distributed in a bell. To understand why, think
of a Galton board. Balls fall through rows of pins, and at each pin they go left or right at random.
With 4 rows, there are $2^4 = 16$ possible paths. A single one ends 4 bins to the right, 4 end 2 bins
to the right, 6 come back to the middle, 4 end 2 bins to the left, and a single one 4 bins to the
left. The middle is the most likely because the most paths lead there, and the distribution 1, 4,
6, 4, 1 is already a small bell. A water molecule is a ball that meets billions of pins, and its
bell becomes a Gaussian, with variance $2Dt$,

```{math}
:label: eq-sg-gauss-en
P(\Delta x, t) = \frac{1}{\sqrt{4\pi D t}}\; \exp\!\Big(-\frac{\Delta x^2}{4 D t}\Big)
```

[Appendix D](#sec-d-intro-en) checks that this function indeed describes diffusion at every
instant.

:::{iframe} /figures/planche-galton.html#lang=en
:label: fig-sg-galton-en
:class: fig-planche-galton
:width: 100%
:title: The Galton board
:placeholder: ../img/placeholders/planche-galton-en.png

A Galton board. At each pin, the ball goes left or right with the same probability. The numbers on
the pins count the paths that lead there, and those at the bottom the paths that lead to each bin.
The red line is the Gaussian of variance $N$. At the bottom, the mean square of the final position
for each number of rows $N$, compared with the line $\langle x^2\rangle = N$.
*Source: interactive figure `figures/planche-galton.html`.*
:::

In @fig-sg-galton-en, keep 4 rows and drop some balls. The bins fill up in the proportions 1, 4, 6,
4, 1, and each number on a pin is the sum of the two numbers just above it. Then switch to 16 rows
and add 1000 balls at once. The distribution becomes a bell, almost identical to the Gaussian. The
bottom panel shows Einstein's law itself. Each row is a step, the number of rows plays the role of
time, and the mean square of the position grows in a straight line, $\langle x^2\rangle = N$ in
units of $\ell^2$.

The table gathers the values of $D$ used by all the figures of the book, at 3 T
{cite:p}`pierpaoli1996,lebihan1986`. They are given in $10^{-3}$ mm²/s, the unit of clinical maps,
which is exactly 1 µm²/ms, since
$1\ \mu\text{m}^2/\text{ms} = 10^{-6}\ \text{mm}^2 / 10^{-3}\ \text{s} = 10^{-3}\ \text{mm}^2/\text{s}$.
With this unit, the typical distance can be computed in your head. For white matter in 50 ms,
$\sqrt{2 \times 0.70 \times 50} = \sqrt{70} = 8.4$ µm.

| Medium | $D$ ($10^{-3}$ mm²/s) | Typical distance in 50 ms | $T_2$ (ms) |
|---|---|---|---|
| Free water at 37 °C, CSF | 3.0 | 17 µm | 2000 |
| Grey matter | 0.85 | 9 µm | 110 |
| White matter (averaged over directions) | 0.70 | 8 µm | 80 |
| Acute stroke | 0.40 | 6 µm | 90 |
| Vasogenic edema | 1.1 | 10 µm | 220 |

In the brain, water diffuses three to four times more slowly than in a glass of water. Membranes,
organelles and large molecules block its way. And the distances involved, around 10 µm, are those
of a cell. All the sensitivity of diffusion to microstructure comes from there, and
[chapter 4](#sec-r-intro-en) studies it in detail.

### The average of the phases

The angle of a spin is proportional to its displacement, $\varphi = q\,\Delta x$. Multiplying a
variable by $q$ multiplies its mean by $q$ and its variance by $q^2$. The angles are therefore also
distributed in a bell, with zero mean and variance

$$
\langle \varphi^2 \rangle = q^2\,\langle \Delta x^2 \rangle = 2\,q^2 D\,t .
$$

It remains to average the arrows $e^{i\varphi}$. Think of the volume of a class singing in chorus,
an image we will meet again in [chapter 4](#sec-r-adc-vs-micro-en). The angle of each spin says
where each student is in the song. If everyone is together, the voices add up and the choir sounds
loud. If each one is a little out of step, the voices blur and the choir sounds weaker, although
nobody sings more softly. The signal of the voxel is this volume.

:::{iframe} /figures/somme-phaseurs.html#lang=en
:label: fig-sg-phaseurs-en
:class: fig-somme-phaseurs
:width: 100%
:title: Adding up the spins of a voxel
:placeholder: ../img/placeholders/somme-phaseurs-en.png

On the left, the 300 spins of a voxel, each represented by an arrow of length 1 in the transverse
plane. Their phases are drawn at random from a Gaussian. The black arrow is their average, that is
the signal. In "Tip to tail" mode, the same arrows are placed one after the other. On the right, the
length of the average as a function of the spread of the phases, compared with equation
{eq}`eq-sg-moyenne-phase-en`. *Source: interactive figure `figures/somme-phaseurs.html`.*
:::

Follow the guided tour of @fig-sg-phaseurs-en. With "① Spins in phase", all the arrows overlap and
the average is 1. With "② White matter, b = 1000", the angles spread into a fan, the arrows pull in
slightly different directions, and the black arrow shrinks to about half. Since the fan is
symmetric around zero, what goes up compensates what goes down, and the black arrow stays lying on
the $M_x$ axis. Diffusion lowers the length of the signal without touching its phase. With "③ CSF,
b = 1000", the fan covers almost the whole circle and almost nothing is left. In "Tip to tail"
mode, the chain of arrows then coils up on itself like a random walk and ends very close to its
starting point. The "④ Bulk motion" button turns the whole fan by the same angle. The black arrow
swings round but keeps exactly its length, as announced in [chapter 1](#sec-sq-pieges-en).

We can now do the calculation, in two ways.

For a small fan, we expand $e^{i\varphi} = \cos\varphi + i\sin\varphi$ when $\varphi$ is small,
$\cos\varphi \approx 1 - \varphi^2/2$ and $\sin\varphi \approx \varphi$. The average is then

$$
\big\langle e^{i\varphi} \big\rangle \approx 1 + i\,\langle\varphi\rangle - \frac{\langle\varphi^2\rangle}{2} = 1 - \frac{\langle\varphi^2\rangle}{2}.
$$

The imaginary part has disappeared, since $\langle\varphi\rangle = 0$, and the arrow stays lying
down. The signal only drops by half the variance. A small offset therefore costs very little.

For any fan, we write the average with the bell-shaped distribution of the angles, of variance
$\sigma^2 = \langle\varphi^2\rangle$, and we group the two exponentials. Line by line,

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

The second line puts the two exponents over the same denominator. The third completes the square,
since $(\varphi - i\sigma^2)^2 = \varphi^2 - 2i\sigma^2\varphi - \sigma^4$. The fourth takes out the
term $\sigma^4/2\sigma^2 = \sigma^2/2$, which does not depend on $\varphi$. What remains is a bell
that is simply shifted, whose area is 1 like that of any normalised bell. We keep

```{math}
:label: eq-sg-moyenne-phase-en
\big\langle e^{i\varphi} \big\rangle = e^{-\langle\varphi^2\rangle/2}
```

For a small fan, $e^{-\langle\varphi^2\rangle/2} \approx 1 - \langle\varphi^2\rangle/2$, and we
recover the first calculation. The result is real and positive, as the figure showed, and it only
depends on the spread of the angles. With a standard deviation of 1 rad, or 57°, $e^{-0.5} = 0.61$
of the signal remains. With 2 rad, only $e^{-2} = 0.14$ remains. The curve on the right of
@fig-sg-phaseurs-en plots exactly this formula.

### With very short lobes

We can now put everything together in the simplest case, that of chapter 1, where the lobes are so
short that the spin does not move while they are on. The spin diffuses during the whole time
$\Delta$ that separates the two lobes, so $\langle\Delta x^2\rangle = 2D\Delta$, and
$\langle\varphi^2\rangle = 2\,q^2 D\,\Delta$. Equation {eq}`eq-sg-moyenne-phase-en` gives

```{math}
:label: eq-sg-etroites-en
\frac{S}{S_0} = e^{-\langle\varphi^2\rangle/2} = e^{-q^2 D\,\Delta} \qquad (\delta \ll \Delta)
```

With the clinical setting of chapter 1, $q = 0.214$ rad/µm, $\Delta = 30$ ms, and in white matter
$D = 0.70$ µm²/ms, we find $q^2 D\Delta = 0.0458 \times 0.70 \times 30 = 0.96$, and
$S/S_0 = e^{-0.96} = 0.38$. But with 20 ms lobes, this calculation is too rough. The molecules also
move during the lobes, and the next section shows that 0.47 of the signal actually remains.

(sec-sg-b-en)=
### The b-value

To account for the motion during the lobes, we cut the sequence into small intervals of duration
$dt$, and we look at what each small step $dx$ taken during one of them costs. We do it in four
steps.

1. What a step costs. We write $q(t)$ for the slope of the phase ramp at time $t$, that is the area
   of the gradient since the start, multiplied by $\gamma$,

   $$
   q(t) = \gamma\int_0^t G_{\text{eff}}(t')\,dt' .
   $$

   The gradient is counted with the opposite sign before the 180°, since the 180° flips everything
   that precedes it. A step $dx$ taken at time $t$ shifts the molecule for the whole rest of the
   sequence. The gradients played after $t$ therefore see it elsewhere, and give it
   $q(\text{TE}) - q(t)$ more radians per micrometre of shift. At the echo, the second lobe has
   exactly undone the first, so $q(\text{TE}) = 0$, and the step changes the final angle by

   $$
   d\varphi = \big[\,q(\text{TE}) - q(t)\,\big]\,dx = -\,q(t)\,dx .
   $$

2. The sum of the steps. The final angle is the sum of the costs of all the steps,

   $$
   \varphi = -\sum_k q(t_k)\,dx_k .
   $$

3. Its variance. The steps are independent and have zero mean. According to Einstein's law applied
   to an interval $dt$, each has variance $\langle dx_k^2\rangle = 2D\,dt$. Each step is multiplied
   by $q(t_k)$, so its variance by $q(t_k)^2$, and the variances of independent terms add up,

   $$
   \begin{aligned}
   \langle\varphi^2\rangle &= \sum_k q(t_k)^2\,\langle dx_k^2\rangle = \sum_k q(t_k)^2 \times 2D\,dt \\
   &= 2D\int_0^{\text{TE}} q(t)^2\,dt .
   \end{aligned}
   $$

4. The signal. The angle is a sum of a very large number of small independent terms. As for the
   Galton board, its distribution is a bell, and equation {eq}`eq-sg-moyenne-phase-en` gives

   $$
   \frac{S}{S_0} = e^{-\langle\varphi^2\rangle/2} = \exp\!\Big(-D\int_0^{\text{TE}} q(t)^2\,dt\Big) .
   $$

Everything that depends on the sequence therefore fits in a single number, the b-value, which is
the area under the curve $q(t)^2$,

```{math}
:label: eq-sg-b-integrale-en
b = \int_0^{\text{TE}} q(t)^2\,dt, \qquad \frac{S}{S_0} = e^{-b\,D}
```

One can see $q(t)$ as an exchange rate, which converts micrometres travelled into radians lost, and
which varies during the sequence. During the wait between the lobes, it equals $q = \gamma G\delta$,
0.214 rad/µm with the clinical setting, and each step is paid at the full price. A step taken at
the very start of the first lobe costs almost nothing, because both lobes see the new position, and
the label is right. A step taken at the very end of the second lobe costs almost nothing either,
because both lobes saw the old position. With very short lobes, the rate is $q$ during the whole of
$\Delta$ and zero elsewhere. The area is then $q^2\Delta$, and we recover equation
{eq}`eq-sg-etroites-en`. [Appendix E](#sec-e-intro-en) finds the same rule in another way, by
following the magnetization rather than the molecules.

:::{iframe} /figures/valeur-b.html#lang=en
:label: fig-sg-valeur-b-en
:class: fig-valeur-b
:width: 100%
:title: The b-value, area under q(t)²
:placeholder: ../img/placeholders/valeur-b-en.png

The sequence of chapter 1. In the middle, $q(t)$, the exchange rate between displacement and angle
at each instant, drawn without its sign. At the bottom, $q(t)^2$, whose area is the b-value. The
three typical settings give about the same $b$.
*Source: interactive figure `figures/valeur-b.html`.*
:::

In @fig-sg-valeur-b-en, $q(t)$ has the shape of a trapezoid. We count time from the start of the
first lobe, and compute the area of $q^2$ piece by piece.

- During the first lobe, from $t = 0$ to $t = \delta$, the rate rises in a straight line,
  $q(t) = \gamma G\,t$. The area of its square is
  $\int_0^{\delta} \gamma^2 G^2 t^2\,dt = \gamma^2 G^2 \big[t^3/3\big]_0^{\delta} = \gamma^2 G^2\,\delta^3/3$.
- During the wait, from $\delta$ to $\Delta$, the rate stays at $\gamma G\delta$. The area is that
  of a rectangle, $\gamma^2 G^2\delta^2\,(\Delta - \delta)$.
- During the second lobe, from $\Delta$ to $\Delta + \delta$, the rate goes back down in a straight
  line to zero. It is the rise run backwards, and the area is again $\gamma^2 G^2\,\delta^3/3$.

We add the three pieces, factoring out $\gamma^2G^2\delta^2$,

$$
b = \gamma^2 G^2\delta^2\Big(\frac{\delta}{3} + \Delta - \delta + \frac{\delta}{3}\Big) = \gamma^2 G^2\delta^2\Big(\Delta - \frac{\delta}{3}\Big).
$$

```{math}
:label: eq-sg-b-en
\boxed{\;b = \gamma^2\,G^2\,\delta^2\,\Big(\Delta - \frac{\delta}{3}\Big)\;}
```

```{math}
:label: eq-sg-sb-en
\boxed{\;\frac{S}{S_0} = e^{-b\,D}\;}
```

Compared with very short lobes, the time $\Delta$ is replaced by $\Delta - \delta/3$, the effective
diffusion time. This third comes from the two triangles. During each lobe, the square of the rate is
on average only a third of its full value, since the mean of $(t/\delta)^2$ between 0 and $\delta$
is $1/3$. The steps taken during the lobes therefore count less than those taken during the wait.

Let us do the full calculation with the clinical setting, $G = 40$ mT/m, $\delta = 20$ ms and
$\Delta = 30$ ms, in SI units,

$$
\begin{aligned}
\gamma G \delta &= 2.675\times10^{8} \times 0.040 \times 0.020 = 2.14\times10^{5}\ \text{rad/m} \\
(\gamma G \delta)^2 &= 4.58\times10^{10}\ \text{rad}^2/\text{m}^2 \\
\Delta - \delta/3 &= 0.030 - 0.0067 = 0.0233\ \text{s} \\
b &= 4.58\times10^{10} \times 0.0233 = 1.07\times10^{9}\ \text{s/m}^2 = 1070\ \text{s/mm}^2 .
\end{aligned}
$$

The last line uses $1\ \text{m}^2 = 10^{6}\ \text{mm}^2$. This is the "Clinical" setting of
@fig-sg-valeur-b-en. For white matter,
$bD = 1070\ \text{s/mm}^2 \times 0.70\times10^{-3}\ \text{mm}^2/\text{s} = 0.75$, a dimensionless
number, and $e^{-0.75} = 0.47$ of the signal remains. The very short lobes gave 0.38. They
overestimated $b$ by the ratio $\Delta/(\Delta - \delta/3) = 30/23.3 = 1.29$, that is by 29%.

@fig-sq-phases-en of chapter 1 also makes it possible to check equation {eq}`eq-sg-sb-en` without
any calculation. When $D$ or $G$ is changed, the simulated signal at the echo follows the dashed
line $e^{-bD}$.

### How to read the formula

$b$ grows as the square of $G$ and the square of $\delta$. Doubling the gradient amplitude
therefore multiplies $b$ by four. It only grows in proportion to $\Delta$, on the other hand. Above
all, only the product $b\,D$ matters. Two sequences with the same $b$ attenuate the same tissue in
the same way, whatever $G$, $\delta$ and $\Delta$, at least as long as diffusion is free.
[Chapter 4](#sec-r-dt-en) shows that this is no longer quite true in a tissue.

$b$ is the exposure time of the photo of chapter 1. The larger it is, the more what moves fades
away. The resemblance with $e^{-\text{TE}/T_2}$ is no coincidence, $b$ plays the role of TE, and
$D$ that of $1/T_2$. Increasing $b$ gives more diffusion contrast, but also less signal. With the
clinical value $b = 1000$ s/mm², the product $bD$ is simply the value of $D$ in $10^{-3}$ mm²/s.
For white matter, $bD = 1000 \times 0.70\times10^{-3} = 0.70$ and $e^{-0.70} = 0.50$. Here is what
remains of each tissue.

| Medium | $b\,D$ | $S/S_0 = e^{-bD}$ |
|---|---|---|
| CSF | 3.0 | 5% |
| Grey matter | 0.85 | 43% |
| White matter | 0.70 | 50% |
| Acute stroke | 0.40 | 67% |
| Vasogenic edema | 1.1 | 33% |

The stroke keeps two thirds of its signal while the neighbouring white matter only keeps half.
Without gradients, it was 1.15 times brighter than the white matter. With the gradients, it is
$1.15 \times 0.67/0.50 = 1.15 \times 1.35 = 1.55$ times brighter. The CSF, for its part, almost
completely goes out. The readout line of @fig-sg-irm-en gives these two ratios with the
"② Acute stroke" button.

(sec-sg-t2-en)=
### The complete signal and the T₂ shine-through

The sequence remains a spin echo. With a TR long compared with $T_1$, the magnetization has time to
grow back between two excitations, and $T_1$ hardly plays a role. The signal is then the product of
three factors

```{math}
:label: eq-sg-complet-en
S(b, \text{TE}) = \underbrace{\text{PD}\; e^{-\text{TE}/T_2}}_{S_0}\;\; e^{-b\,D}
```

The factor $S_0$ is the signal of an ordinary spin echo. It carries the proton density (PD) and the
$T_2$ weighting. The last factor carries the diffusion. Since the TE is long, from 60 to 100 ms
([chapter 1](#sec-sq-reglages-en)), $S_0$ is strongly $T_2$-weighted, and that is where everything
happens.

Think of a lamp seen through a tinted window. What you see depends on the power of the lamp and on
the tint of the window. $S_0$ is the lamp, which depends on the proton density and on $T_2$.
$e^{-bD}$ is the window, which depends on diffusion. A very powerful lamp behind a dark window can
look as bright as a weak lamp behind a light window. A lesion can therefore be bright on the
diffusion image for two opposite reasons.

Let us compare the two lesions of @fig-sg-irm-en with white matter, with TE = 80 ms and
$b = 1000$ s/mm². The simulator gives white matter a proton density of 0.70 and a $T_2$ of 80 ms,
the stroke 0.72 and 90 ms, and the edema 0.90 and 220 ms. We first compute the lamp, the ratio of
the $S_0$,

$$
\begin{aligned}
\text{Stroke} &: \quad \frac{0.72\, e^{-80/90}}{0.70\, e^{-80/80}} = \frac{0.72 \times 0.411}{0.70 \times 0.368} = \frac{0.296}{0.258} = 1.15 \\
\text{Edema} &: \quad \frac{0.90\, e^{-80/220}}{0.70\, e^{-80/80}} = \frac{0.90 \times 0.695}{0.258} = \frac{0.626}{0.258} = 2.43
\end{aligned}
$$

then the window, the ratio of the diffusion factors,

$$
\begin{aligned}
\text{Stroke} &: \quad \frac{e^{-0.40}}{e^{-0.70}} = e^{0.30} = 1.35 \\
\text{Edema} &: \quad \frac{e^{-1.10}}{e^{-0.70}} = e^{-0.40} = 0.67
\end{aligned}
$$

The diffusion signal is the product of the two, $1.15 \times 1.35 = 1.55$ for the stroke and
$2.43 \times 0.67 = 1.63$ for the edema. The table sums up this calculation.

| | Acute stroke | Vasogenic edema |
|---|---|---|
| $T_2$ | 90 ms, almost normal | 220 ms, much longer |
| $D$ | 0.40, reduced | 1.1, increased |
| The lamp, $S_0$ relative to white matter | 1.15 | 2.43 |
| The window, $e^{-bD}$ relative to white matter | 1.35 | 0.67 |
| Diffusion signal relative to white matter | 1.55 | 1.63 |
| On the ADC map | dark | light |

The edema is a very powerful lamp behind a darker window. The fast diffusion does make it lose a
third of its signal compared with white matter, but its very long $T_2$ had given it almost two and
a half times more to start with. Radiologists call this the $T_2$ shine-through effect. It is the
answer to the question of the introduction.

:::{iframe} /figures/lampe-vitre.html#lang=en
:label: fig-sg-lampe-en
:class: fig-lampe-vitre
:width: 100%
:title: The lamp and the window
:placeholder: ../img/placeholders/lampe-vitre-en.png

The $T_2$ shine-through. For white matter, the acute stroke and the vasogenic edema, the lamp
$S_0 = \text{PD}\,e^{-\text{TE}/T_2}$, the window $e^{-bD}$, and what the diffusion image and the
ADC map show. Bottom left, the three factors and the ADC relative to white matter. Bottom right,
the ratio of the diffusion signal to that of white matter as a function of $b$, solid, and that of
the ADC map, dashed. *Source: interactive figure `figures/lampe-vitre.html`.*
:::

The "① The calculation in the text" button of @fig-sg-lampe-en reproduces the table, lamp, window
and product for both lesions. On the diffusion image, the two lesions are almost equally bright,
whereas on the ADC map they are opposite. With "③ Longer TE", the lamp of the edema grows even
more, and the trap gets worse. With "④ Higher b", the window of the edema darkens faster than its
lamp shines, and it falls below white matter beyond about $b = 2200$ s/mm². Raising $b$ therefore
reduces the $T_2$ shine-through, but only the ADC map removes it.

(sec-sg-ajustement-en)=
## Data fitting

### Two images are enough

To know the tint of a window, it is enough to look at the lamp with and without the window, and to
take the ratio. In the same way, we acquire two images at the same TE, one at $b = 0$ and the other
at $b > 0$. The calculation fits in three lines.

1. According to equation {eq}`eq-sg-complet-en`, the same voxel gives $S(0) = S_0$ and
   $S(b) = S_0\,e^{-bD}$.
2. In the ratio, $S_0$ disappears, and with it the proton density and $T_2$,
   $S(0)/S(b) = 1/e^{-bD} = e^{bD}$.
3. The logarithm undoes the exponential, $\ln\big(S(0)/S(b)\big) = bD$, and it remains to divide by
   $b$.

```{math}
:label: eq-sg-adc2-en
\boxed{\;\text{ADC} = \frac{1}{b}\,\ln\frac{S(0)}{S(b)}\;}
```

We apply this formula to each voxel, and the map is done. Take a voxel worth 1000 at $b = 0$ and
497 at $b = 1000$ s/mm². The ratio is $1000/497 = 2.012$, its logarithm $\ln 2.012 = 0.699$, and
$\text{ADC} = 0.699/1000\ \text{s/mm}^2 = 0.70\times10^{-3}$ mm²/s. This is white matter.

This result is called the apparent diffusion coefficient, or ADC. It is apparent because in a
tissue it depends a little on the sequence that measures it ([chapter 4](#sec-r-dt-en)). A reduced
diffusion therefore gives a strong signal on the diffusion image and a low value on the ADC map.
Radiologists always read the two together.

### With more than two b-values

If several values of $b$ are available, we take the logarithm of equation
{eq}`eq-sg-complet-en`. The logarithm of a product is the sum of the logarithms, and
$\ln e^{-bD} = -bD$, so

```{math}
:label: eq-sg-fit-en
\ln S(b) = \ln S_0 - b\,D
```

The logarithm of the signal is a straight line as a function of $b$, which starts from $\ln S_0$
and goes down with a slope $-D$. It is enough to fit a straight line by least squares, which is
what @fig-sg-ajustement-en does.

:::{iframe} /figures/ajustement-adc.html#lang=en
:label: fig-sg-ajustement-en
:class: fig-ajustement-adc
:width: 100%
:title: Fitting the ADC in a voxel
:placeholder: ../img/placeholders/ajustement-adc-en.png

On the left, a voxel. The black line is the true decay, the blue dots the noisy measurements and
the red line the fit. "New draw" repeats the measurement with another noise. On the right, the
relative uncertainty on $D$ according to the chosen $b$, and the blue dot is the standard deviation
observed over 3000 simulated measurements.
*Source: interactive figure `figures/ajustement-adc.html`.*
:::

### How precise?

Measuring the ADC with two images is a bit like measuring the slope of a path with two stakes,
reading their height on a ruler that shakes. If the stakes are too close, the difference in height
is small, and the slightest reading error spoils the slope. If they are too far apart, the second
one is in the fog, and its height is hard to read. In between, there is an ideal distance. Here, the
stakes are the two images, their distance is $b$, and the fog is the noise of the image at high
$b$, whose signal has become weak.

Each image contains noise, with standard deviation $\sigma$. We write $\text{SNR} = S_0/\sigma$ for
the signal-to-noise ratio of the image at $b = 0$. We propagate this noise through equation
{eq}`eq-sg-adc2-en` in four steps.

1. A small error $dS$ on a signal $S$ changes $\ln S$ by $dS/S$, since the derivative of $\ln S$ is
   $1/S$. It is the relative error that counts.
2. The ADC equals $\big[\ln S(0) - \ln S(b)\big]/b$. Each logarithm carries an error of standard
   deviation $\sigma/S$. The two images have independent noises, and their variances add up,

   $$
   \sigma_{\text{ADC}}^2 = \frac{1}{b^2}\Big[\frac{\sigma^2}{S(0)^2} + \frac{\sigma^2}{S(b)^2}\Big] .
   $$

3. We replace $S(0) = S_0$ and $S(b) = S_0\,e^{-bD}$, so $1/S(b)^2 = e^{2bD}/S_0^2$, and

   $$
   \sigma_{\text{ADC}}^2 = \frac{\sigma^2}{b^2\,S_0^2}\,\big[1 + e^{\,2bD}\big] .
   $$

4. We take the square root, divide by $D$, and bring out the SNR,

```{math}
:label: eq-sg-sigma-en
\frac{\sigma_{D}}{D} = \frac{1}{\text{SNR}}\;\frac{\sqrt{1 + e^{\,2bD}}}{b\,D}
```

With $\text{SNR} = 30$ and $D = 0.8\times10^{-3}$ mm²/s, let us compare three values of $b$.

| $b$ (s/mm²) | $bD$ | $\sqrt{1 + e^{2bD}}$ | $\sigma_D/D$ |
|---|---|---|---|
| 200 | 0.16 | $\sqrt{1 + 1.38} = 1.54$ | $1.54/(0.16 \times 30) = 32$% |
| 1000 | 0.80 | $\sqrt{1 + 4.95} = 2.44$ | $2.44/(0.80 \times 30) = 10$% |
| 4000 | 3.2 | $\sqrt{1 + 602} = 24.6$ | $24.6/(3.2 \times 30) = 26$% |

The stakes that are too close give a 32% error, the stakes in the fog 26%, and the right spacing
10%. The best $b$ is found by looking for the minimum of $f(x) = \sqrt{1 + e^{2x}}/x$, with
$x = bD$. It is simpler to look for that of its logarithm,
$\ln f = \tfrac12\ln(1 + e^{2x}) - \ln x$, whose derivative must vanish,

$$
\frac{e^{2x}}{1 + e^{2x}} - \frac{1}{x} = 0
\quad\Longleftrightarrow\quad x\,e^{2x} = 1 + e^{2x}
\quad\Longleftrightarrow\quad x = 1 + e^{-2x} .
$$

The second form is obtained by multiplying by $x(1 + e^{2x})$, the third by dividing by $e^{2x}$. We
solve it by replacing $x$ with $1 + e^{-2x}$ until nothing moves any more. Starting from $x = 1$, we
successively find $1.135$, $1.103$, $1.110$ and then $1.109$. At the minimum,
$f = \sqrt{1 + e^{2.22}}/1.11 = \sqrt{10.2}/1.11 = 2.9$. Therefore

```{math}
:label: eq-sg-bopt-en
b_{\text{opt}} \approx \frac{1.11}{D}, \qquad \left.\frac{\sigma_D}{D}\right|_{\min} \approx \frac{2.9}{\text{SNR}}
```

For the brain, with $D$ between 0.70 and $0.85\times10^{-3}$ mm²/s, we find $b_{\text{opt}}$
between $1.11/0.85\times10^{-3} = 1300$ and $1.11/0.70\times10^{-3} = 1600$ s/mm². The clinical value
of 1000 s/mm² is not far off, especially since the minimum is very flat. With an SNR of 30, one
cannot hope for better than $2.9/30 = 10$% uncertainty per voxel from two images
{cite:p}`jones1999`. To check it in @fig-sg-ajustement-en, set $D = 0.8$ and SNR = 30, then vary the
highest $b$ from 200 to 4000. The blue dot follows the purple curve, except at the far right.

### The noise floor

This "except at the far right" has an explanation. A microphone placed in a silent room never shows
zero, because it hears its own hiss. A magnitude image does the same. The noise is added to both
components of the magnetization, and the magnitude, which cannot be negative, always shows a
positive value. Where the true signal is zero, it is on average
$\sqrt{\pi/2}\,\sigma \approx 1.25\,\sigma$ ([appendix B](#sec-b-rice-en)). This is the noise floor,
the dotted line of @fig-sg-ajustement-en. When the signal at high $b$ comes down to this floor, it
is overestimated, the slope looks gentler than it is, and $D$ is underestimated. This is a bias, and
repeating the measurement does not make it go away.

Set $D = 3.0$ (the CSF), SNR = 20 and $b = 3000$. The mean of the 3000 draws is now only about
1.0, three times less than the true value. The same bias can be seen in @fig-sg-irm-en with the "④ b too high" button, where the CSF
darkens on the ADC map. In practice, the weakest signal is kept at least three times above the
floor, that is $S(b) \ge 3 \times 1.25\,\sigma \approx 4\,\sigma$. With $S(b) = S_0\,e^{-bD_{\max}}$
and $S_0 = \text{SNR}\times\sigma$, this gives $e^{-b\,D_{\max}} \ge 4/\text{SNR}$, where $D_{\max}$
is the diffusion of the fastest tissue one wants to measure. With an SNR of 25, the CSF requires
$e^{-3.0\,b/1000} \ge 0.16$, so $b \le 1000 \times \ln(6.25)/3.0 = 610$ s/mm². This is why the CSF
often looks slower than it is on clinical maps acquired at $b = 1000$ s/mm².

(sec-sg-pieges-en)=
## Benefits and pitfalls

The ADC map has real qualities. It is a physical quantity, in mm²/s, that can be compared from one
patient to another and from one scanner to another. It depends neither on $T_2$, nor on the proton
density, nor on the sensitivity of the coil. Two images are enough to compute it, with a model of
only two parameters. But

- **a lesion that is bright on the diffusion image does not necessarily have reduced diffusion**. A
  powerful lamp, a long $T_2$, can give it this signal, and only the ADC map decides;
- **the noise floor makes large ADCs underestimated**, such as that of the CSF, as soon as $b$ is
  too high for the available SNR;
- **the displayed b-values assume perfectly calibrated gradients**. Since $b$ varies as $G^2$, an
  error of 2% on $G$ gives $1.02^2 - 1 = 4$% on $b$, hence on the ADC;
- **the two images must overlap exactly**. A motion of the patient, or the distortions due to eddy
  currents, which change with $b$, spoil the ratio at the edges of structures;
- **the ADC depends on the direction of the gradient** in white matter
  ([chapter 3](#sec-tn-intro-en)), and on the diffusion time in all tissues
  ([chapter 4](#sec-r-dt-en)).

## Summary

| What we write | What it means |
|---|---|
| $\langle\Delta x^2\rangle = 2Dt$ | the molecules move away as $\sqrt t$, in a bell |
| $\langle e^{i\varphi}\rangle = e^{-\langle\varphi^2\rangle/2}$ | scattered angles give a weaker signal, without turning it |
| $b = \int q(t)^2\,dt = \gamma^2G^2\delta^2(\Delta - \delta/3)$ | the weighting, set by the sequence |
| $S = \text{PD}\,e^{-\text{TE}/T_2}\,e^{-bD}$ | the diffusion image remains $T_2$-weighted |
| $\text{ADC} = \ln\big(S(0)/S(b)\big)/b$ | the ratio of two images removes $T_2$ |
| $b_{\text{opt}} \approx 1.11/D$ | the best compromise between contrast and noise |

The diffusion image mixes the lamp and the window. The ADC map only keeps the window, provided that
$b$ is neither too low nor too high for the noise.

## Exercise

**Exercise 2 — Two bright lesions**

A patient has two white matter lesions, A and B. Both are bright on the diffusion image at
$b = 1000$ s/mm², acquired with TE = 80 ms. One is an acute stroke, the other a vasogenic edema.

a. Before measuring anything, say whether the diffusion image alone tells which one is the stroke.

b. In @fig-sg-ex-en, click in the centre of each lesion to place a region of interest there, and
compute their ADC with equation {eq}`eq-sg-adc2-en`.

c. Which one is the stroke? Also measure the white matter, and explain why the other lesion is
bright anyway.

:::{iframe} /figures/ex-deux-lesions.html#lang=en
:label: fig-sg-ex-en
:class: fig-ex-deux-lesions
:width: 100%
:title: Two bright lesions
:placeholder: ../img/placeholders/ex-deux-lesions-en.png

Exercise 2. The simulated brain with two lesions, at $b = 0$ and at $b = 1000$ s/mm². A click places
a region of interest and shows its mean signal on both images. The ADC map stays hidden until the
conclusion. "New patient" draws another case for practice.
*Source: interactive figure `figures/ex-deux-lesions.html`.*
:::

:::{dropdown} Solution
a. No. A lesion can be bright at $b = 1000$ because water diffuses little there, a light window, or
because its long $T_2$ already gave it a lot of signal at $b = 0$, a powerful lamp. The image at
$b = 0$ is needed to decide.

b. In the centre of A, $S(0) \approx 1253$ and $S(1000) \approx 417$. The ratio is
$1253/417 = 3.00$, its logarithm $\ln 3.00 = 1.10$, and
$\text{ADC} = 1.10/1000 = 1.10\times10^{-3}$ mm²/s. In the centre of B, $S(0) \approx 593$ and
$S(1000) \approx 395$. The ratio is $1.50$, its logarithm $0.41$, and
$\text{ADC} \approx 0.41\times10^{-3}$ mm²/s.

c. In the white matter, for example at (60, 60), just above A, $S(0) \approx 515$ and
$S(1000) \approx 252$, which gives an ADC of $\ln(515/252) = 0.71\times10^{-3}$ mm²/s. B, whose
diffusion is reduced, is the stroke. A is the edema. The lamp of A is $1253/515 = 2.4$ times more
powerful than that of white matter, because of its very long $T_2$. Its window is darker,
$e^{-1.10}/e^{-0.70} = 0.67$, but not enough to compensate, and A remains
$2.4 \times 0.67 = 1.6$ times brighter than white matter at $b = 1000$. This is the $T_2$
shine-through.
:::
