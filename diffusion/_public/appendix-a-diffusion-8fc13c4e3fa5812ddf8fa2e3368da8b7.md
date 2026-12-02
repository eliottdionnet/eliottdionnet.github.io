---
title: Appendix A — The Diffusion Equation
short_title: A. The diffusion equation
description: Complements to chapter 2. From the random walk to the diffusion equation, Einstein's law without a model, the Gaussian solution for the displacements, and the origin of the value of D.
numbering:
  heading_2: true
  figure:
    enumerator: "A.%s"
  equation:
    enumerator: "A.%s"
---

(sec-d-intro-en)=
[Chapter 2](#sec-sg-modele-en) obtained Einstein's law by counting the steps of a random walk, and
only showed, with the Galton board, why the displacements are distributed in a bell. This appendix
goes further. It goes from the random walk to an equation that no longer talks about steps, the
diffusion equation. From it, it derives Einstein's law again, without any model, shows that the bell
is exactly a Gaussian, and explains where the value of $D$ comes from. All that is needed is Taylor
expansions, partial derivatives and integration by parts.

(sec-d-equation-en)=
## The diffusion equation

We take up the model of chapter 2. Every $\tau$ seconds, the molecule takes a step of length
$\ell$, to the right or to the left with the same probability, and $D = \ell^2/2\tau$. We write
$P(x, t)$ for the probability of finding it at $x$ at time $t$. To be at $x$ at time $t + \tau$, it
had to be at $x - \ell$ or at $x + \ell$ one step earlier, so

$$
P(x, t + \tau) = \tfrac{1}{2}\,P(x - \ell, t) + \tfrac{1}{2}\,P(x + \ell, t) .
$$

The steps are tiny compared with the distances of interest. We therefore expand each term to the
first non-zero order,

$$
P(x, t+\tau) \approx P + \tau\,\frac{\partial P}{\partial t}, \qquad
P(x \pm \ell, t) \approx P \pm \ell\,\frac{\partial P}{\partial x} + \frac{\ell^2}{2}\,\frac{\partial^2 P}{\partial x^2} .
$$

On the right-hand side, the terms in $\pm\ell$ cancel out. What remains is
$\tau\,\partial P/\partial t = (\ell^2/2)\,\partial^2 P/\partial x^2$. We divide by $\tau$ and
recognise $D = \ell^2/2\tau$,

```{math}
:label: eq-d-diffusion-en
\frac{\partial P}{\partial t} = D\,\frac{\partial^2 P}{\partial x^2}
```

This is the diffusion equation, or Fick's second law. The probability increases where its
curvature is positive, in the hollows, and decreases on the bumps. Diffusion smooths out the
inequalities, like the drop of ink that spreads in the glass of water.

(sec-d-sans-modele-en)=
## Einstein's law without a model

Equation {eq}`eq-d-diffusion-en` gives Einstein's law again without talking about steps any more.
The mean squared displacement is $\langle x^2\rangle = \int x^2 P\,dx$. We differentiate it with
respect to time, and replace $\partial P/\partial t$ with the diffusion equation,

$$
\frac{d\langle x^2\rangle}{dt} = D\int_{-\infty}^{\infty} x^2\,\frac{\partial^2 P}{\partial x^2}\,dx .
$$

We integrate twice by parts. The boundary terms are zero, since $P$ and its derivative vanish at
infinity,

$$
\int x^2\,\frac{\partial^2 P}{\partial x^2}\,dx = -\int 2x\,\frac{\partial P}{\partial x}\,dx = \int 2\,P\,dx = 2 .
$$

The last equality comes from the total probability being 1. So $d\langle x^2\rangle/dt = 2D$, and
if the molecule starts from $x = 0$, we recover $\langle x^2\rangle = 2Dt$. This result no longer
depends on $\ell$ or on $\tau$. It holds for any motion that obeys the diffusion equation.

(sec-d-gauss-en)=
## The Gaussian solution

We check that the function

$$
P(x, t) = \frac{1}{\sqrt{4\pi D t}}\,\exp\!\Big(-\frac{x^2}{4Dt}\Big)
$$

is a solution of equation {eq}`eq-d-diffusion-en`. Its derivatives are

$$
\begin{aligned}
\frac{\partial P}{\partial x} &= -\frac{x}{2Dt}\,P \\
\frac{\partial^2 P}{\partial x^2} &= \Big(\frac{x^2}{4D^2t^2} - \frac{1}{2Dt}\Big)P \\
\frac{\partial P}{\partial t} &= \Big(\frac{x^2}{4Dt^2} - \frac{1}{2t}\Big)P .
\end{aligned}
$$

The third is indeed $D$ times the second. The prefactor ensures that the area under the curve is 1
at every instant. When $t$ tends to zero, the Gaussian becomes an infinitely narrow peak at $x = 0$,
and the molecule is indeed at its starting point.

This is equation {eq}`eq-sg-gauss-en` of chapter 2. Its variance is $2Dt$, in agreement with the
previous section. It is also what the Galton board said. The position is the sum of a very large
number of independent steps, and such a sum always follows a Gaussian law. This is the central
limit theorem.

(sec-d-stokes-en)=
## Where the value of D comes from

Einstein also related $D$ to the properties of the liquid {cite:p}`einstein1905`. For a sphere of
radius $r$ in a liquid of viscosity $\eta$ at temperature $T$,

```{math}
:label: eq-d-stokes-en
D = \frac{k_B\,T}{6\pi\,\eta\,r}
```

The numerator is the energy of thermal agitation, and the denominator the viscous friction that
slows the sphere down. For water at 37 °C, with $\eta = 0.69$ mPa·s and an effective radius of
0.11 nm, we find

$$
D = \frac{1.38\times10^{-23}\times310}{6\pi\times6.9\times10^{-4}\times1.1\times10^{-10}} = 3.0\times10^{-9}\ \text{m}^2/\text{s},
$$

or $3.0\times10^{-3}$ mm²/s, the value of the CSF. The formula also explains why $D$ increases with
temperature, by about 2.4% per degree for water, since the viscosity drops as the water warms up. A
water phantom measured at 25 °C instead of 20 °C thus gives an ADC $1.024^5 = 1.13$ times larger.
This is why quality-control phantoms come with a thermometer, or are kept at 0 °C in an ice bath.
