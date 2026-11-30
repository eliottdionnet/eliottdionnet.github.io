---
title: Appendix C — q-space, kurtosis and exchange
short_title: C. q-space, kurtosis, exchange
description: q-space, then the derivations for part 3 of the chapter. Diffusion diffraction and crossing fibres, signal as a Fourier transform, long-time pore shape for walls, a cylinder and a sphere, intermediate times from the modes, Guinier approximation, kurtosis of compartments and of a closed pore, why the ADC drops with b, Kärger exchange model, kurtosis versus diffusion time and permeability.
numbering:
  heading_2: true
  figure:
    enumerator: "C.%s"
  equation:
    enumerator: "C.%s"
---

This appendix starts with q-space, another way of reading the size and shape of pores, which does
not fit in the chapter because it is not accessible in the clinic. It then derives the formulas of
[part 3](#sec-r-compartiments-en) of the chapter. It shows where the shape of the pore comes from in
q-space, what the kurtosis of a tissue with several compartments or of a closed pore is, and how the
exchange of water between compartments lowers this kurtosis as the diffusion time gets longer.

(sec-r-q-en)=
## q-space

> Can the size of cells be read directly in the signal, without going through $D(t)$? This time,
> it is not the measurement time that is varied, but the strength of the encoding, $q$.

This section extends [part 2](#sec-r-dt-en) of the chapter, but the chapter does not need it. It
requires gradients beyond the reach of a clinical scanner.

Situation ⑤ of @fig-r-ajust-dt-en leaves a question open. At long times, $D(t)$ only gives the
variance of the position $\langle x^2\rangle$, and the same value gives 7.7 µm if two walls are
assumed, 10 µm if a sphere is assumed. To know which shape is right, the signal must be looked at
differently. The diffusion time is kept long, so that the molecules have explored the whole pore,
but $q$ is varied up to large values. At small $q$, the signal still depends only on
$\langle x^2\rangle$ ([below](#sec-c-guinier-en)). At large $q$, it depends on the whole shape of the
pore. What must be short here is the duration of the lobes, not the diffusion time.

With very brief lobes, a molecule that has moved by $\Delta x$ takes the phase $q\,\Delta x$, with
$q = \gamma G\delta$. The normalised signal $E(q) = S(q)/S_0$ is the fraction of signal left, and it
equals 1 without gradient. It is the average of $e^{iq\Delta x}$ over all the molecules, in other
words the Fourier transform of the distribution of displacements. The variable $q$ plays for
displacements the role that $k$ plays for positions in the image {cite:p}`callaghan1991`. For free
water, this transform is a Gaussian that decreases without ever vanishing. For a closed pore, it
vanishes for certain values of $q$.

### Signal modelling

At long times, the final position of a molecule no longer depends on its starting position. The
signal then becomes the square of the Fourier transform of the shape of the pore
([below](#sec-c-forme-en)). Between two walls a distance $a$ apart,

```{math}
:label: eq-r-forme-en
E(q) = \left[\frac{\sin(qa/2)}{qa/2}\right]^2
```

This is exactly the intensity of light diffracted by a slit, hence the name diffusion diffraction.
The signal vanishes at $qa/2 = \pi, 2\pi, 3\pi\dots$ For a cylinder of radius $R$, the first zeros
are at $qR = 3.83$ and $7.02$, for a sphere at $qR = 4.49$ and $7.73$. A sphere and two walls with
the same $\langle x^2\rangle$ therefore do not have their zeros at the same place. This is what
resolves the ambiguity of situation ⑤.

:::{iframe} /figures/diffraction.html#lang=en
:label: fig-r-diffraction-en
:class: fig-diffraction
:width: 100%
:title: Diffusion diffraction
:placeholder: ../img/placeholders/diffraction-en.png

Signal versus $q/2\pi$, on a logarithmic scale. In grey free water, in blue the shape of the pore
at long times, in red the signal at the chosen time $\Delta$ (two walls), in yellow the same shape
for pores of scattered sizes. *Source: interactive figure `figures/diffraction.html`.*
:::

### Data fitting

There is almost nothing to fit, since the position of the first zero directly gives the size
parameter, $a$ for two walls, $R$ for a cylinder or a sphere. This does not give an image of the
cell, though. A simple shape is assumed, and the ratio of the positions of the first two zeros only
checks which one fits best. It is 2 for walls, 1.83 for a cylinder and 1.72 for a sphere. When the
zeros are out of reach, the curvature of the signal at small $q$ still gives a size
([below](#sec-c-guinier-en)).

### Benefits and pitfalls

The size is read from the position of a zero, without fitting a curve or knowing $D_0$, and a few
simple shapes can also be told apart. But these zeros are not seen in a brain. Sizes there are
scattered, and each size puts its zeros elsewhere. In @fig-r-diffraction-en, for two walls, the signal
no longer goes down to zero with 10% scatter, and the slight dip that remains disappears around 20%.
For a sphere, it disappears from 14%. Brief lobes and a high $q$ are also needed. For the first zero
of a 10 µm cylinder, a gradient of the order of 1 T/m would be needed, ten times more than a
clinical scanner. What remains is the idea that the signal as a function of $q$ carries the imprint
of the size of the compartments.

(sec-r-dsi-en)=
### One use: crossing fibres

We start from the same idea: the signal as a function of $q$ is the Fourier transform of the
distribution of displacements, {eq}`eq-r-propagateur-en`. Diffusion spectrum imaging (DSI) applies
this idea in three dimensions {cite:p}`wedeen2005`. In each voxel, the signal is measured for about
500 vectors $q$, on a grid covering all directions and several strengths. An inverse Fourier
transform then gives the distribution of water displacements in each direction.

In white matter, water moves further along the axons than across them. When a single bundle crosses
the voxel, the distribution of displacements has a single peak, in its direction. When two bundles
cross there, it has two, one per bundle. The diffusion tensor, which assumes a single direction per
voxel, only sees an average direction between the two.

What is obtained is the orientation of each bundle in the voxel, even when they cross. Tractography
can then follow the fibres through these crossings. It is used, for example, to locate the bundles
to be spared before brain surgery.

### Exercise

**Exercise C — A mystery shape**

a. @fig-r-ex-forme-en shows the signal of an unknown sample, made of identical compartments: walls,
cylinders or spheres. Locate the first two dips. Which of these three simple shapes fits?

b. What is their size parameter?

:::{iframe} /figures/ex-forme-mystere.html#lang=en
:label: fig-r-ex-forme-en
:class: fig-ex-forme-mystere
:width: 100%
:title: Mystery shape
:placeholder: ../img/placeholders/ex-forme-mystere-en.png

Exercise C. Signal of an unknown sample at long times, with brief lobes. Mark the dips, and the
ratio of the first two is shown under the graph. *Source: interactive figure
`figures/ex-forme-mystere.html`.*
:::

:::{dropdown} Solution
a. The ratio of the positions of the first two zeros is 2 for walls, $7.02/3.83 = 1.83$ for a
cylinder and $7.73/4.49 = 1.72$ for a sphere.

b. The first zero gives the size. It is $a = 1/(q/2\pi)$ for walls, a diameter of $1.22/(q/2\pi)$
for a cylinder and of $1.43/(q/2\pi)$ for a sphere. The shape was not seen: a choice was made
between three assumed shapes, then a size was read, without any fitting.
:::

(sec-c-forme-en)=
## The signal, Fourier transform of the displacements

With brief pulses, a molecule that has moved by $\Delta x$ contributes $e^{iq\Delta x}$ to the
signal ([appendix B](#sec-b-gpa-en)). Let $\bar P(\Delta x, \Delta)$ be the probability that a molecule
taken at random has moved by $\Delta x$ during $\Delta$. It is called the average propagator. The
signal is

```{math}
:label: eq-r-propagateur-en
E(q, \Delta) = \int \bar P(\Delta x, \Delta)\;e^{\,iq\,\Delta x}\;d\Delta x
```

The signal as a function of $q$ is therefore the Fourier transform of the propagator. For free
water, $\bar P$ is a Gaussian with variance $2D_0\Delta$, whose Fourier transform is again a
Gaussian, $E = e^{-q^2D_0\Delta}$.

In a closed pore, at long times, the starting position $x_0$ and the final position $x$ are
independent draws from the uniform density $\rho(x)$ of the pore. The propagator is then replaced by
the product of the two densities:

$$
E(q) = \iint \rho(x_0)\,\rho(x)\;e^{\,iq(x - x_0)}\;dx_0\,dx
= \int\rho(x)\,e^{\,iqx}\,dx \times \int\rho(x_0)\,e^{-iqx_0}\,dx_0
= \big|\tilde\rho(q)\big|^2 .
$$

The signal now depends only on the shape of the pore, through the Fourier transform $\tilde\rho$ of
its density.

## The shape of three pores

For two walls, the density is $1/a$ between $-a/2$ and $a/2$, and

$$
\tilde\rho(q) = \frac1a\int_{-a/2}^{a/2}e^{iqx}\,dx = \frac{\sin(qa/2)}{qa/2},
$$

which gives {eq}`eq-r-forme-en`.

For a cylinder of radius $R$ seen across, we integrate over the disc, in polar coordinates. The
average of $e^{iqr\cos\theta}$ over the angle is $J_0(qr)$, and $\frac{d}{ds}[sJ_1(s)] = sJ_0(s)$, so

$$
\tilde\rho(q) = \frac{1}{\pi R^2}\int_0^R\!\!\int_0^{2\pi} e^{iqr\cos\theta}\,r\,d\theta\,dr = \frac{2}{R^2}\int_0^R J_0(qr)\,r\,dr = \frac{2}{(qR)^2}\int_0^{qR} s\,J_0(s)\,ds = \frac{2\,J_1(qR)}{qR}.
$$

For a sphere of radius $R$, the average of $e^{iqr\cos\theta}$ over directions is $\sin(qr)/(qr)$,
and $\int s\sin s\,ds = \sin s - s\cos s$, so

$$
\tilde\rho(q) = \frac{3}{R^3}\int_0^R \frac{\sin(qr)}{qr}\,r^2\,dr = \frac{3}{(qR)^3}\int_0^{qR} s\sin s\,ds = \frac{3\,\big(\sin qR - qR\cos qR\big)}{(qR)^3}.
$$

Squaring:

```{math}
:label: eq-r-forme-autres-en
E_{\text{cyl}}(q) = \left[\frac{2\,J_1(qR)}{qR}\right]^2, \qquad
E_{\text{sph}}(q) = \left[\frac{3\,\big(\sin qR - qR\cos qR\big)}{(qR)^3}\right]^2
```

The signal vanishes where $\tilde\rho$ vanishes. For two walls, this is when $\sin(qa/2) = 0$. For
the cylinder, these are the zeros of $J_1$. For the sphere, it is when $\tan qR = qR$. These zeros
do not fall at the same place, and the ratio of the first two is enough to recognise the shape,
whatever its size.

| Shape | Zeros | Ratio of the first two |
|---|---|---|
| Two walls | $qa/2 = \pi$, $2\pi$, $3\pi$ | 2 |
| Cylinder | $qR = 3.832$, $7.016$, $10.17$ | 1.83 |
| Sphere | $qR = 4.493$, $7.725$, $10.90$ | 1.72 |

## At intermediate times

Between two walls, there is no need to wait for long times, since the propagator is known at every
instant ([appendix A](#sec-a-exacte-en)). $\bar P$ is replaced by $P(x, \Delta \mid x_0)/a$, averaged
over the starting positions. With $u = x + a/2$, each term of $P$ gives the square of the same
integral:

$$
E(q, \Delta) = \frac{1}{a^2}\Big|\int_0^a e^{iqu}\,du\Big|^2 + \frac{2}{a^2}\sum_{n\ge1} e^{-n^2\pi^2D_0\Delta/a^2}\,\Big|\int_0^a\cos\frac{n\pi u}{a}\,e^{iqu}\,du\Big|^2 .
$$

The first term is $2(1 - \cos qa)/(qa)^2$. For the others, the cosine is written as a sum of two
exponentials and $e^{in\pi} = (-1)^n$ is used:

$$
\int_0^a\cos\frac{n\pi u}{a}\,e^{iqu}\,du = \frac{q\,\big[(-1)^ne^{iqa} - 1\big]}{i\,\big(q^2 - n^2\pi^2/a^2\big)},
\qquad
\Big|\dots\Big|^2 = \frac{2a^2\,(qa)^2\,\big[1 - (-1)^n\cos qa\big]}{\big[(qa)^2 - (n\pi)^2\big]^2}.
$$

This gives the formula of Tanner and Stejskal {cite:p}`tanner1968`:

```{math}
:label: eq-r-diffraction-finie-en
E(q, \Delta) = \frac{2\,[1 - \cos(qa)]}{(qa)^2}
+ 4\,(qa)^2 \sum_{n=1}^{\infty} e^{-n^2\pi^2 D_0\Delta/a^2}\;\frac{1 - (-1)^n\cos(qa)}{\big[(qa)^2 - (n\pi)^2\big]^2}
```

The first term is {eq}`eq-r-forme-en` written differently, since $2(1 - \cos qa) = 4\sin^2(qa/2)$. Each
term of the sum decays with the corresponding mode of $D(t)$. The sum vanishes when $\Delta$ reaches
the crossing time $a^2/2D_0$ of part 2. At that point, $E$ departs from the long-time shape by at
most 0.004. This is the red curve of @fig-r-diffraction-en.

(sec-c-guinier-en)=
## At small q: the Guinier approximation

When the first zero is out of reach, $\tilde\rho$ is expanded at small $q$. The origin is placed at
the centre of the pore, so $\langle x\rangle = 0$, and
$\tilde\rho(q) = \langle e^{iqx}\rangle \approx 1 - q^2\langle x^2\rangle/2$. Squaring:

```{math}
:label: eq-r-guinier-en
E(q) \approx 1 - q^2\,\langle x^2\rangle,\qquad
\langle x^2\rangle = \frac{a^2}{12}\ \text{(walls)},\quad \frac{R^2}{4}\ \text{(cylinder)},\quad \frac{R^2}{5}\ \text{(sphere)}
```

where $\langle x^2\rangle$ is the variance of the position in the pore, along the gradient. For the
disc, $\langle r^2\rangle = \frac{2}{R^2}\int_0^R r^3\,dr = R^2/2$, shared between two directions.
For the sphere, $\langle r^2\rangle = \frac{3}{R^3}\int_0^R r^4\,dr = 3R^2/5$, shared between three.

This is the Guinier approximation, used for small-angle X-ray scattering. A regression of $\ln E$
versus $q^2$ gives $\langle x^2\rangle$, hence a size, but not the shape. With $b = q^2\Delta$, it
also gives $\text{ADC} = -\ln E/b = \langle x^2\rangle/\Delta$, and for two walls we recover the
ceiling $a^2/12\Delta$ of appendix A.

(sec-c-kurtosis-en)=
## Kurtosis

The expansion {eq}`eq-r-cumulant-en` is continued by one term. With $b = q^2\Delta$ and
$D = \langle\Delta x^2\rangle/2\Delta$, the term in $q^4$ is
$\frac{q^4}{24}\,K\langle\Delta x^2\rangle^2 = \frac{1}{6}\,b^2D^2K$, which gives {eq}`eq-r-kurtosis-en`
with

$$
K = \frac{\langle\Delta x^4\rangle}{\langle\Delta x^2\rangle^2} - 3 .
$$

### Several Gaussian compartments

If each compartment gives $e^{-bD_i}$, each exponential is expanded to second order, then the
logarithm:

$$
\ln\sum_i f_ie^{-bD_i} = \ln\Big(1 - b\langle D\rangle + \frac{b^2}{2}\langle D^2\rangle - \dots\Big)
= -b\langle D\rangle + \frac{b^2}{2}\big(\langle D^2\rangle - \langle D\rangle^2\big) + \dots
$$

with $\langle D\rangle = \sum f_iD_i$ and $\langle D^2\rangle = \sum f_iD_i^2$. The term in $b^2$ is
the variance of $D$. Identifying with {eq}`eq-r-kurtosis-en` gives
$K = 3\,\text{Var}(D)/\langle D\rangle^2$, {eq}`eq-r-k-compartiments-en`. For example, 70% of water at
$D = 0.5$ µm²/ms and 30% at $D = 2.0$ µm²/ms give $\langle D\rangle = 0.95$ µm²/ms,
$\text{Var}(D) = 0.47$ and $K = 1.57$.

(sec-c-jensen-en)=
### Why the ADC drops as b increases

For these compartments, one measures $\text{ADC}(b) = -\ln E(b)/b$. The function $e^{-bD}$ is
convex in $D$, so the average of the exponentials exceeds the exponential of the average (Jensen's
inequality):

$$
E(b) = \sum_i f_i\,e^{-bD_i} \;\ge\; e^{-b\langle D\rangle} \qquad\Longrightarrow\qquad \text{ADC}(b) \le \langle D\rangle .
$$

Equality only holds if all the $D_i$ are equal. There is more. The second derivative of $\ln E$ is
the variance of the $D_i$ weighted by $f_ie^{-bD_i}$, which is positive. $\ln E$ is therefore a
convex curve starting from 0, and the slope of the chord joining it to the origin, $-\text{ADC}(b)$,
rises as $b$ increases. The ADC therefore drops as $b$ increases. In the previous example, it is
0.85 µm²/ms at $b = 500$ s/mm², 0.77 at 1000 and 0.67 at 2000. At high $b$, the fast water has
disappeared from the signal, and only the slow water remains. This is why an ADC only makes sense
with the $b$ used to measure it.

### A single closed pore

At long times between two walls, $E = [\sin x/x]^2$ with $x = qa/2$. We expand
$\sin x/x = 1 - x^2/6 + x^4/120$, then the logarithm:

$$
\ln E = 2\ln\Big(1 - \frac{x^2}{6} + \frac{x^4}{120}\Big) = 2\Big(-\frac{x^2}{6} + \frac{x^4}{120} - \frac{x^4}{72}\Big) = -\frac{x^2}{3} - \frac{x^4}{90} + \dots
$$

The first term is $-q^2a^2/12$, which corresponds to $\langle\Delta x^2\rangle = a^2/6$. The second
is $-q^4a^4/1440$ and must equal $\frac{q^4}{24}\langle\Delta x^2\rangle^2K = \frac{q^4a^4}{864}K$,
hence $K = -864/1440 = -0.6$.

This can also be seen directly. The displacement is the difference of two uniform positions, so its
distribution is triangular. Since $\langle x^4\rangle = a^4/80$, we have
$\langle\Delta x^4\rangle = 2\langle x^4\rangle + 6\langle x^2\rangle^2 = a^4/15$. The ratio
$\langle\Delta x^4\rangle/\langle\Delta x^2\rangle^2$ is therefore $36/15 = 2.4$, and $K = -0.6$. The
displacements in a closed pore never exceed its size, hence fewer large displacements than a
Gaussian and a negative kurtosis.

(sec-c-echange-en)=
## Exchange: the Kärger model

The Kärger model describes two well-mixed compartments that exchange their water
{cite:p}`karger1988`. Let $p$ be the intracellular fraction, $D_i$ and $D_e$ the diffusion
coefficients, and $\tau_i$, $\tau_e$ the mean residence times in each compartment. At equilibrium,
as much water leaves the cells as enters them, so $p/\tau_i = (1-p)/\tau_e$. With brief pulses, the
magnetisations $m_i$ and $m_e$ evolve during $\Delta$ according to

```{math}
:label: eq-r-karger-en
\frac{dm_i}{dt} = -q^2D_i\,m_i - \frac{m_i}{\tau_i} + \frac{m_e}{\tau_e},\qquad
\frac{dm_e}{dt} = -q^2D_e\,m_e - \frac{m_e}{\tau_e} + \frac{m_i}{\tau_i}
```

with $m_i(0) = p$, $m_e(0) = 1 - p$ and $E = m_i(\Delta) + m_e(\Delta)$. Each compartment loses
signal through diffusion, loses the water that leaves it and gains the water that enters it. This
linear system has two eigenvalues,

$$
\lambda_\pm = -\frac12\Big[q^2(D_i + D_e) + \frac{1}{\tau_i} + \frac{1}{\tau_e}\Big] \pm \frac12\sqrt{\Big[q^2(D_e - D_i) + \frac{1}{\tau_e} - \frac{1}{\tau_i}\Big]^2 + \frac{4}{\tau_i\tau_e}} ,
$$

and $E$ is a sum of two exponentials $e^{\lambda_\pm\Delta}$. Without exchange, the two eigenvalues
are $-q^2D_i$ and $-q^2D_e$, and we recover the two separate compartments. With infinitely fast
exchange, a single exponential $e^{-b\langle D\rangle}$ is obtained.

(sec-c-k-delta-en)=
## Kurtosis versus diffusion time

The Kärger model has a simple reading, molecule by molecule. Each molecule jumps at random from one
compartment to the other. Its diffusion coefficient $D(s)$ is $D_i$ or $D_e$ depending on where it
is at time $s$. Given this path, its displacement during $\Delta$ is a sum of small independent
Gaussian steps of variance $2D(s)\,ds$. It is therefore Gaussian, with variance
$2\int_0^\Delta D(s)\,ds = 2\Delta\,\bar D$, where $\bar D$ is the average coefficient seen by this
molecule during the measurement. Its contribution to the signal is $e^{-q^2\Delta\bar D} = e^{-b\bar D}$,
and

$$
E = \big\langle e^{-b\bar D}\big\rangle .
$$

This is the same formula as for compartments without exchange, except that each molecule brings its
own $\bar D$ instead of the $D$ of its compartment. The expansion made above for several Gaussian
compartments therefore gives

$$
D = \langle\bar D\rangle, \qquad K = 3\,\frac{\text{Var}(\bar D)}{\langle D\rangle^2}.
$$

The mean does not depend on exchange. At every instant, a fraction $p$ of the molecules is in the
cells, so $\langle\bar D\rangle = pD_i + (1 - p)D_e = \langle D\rangle$. In @fig-r-echange-en, the
displayed $D$ does stay equal to this mean whatever the exchange. The whole effect of exchange goes
through the variance of $\bar D$,

$$
\text{Var}(\bar D) = \frac{1}{\Delta^2}\int_0^\Delta\!\!\int_0^\Delta \text{Cov}\big[D(s_1), D(s_2)\big]\,ds_1\,ds_2 .
$$

We need to know how long a molecule remembers its compartment. Let $P(s)$ be the probability of
being in the cells at time $s$. It evolves according to $dP/ds = -P/\tau_i + (1 - P)/\tau_e$, so it
returns to $p$ exponentially, with the rate $1/\tau_i + 1/\tau_e$. The return time is the exchange
time

$$
\tau_{ex} = \frac{1}{1/\tau_i + 1/\tau_e} = \frac{\tau_i\,\tau_e}{\tau_i + \tau_e} = \tau_i\,(1 - p),
$$

and the covariance fades at the same rate,
$\text{Cov}[D(s_1), D(s_2)] = \text{Var}(D)\,e^{-|s_1 - s_2|/\tau_{ex}}$. A simple integral remains,
with $u = \Delta/\tau_{ex}$:

$$
\text{Var}(\bar D) = \frac{2\,\text{Var}(D)}{\Delta^2}\int_0^\Delta(\Delta - s)\,e^{-s/\tau_{ex}}\,ds = \text{Var}(D)\;\frac{2\,\big(u - 1 + e^{-u}\big)}{u^2}.
$$

Dividing by $\langle D\rangle^2$ and multiplying by 3 gives {eq}`eq-r-k-echange-en`. This formula is
exact in the Kärger model, and Fieremans and colleagues tested it by simulation in more realistic
tissues {cite:p}`fieremans2010`. In @fig-r-echange-en, it overlaps with the kurtosis computed from the
full solution of {eq}`eq-r-karger-en`.

The two limits can be read directly from the formula.

- If $\Delta \ll \tau_{ex}$, expanding $e^{-u}$ gives $K \approx K_0(1 - u/3)$. The kurtosis starts
  to fall linearly with $\Delta$.
- If $\Delta \gg \tau_{ex}$, one finds $K \approx 2K_0\,\tau_{ex}/\Delta$. The kurtosis falls as
  $1/\Delta$, and the product $K\Delta$ tends to $2K_0\tau_{ex}$. This is how $\tau_{ex}$ is read
  from measurements at several $\Delta$.

:::{iframe} /figures/echange.html#lang=en
:label: fig-r-echange-en
:class: fig-echange
:width: 100%
:title: Two compartments exchanging their water
:placeholder: ../img/placeholders/echange-en.png

Left, the signal versus $b$ without exchange (green), with the chosen exchange (red, exact solution
of {eq}`eq-r-karger-en`) and with infinitely fast exchange (grey). Right, the kurtosis versus
$\Delta$, from the exact solution (red) and given by the formula {eq}`eq-r-k-echange-en` (blue dots).
*Source: interactive figure `figures/echange.html`.*
:::

## From residence time to permeability

The flux of water through a membrane of surface $S$ and permeability $\kappa$ is $\kappa S$ times
the concentration. It empties a compartment of volume $V$ in a time $\tau_i = V/(\kappa S)$. For a
sphere of diameter $d_c$, $V/S = d_c/6$, so $\kappa = d_c/(6\tau_i)$. For example, cells 10 µm
across with a residence time of 100 ms have $\kappa = 0.017$ µm/ms, that is
$1.7\times10^{-5}$ m/s. A dedicated method, filter-exchange imaging (FEXI), directly measures how
fast equilibrium is restored between a slow and a fast population of water {cite:p}`lasic2011`.
