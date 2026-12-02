---
title: Appendix B — The Bloch-Torrey Equation and the b-Value
short_title: B. Bloch-Torrey
description: Derivations for chapter 2. The Bloch equation with a diffusion term, its solution in an arbitrary gradient, the rule b = integral of q(t)², and its applications to the Stejskal-Tanner sequence, the Hahn echo, the imaging gradients and the tensor.
numbering:
  heading_2: true
  figure:
    enumerator: "B.%s"
  equation:
    enumerator: "B.%s"
---

(sec-e-intro-en)=
[Chapter 2](#sec-sg-b-en) obtained the rule $b = \int q(t)^2\,dt$ by following the molecules one by
one, and adding up the cost of each of their steps. This appendix finds the same rule another way,
by following the magnetization itself, with an equation that handles both the labelling by the
gradient and diffusion at the same time. This point of view reveals a helix of magnetization that
fades away, and it also applies to the Hahn echo, to the imaging gradients and to the tensor. All
that is needed is the Bloch equations in the rotating frame and the complex notation of the
transverse magnetization.

(sec-e-equation-en)=
## The equation

We write $M(x, t) = M_x + i\,M_y$ for the transverse magnetization in the rotating frame. Three
phenomena make it evolve. First, there is precession in the gradient. At $x$, the extra field is
$G(t)\,x$, the magnetization turns at the angular frequency $\gamma G x$, and with the sign
convention of the book, $\partial M/\partial t = i\,\gamma\,G\,x\,M$. Next comes transverse
relaxation, $\partial M/\partial t = -M/T_2$. The third phenomenon is less obvious. The
magnetization is carried by the molecules, and if the molecules diffuse, the magnetization diffuses
with them. It therefore also obeys the diffusion equation of [appendix A](#sec-d-equation-en).
Torrey added this term to the Bloch equations in 1956 {cite:p}`torrey1956`,

```{math}
:label: eq-e-bloch-torrey-en
\frac{\partial M}{\partial t} = i\,\gamma\,G(t)\,x\,M \;-\; \frac{M}{T_2} \;+\; D\,\frac{\partial^2 M}{\partial x^2}
```

In three dimensions, $G\,x$ becomes $\mathbf{G}\cdot\mathbf{r}$, and the second derivative becomes
the Laplacian $\nabla^2 M$.

(sec-e-helice-en)=
## A helix that fades

If $D = 0$, each point evolves without seeing its neighbours, and the solution is immediate,

$$
M(x, t) = M_0\; e^{-t/T_2}\; e^{\,i\,q(t)\,x}, \qquad q(t) = \gamma\int_0^t G(t')\,dt' .
$$

The phase is a ramp of slope $q(t)$, as in [chapter 1](#sec-sq-modele-en). Seen along $x$, the
magnetization draws a helix, whose pitch is $2\pi/q$.

Diffusion mixes the magnetization of neighbouring points. On a helix, neighbouring points have
different phases, and mixing reduces the amplitude. The tighter the helix, the faster the effect.
To show it, we look for a solution of equation {eq}`eq-e-bloch-torrey-en` that keeps the shape of a
helix, with an amplitude $A(t)$ to be determined,

$$
M(x, t) = M_0\,A(t)\; e^{-t/T_2}\; e^{\,i\,q(t)\,x} .
$$

We compute each term, using $dq/dt = \gamma G$,

$$
\frac{\partial M}{\partial t} = \Big(\frac{1}{A}\frac{dA}{dt} - \frac{1}{T_2} + i\,\gamma\,G\,x\Big)M, \qquad
\frac{\partial^2 M}{\partial x^2} = -\,q(t)^2\,M .
$$

We substitute into the Bloch-Torrey equation. The precession and relaxation terms cancel on both
sides, and an equation for the amplitude alone remains,

```{math}
:label: eq-e-amplitude-en
\frac{dA}{dt} = -\,D\,q(t)^2\,A
\quad\Longrightarrow\quad
A(t) = \exp\!\Big(-D\int_0^t q(t')^2\,dt'\Big)
```

The assumption was therefore right. The helical shape is preserved, and only its amplitude
decreases. The rate of decrease is $D\,q(t)^2$ at each instant. A helix of pitch $2\pi/q$ fades in a
time $1/Dq^2$, the time a molecule needs to diffuse over a fraction of this pitch.

:::{iframe} /figures/helice-bloch-torrey.html#lang=en
:label: fig-e-helice-en
:class: fig-helice-bloch-torrey
:width: 100%
:title: The magnetization helix and how it fades
:placeholder: ../img/placeholders/helice-bloch-torrey-en.png

The sequence of @fig-sq-phases-en seen through the Bloch-Torrey equation. On the left, the
transverse magnetization at 61 points of an 80 µm voxel. The gradient winds it into a helix, the
180° flips it, and the second lobe unwinds it. On the right, the amplitude $A(t)$ of the helix and
the signal of the voxel. At the echo, both meet at $e^{-bD}$.
*Source: interactive figure `figures/helice-bloch-torrey.html`.*
:::

This picture is probably the best way to understand the rule $b = \int q^2\,dt$. Start the
animation of @fig-e-helice-en. During the first lobe, the helix tightens and the signal of the voxel
collapses, simply because the arrows point in every direction. This is not diffusion yet. Diffusion
is the purple curve, the amplitude of the helix. It drops slowly as long as the helix exists, and
all the faster as the helix is tight. Set $D = 0$, and it stays at 1. At the echo, the signal then
climbs back entirely. With $D > 0$, it only climbs back to $A(\text{TE}) = e^{-bD}$.

(sec-e-echo-en)=
## The 180° pulse and the echo

A 180° pulse around $x$ turns $M$ into its complex conjugate $M^*$. The phase $q\,x$ becomes
$-q\,x$, and the slope of the helix changes sign. Everything happens as if the gradient applied
before the 180° had had the opposite sign. We therefore define an effective gradient
$G_{\text{eff}}(t)$, equal to $-G(t)$ before the 180° and to $G(t)$ after it, and we set
$q(t) = \gamma\int_0^t G_{\text{eff}}(t')\,dt'$. The amplitude $A$ only depends on $q^2$, and this
change of sign does not affect it.

At the echo, the sequence is built so that $q(\text{TE}) = 0$. The helix is fully unwound, all the
points of the voxel have the same phase, and the signal is proportional to $A(\text{TE})$,

```{math}
:label: eq-e-b-en
\boxed{\;\frac{S}{S_0} = e^{-b\,D}, \qquad b = \int_0^{\text{TE}} q(t)^2\,dt\;}
```

No assumption has been made on the shape of $G(t)$. The rule holds for rectangular, trapezoidal or
sinusoidal lobes, and for the imaging gradients themselves.

(sec-e-applications-en)=
## Three applications

### The Stejskal-Tanner sequence

The calculation is done in [chapter 2](#sec-sg-b-en). $q(t)$ is a trapezoid, and
$b = \gamma^2 G^2\delta^2\,(\Delta - \delta/3)$. With real lobes, which rise and fall in a time
$\varepsilon$, the same calculation gives a correction term,

$$
b = \gamma^2 G^2\Big[\delta^2\Big(\Delta - \frac{\delta}{3}\Big) + \frac{\varepsilon^3}{30} - \frac{\delta\,\varepsilon^2}{6}\Big],
$$

where $\delta$ is the duration of the plateau plus one ramp. For $\varepsilon = 1$ ms and
$\delta = 20$ ms, the correction is less than 0.1%.

### A constant gradient and the Hahn echo

A constant gradient $G$ stays on during a whole spin echo. Before the 180°, $q$ grows in a straight
line up to $\gamma G\,\text{TE}/2$. After it, $q$ decreases down to zero. The function $q(t)$ is a
triangle, and

```{math}
:label: eq-e-hahn-en
b = 2\int_0^{\text{TE}/2} (\gamma G t)^2\,dt = \frac{\gamma^2 G^2\,\text{TE}^3}{12},
\qquad \frac{S}{S_0} = \exp\!\Big(-\frac{\gamma^2 G^2 D\,\text{TE}^3}{12}\Big)
```

This is Hahn's result {cite:p}`hahn1950`, refined by Carr and Purcell {cite:p}`carr1954`. They used
it to measure the diffusion coefficient of water, long before imaging. It also has a very concrete
consequence. Even without a diffusion gradient, an inhomogeneous field attenuates the spin echo. The
180° compensates the dephasing due to the field, but not that of the molecules that have moved in
the meantime, and the decay in $\text{TE}^3$ adds to $e^{-\text{TE}/T_2}$.

Carr and Purcell found the remedy. With a train of $n$ echoes spaced by $\text{TE}/n$, each interval
contributes $(\text{TE}/n)^3/12$, and the sum is only $\text{TE}^3/12n^2$. Bringing the 180° pulses
closer together divides the effect of diffusion by $n^2$. This is one of the reasons why a
measurement of $T_2$ with an echo train is more accurate than a measurement with separate spin
echoes.

### The imaging gradients

The slice-selection and readout gradients also weight the image in diffusion, very slightly. A
readout gradient of 10 mT/m applied for 5 ms gives, according to equation {eq}`eq-e-hahn-en` with
TE = 5 ms,

$$
b = \frac{(2.675\times10^{8}\times0.010)^2\times(0.005)^3}{12} = 7.5\times10^{4}\ \text{s/m}^2 = 0.07\ \text{s/mm}^2 .
$$

This is negligible in clinical imaging. It is no longer so in MR microscopy, where the gradients are
a hundred times stronger, and where diffusion limits the resolution that can be reached.

(sec-e-tenseur-en)=
## With a tensor

If diffusion is anisotropic, the diffusion term becomes $\nabla\cdot(\mathbf{D}\,\nabla M)$, and $q$
becomes a vector $\mathbf{q}(t)$. The same calculation gives

```{math}
:label: eq-e-matrice-en
\ln\frac{S}{S_0} = -\int_0^{\text{TE}} \mathbf{q}(t)^{T}\,\mathbf{D}\,\mathbf{q}(t)\,dt
```

When the gradient keeps a fixed direction $\hat{\mathbf{g}}$, $\mathbf{q}(t) =
q(t)\,\hat{\mathbf{g}}$, and we recover $-b\,\hat{\mathbf{g}}^T\mathbf{D}\,\hat{\mathbf{g}}$,
equation {eq}`eq-tn-signal-en` of chapter 3.
