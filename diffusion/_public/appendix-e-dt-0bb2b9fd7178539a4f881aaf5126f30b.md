---
title: Appendix E — D(t) between two walls and elsewhere
short_title: E. D(t) between two walls
description: Derivations for part 2 of the chapter. Exact solution between two walls, long-time ceiling, short-time limit by the method of images and its generalisation to any shape, boundaries of the three regimes, surface-to-volume ratio from the slope, tortuosity of a packing of cells.
numbering:
  heading_2: true
  figure:
    enumerator: "E.%s"
  equation:
    enumerator: "E.%s"
---

This appendix derives the formulas for $D(t)$ used in [part 2 of the chapter](#sec-r-dt-en). We start
from the only case that can be solved exactly, two reflecting walls at $x = \pm a/2$, and follow the
displacement $\Delta x$ of a molecule along $x$. From it we derive the three regimes and where each
one ends. We then show that the two limits, and only they, remain true for any shape. This is what
makes them useful in a tissue, whose exact shape nobody knows.

(sec-a-exacte-en)=
## The exact solution

Let $P(x, t \mid x_0)$ be the probability of finding at $x$ at time $t$ a molecule that started
from $x_0$. It obeys the diffusion equation $\partial_t P = D_0\,\partial_x^2 P$. The walls reflect
the molecules, so the flux there is zero, $\partial_x P = 0$ at $x = \pm a/2$. At the start, all
the molecules are at $x_0$, so $P(x, 0 \mid x_0) = \delta(x - x_0)$.

We first look for solutions that keep their shape and decay, $f(x)\,e^{-t/T}$. Substituting them in
the equation gives $f'' = -f/(D_0T)$. Let $u = x + a/2$, which goes from 0 to $a$. The solutions
with zero derivative at $u = 0$ are the $\cos(ku)$, and the zero derivative at $u = a$ imposes
$\sin(ka) = 0$, so $k = n\pi/a$. Mode $n$ decays with the time $T_n = a^2/(n^2\pi^2D_0)$: the faster
it oscillates in space, the faster it fades. The weight of each mode remains to be fixed by the
starting condition. The $\cos(n\pi u/a)$ form a basis, in which
$\delta(u - u_0) = \frac1a + \frac2a\sum_{n\ge1}\cos\frac{n\pi u}{a}\cos\frac{n\pi u_0}{a}$. Each
term then decays at its own rate, hence

$$
P(x, t \mid x_0) = \frac{1}{a} + \frac{2}{a}\sum_{n \ge 1} \cos\frac{n\pi u}{a}\,\cos\frac{n\pi u_0}{a}\;e^{-n^2\pi^2 D_0 t/a^2}.
$$

The term $1/a$ is the uniform distribution towards which everything eventually tends.

We then compute the position correlation, $C(t) = \langle x(0)\,x(t)\rangle$, averaging over a
uniform starting position, of density $1/a$:

$$
C(t) = \frac1a\iint x_0\,x\;P(x, t \mid x_0)\;dx\,dx_0 .
$$

The term $1/a$ of $P$ gives $\langle x\rangle^2 = 0$. Mode $n$ gives
$\frac{2}{a^2}\big[\int_0^a (u - a/2)\cos(n\pi u/a)\,du\big]^2 e^{-n^2\pi^2D_0t/a^2}$. The term in
$a/2$ integrates to zero, and an integration by parts gives

$$
\int_0^a u\cos\frac{n\pi u}{a}\,du = \Big[\frac{a\,u}{n\pi}\sin\frac{n\pi u}{a}\Big]_0^a - \frac{a}{n\pi}\int_0^a \sin\frac{n\pi u}{a}\,du = \frac{a^2\,[(-1)^n - 1]}{n^2\pi^2}.
$$

This integral is zero for even $n$ and equals $-2a^2/(n^2\pi^2)$ for odd $n$. Only odd $k$ remain:

```{math}
:label: eq-r-correlation-en
C(t) = \sum_{k\ \text{odd}} \frac{8\,a^2}{k^4\pi^4}\;e^{-k^2\pi^2 D_0 t/a^2}
```

Since $\sum_{k \text{ odd}} 1/k^4 = \pi^4/96$, we recover $C(0) = a^2/12$, the variance of a
uniform position. The distribution stays uniform at all times, so
$\langle x(t)^2\rangle = \langle x(0)^2\rangle = C(0)$, and the mean squared displacement is
$\langle\Delta x^2\rangle = \langle x(t)^2\rangle + \langle x(0)^2\rangle - 2C(t) = 2[C(0) - C(t)]$,
that is

```{math}
:label: eq-r-msd-plans-en
\langle\Delta x^2\rangle(t) = \frac{a^2}{6} - \frac{16\,a^2}{\pi^4}\sum_{k\ \text{odd}} \frac{1}{k^4}\,e^{-k^2\pi^2 D_0 t/a^2}
```

Divided by $2D_0t$, this is the red curve of @fig-r-regimes-en. When the pore is known to be made of
two walls, it is also the full model that can be fitted to all the measurements of $D(t)$, to
derive $D_0$ and $a$ together. The first mode ($k = 1$) is the one that dies out most slowly, with
the time $a^2/(\pi^2 D_0)$.

## The long-time ceiling

At long times, the final position no longer depends on the starting position. They are two
independent draws, uniform between $-a/2$ and $a/2$, each with variance

$$
\langle x^2\rangle = \frac{1}{a}\int_{-a/2}^{a/2} x^2\,dx = \frac{a^2}{12}.
$$

The displacement $\Delta x$ is their difference, so its variance is the sum of the two, $a^2/6$. We
recover {eq}`eq-r-msd-plans-en` once the sum has died out. Dividing by $2t$ gives
$D(t) \approx a^2/12t$, {eq}`eq-r-plafond-en`.

The same reasoning holds for any closed pore. The ceiling is then $2\langle x^2\rangle$, where
$\langle x^2\rangle$ is the variance of the position in the pore along the gradient, and
$D(t) \approx \langle x^2\rangle/t$. For a cylinder of radius $R$ seen across,
$\langle x^2\rangle = R^2/4$. For a sphere, $\langle x^2\rangle = R^2/5$
([appendix F](#sec-c-guinier-en)). In every case, $D_0$ has disappeared, and only the size matters.

The exact solution is built in the same way for a sphere of radius $R$, with the modes of the
sphere instead of the cosines. Along one direction, only the modes that vary as $\cos\theta$ count.
Their zero-flux condition at the wall brings in the zeros $\alpha_n$ of the derivative of the
spherical Bessel function $j_1$ ($2.082$, $5.940$, $9.206$…), solutions of
$(\alpha^2 - 2)\sin\alpha + 2\alpha\cos\alpha = 0$. We obtain

```{math}
:label: eq-a-sphere-en
C(t) = R^2\sum_{n\ge1}\frac{2}{\alpha_n^2(\alpha_n^2 - 2)}\;e^{-\alpha_n^2D_0t/R^2},\qquad
D(t) = \frac{C(0) - C(t)}{t}
```

The sum of the coefficients is $1/5$, and we recover $C(0) = R^2/5$. This is the curve of
situation ⑤ of @fig-r-ajust-dt-en.

(sec-a-images-en)=
## Short times: the method of images

At short times, each molecule sees at most one wall, and this wall looks flat to it. We therefore
consider a single wall, at $x = 0$, and a molecule that started from $y > 0$. A walk that reflects
off the wall amounts to a free walk whose negative part is folded back. The position at time $t$ is
therefore $x = |y + \xi|$, where $\xi$ is the free displacement, Gaussian with variance
$\sigma^2 = 2D_0t$. If $y + \xi \ge 0$, nothing changes. Otherwise, $x - y = -(2y + \xi)$. Compared
with free water, the mean squared displacement therefore loses

$$
\delta(y) = \big\langle \xi^2 - (2y + \xi)^2 ;\ \xi < -y \big\rangle
= -4y^2\,\Phi\!\Big(-\frac{y}{\sigma}\Big) - 4y\,\big\langle \xi ;\ \xi < -y\big\rangle
= 4\,y\,\sigma\,\varphi\!\Big(\frac{y}{\sigma}\Big) - 4\,y^2\,\Phi\!\Big(-\frac{y}{\sigma}\Big),
$$

where $\varphi$ and $\Phi$ are the density and the cumulative distribution function of the standard
normal distribution, and where we used $\langle \xi ;\ \xi < -y\rangle = -\sigma\,\varphi(y/\sigma)$.
The loss is large for molecules close to the wall and becomes negligible beyond a few $\sigma$, that
is a few $\ell_D$.

We then integrate over all starting positions, setting $y = \sigma u$. Two integrals are needed.
The first comes from $\varphi'(u) = -u\,\varphi(u)$, hence
$\int_0^\infty u\,\varphi(u)\,du = \varphi(0) = 1/\sqrt{2\pi}$. For the second, we integrate by
parts, with $\frac{d}{du}\Phi(-u) = -\varphi(u)$, then use $\int_0^\infty u^3\varphi(u)\,du = 2\varphi(0)$:

$$
\int_0^\infty u^2\,\Phi(-u)\,du = \Big[\frac{u^3}{3}\Phi(-u)\Big]_0^\infty + \frac13\int_0^\infty u^3\varphi(u)\,du = \frac{2}{3\sqrt{2\pi}} .
$$

We obtain

$$
\int_0^\infty \delta(y)\,dy = \frac{4\sigma^3}{\sqrt{2\pi}} - \frac{8\sigma^3}{3\sqrt{2\pi}} = \frac{4\sigma^3}{3\sqrt{2\pi}} = \frac{8}{3\sqrt{\pi}}\,(D_0t)^{3/2}.
$$

Between two walls a distance $a$ apart, each wall removes this amount, which is spread over the $a$
starting positions. Dividing by $2t$ gives

$$
\frac{D(t)}{D_0} = 1 - \frac{8}{3\sqrt\pi\,a}\sqrt{D_0t}.
$$

(sec-a-forme-en)=
## From two walls to any shape

The previous calculation depends on only one thing, the amount lost per unit area of wall. It can
therefore be carried over to a pore of any shape, with volume $V$ and surface $S$, in dimension $d$
(2 across an axon, 3 for a cell).

At short times, the layer of molecules that has touched a wall has a thickness of the order of
$\ell_D$. If $\ell_D$ is small compared with the radius of curvature of the membranes, each piece of
membrane looks flat. Near a piece of surface $dS$, the wall only hinders motion perpendicular to
the membrane, and motion parallel to it remains free. This piece therefore removes
$\frac{8}{3\sqrt\pi}(D_0t)^{3/2}\,dS$ from the total squared displacement. We sum over the whole
surface and divide by the number of molecules, proportional to $V$:

$$
\langle r^2\rangle = 2\,d\,D_0\,t - \frac{S}{V}\,\frac{8}{3\sqrt\pi}\,(D_0t)^{3/2} .
$$

With $D(t) = \langle r^2\rangle/(2\,d\,t)$, we obtain

$$
\frac{D(t)}{D_0} = 1 - \frac{4}{3\sqrt\pi\,d}\;\frac{S}{V}\;\sqrt{D_0t},
$$

which is {eq}`eq-r-court-en` {cite:p}`mitra1992`. If the membranes are oriented in all directions,
each direction loses the same share, and the formula also holds for the $D$ measured along a single
gradient. For two walls, $d = 1$ and $S/V = 2/a$, and we recover the previous result.

The ratio $S/V$ is simple to compute for the usual shapes:

- a sphere of diameter $d_c$ has $S/V = \pi d_c^2 / (\pi d_c^3/6) = 6/d_c$, with $d = 3$;
- a cylinder of diameter $d_c$, seen across, has $S/V = \pi d_c / (\pi d_c^2/4) = 4/d_c$, with
  $d = 2$.

The derivation also shows the limit of the formula. It assumes membranes that are flat on the scale
of $\ell_D$. For curved membranes, a correction in $t$ is added, all the earlier as the curvature is
strong {cite:p}`mitra1993`. Between two flat walls, there is no curvature, and the formula holds for
a long time.

(sec-a-regimes-en)=
## Where each regime starts and ends

Time is measured in units of the crossing time $\tau = a^2/2D_0$ of part 2. Comparing the two limits
with the exact solution {eq}`eq-r-msd-plans-en` shows where each departs by more than 1%. These values
depend only on $t/\tau$, so they hold for all sizes.

- At long times, the relative gap between $a^2/12t$ and the exact value is roughly
  $(96/\pi^4)\,e^{-\pi^2D_0t/a^2}$, the weight of the first mode. It falls below 1% from
  $t \approx 0.93\,\tau$, that is 23 ms for $a = 10$ µm.
- At short times, Mitra's formula stays within 1% up to $t \approx 0.23\,\tau$, that is 5.7 ms for
  $a = 10$ µm. At that point, $D$ has already lost half its value.

$D$ therefore drops well before the crossing time. A molecule starting at random is at a distance
from the nearest wall spread uniformly between 0 and $a/2$, so only $a/4$ away on average. Between
$0.23\,\tau$ and $0.93\,\tau$, roughly from $\tau/5$ to $\tau$, neither formula is enough. This is
the intermediate regime of part 2, where only the exact solution describes $D(t)$.

This exact solution only exists because the shape is known. In a tissue, neither the shape of the
cells nor the distribution of their sizes is known. The two limits assume less. The short limit
gives $S/V$ for any shape, provided $\ell_D$ stays small compared with the radius of curvature of
the membranes. The long limit gives $\langle x^2\rangle$, the variance of the position, for any
closed pore, and the shape is only needed to turn it into a diameter. Situation ⑤ of
@fig-r-ajust-dt-en shows what happens when the wrong shape is assumed.

## The surface-to-volume ratio from the slope

In practice, the measurements are plotted versus $\sqrt t$ and a straight line
$D = A + B\sqrt t$ is fitted. According to {eq}`eq-r-court-en`, the intercept is $A = D_0$ and the
slope is $B = -\frac{4}{3\sqrt\pi\,d}\frac{S}{V}D_0^{3/2}$. Hence

```{math}
:label: eq-r-sv-pente-en
\frac{S}{V} = -\frac{3\sqrt{\pi}\,d}{4}\;\frac{B}{A^{3/2}}
```

The width of the short-time window is a compromise. Too narrow, the line rests on a few noisy
points. Too wide, it extends beyond $0.23\,\tau$, where {eq}`eq-r-court-en` no longer holds. The slope
is then too small, and $S/V$ is underestimated. This is situation ② of @fig-r-ajust-dt-en.

(sec-a-tortuosite-en)=
## The tortuosity of a packing of cells

In a connected medium, $D(t)$ tends to a plateau $D_\infty = D_0/\lambda^2$, {eq}`eq-r-tortuosite-en`.
To compute $\lambda$, consider water between impermeable cells, which occupy the fraction $f$ of the
volume. Extracellular water occupies the fraction $\alpha = 1 - f$.

At long times, one can reason as for an electric current. We impose a mean concentration gradient
$G$ along $z$ and look for the steady-state water flux. Between the cells, the concentration obeys
$\nabla^2 c = 0$, with zero flux through the membranes.

Around a single spherical cell of radius $R$, the solution is

$$
c = -G\Big(r + \frac{R^3}{2r^2}\Big)\cos\theta .
$$

The functions $r\cos\theta$ and $\cos\theta/r^2$ both satisfy $\nabla^2 c = 0$, and
$\partial_r c = -G(1 - R^3/r^3)\cos\theta$ does vanish at $r = R$. The cell adds to the uniform
gradient a term in $1/r^2$, a dipole, which deflects the flux around it.

Maxwell found how to add up these dipoles. Place $N$ cells, with volume fraction $f$, in a large
sphere of radius $\mathcal R$. Seen from afar, the whole adds a total dipole
$-G\,f\mathcal R^3\cos\theta/(2r^2)$. We compare it with a large homogeneous sphere with transport
coefficient $\mathcal D$ immersed in free water with coefficient $D_0$. Matching the concentration
and the flux at its surface gives a dipole
$-G\,\mathcal R^3\,\frac{D_0 - \mathcal D}{2D_0 + \mathcal D}\cos\theta/r^2$. Equating the two
dipoles gives

$$
\frac{D_0 - \mathcal D}{2D_0 + \mathcal D} = \frac f2 \qquad\Longrightarrow\qquad \frac{\mathcal D}{D_0} = \frac{2(1 - f)}{2 + f}.
$$

$\mathcal D$ gives the flux through a total surface. But only the fraction $\alpha$ of the volume
contains mobile water, so the diffusion equation of the molecules reads
$\alpha\,\partial_t c = \mathcal D\,\nabla^2 c$, and their diffusion coefficient is
$D_\infty = \mathcal D/\alpha$. With $\alpha = 1 - f$, we obtain

```{math}
:label: eq-a-maxwell-en
\frac{D_\infty}{D_0} = \frac{2}{3 - \alpha},\qquad \lambda^2 = \frac{3 - \alpha}{2}\quad\text{(spheres)} ;
\qquad
\frac{D_\infty}{D_0} = \frac{1}{2 - \alpha},\qquad \lambda^2 = 2 - \alpha\quad\text{(cylinders, across)}
```

The case of cylinders is treated in the same way, with a dipole $-G R^2\cos\theta/r$ around each
cylinder.

This result has a surprising consequence. Even when the cells fill almost the whole volume,
$\alpha \to 0$, the tortuosity does not exceed $\sqrt{3/2} = 1.22$ for spheres, nor
$\sqrt 2 = 1.41$ for cylinders. With $\alpha = 0.2$, a typical value for the brain, we find 1.18 and
1.34. Yet $\lambda \approx 1.6$ is measured in the brain {cite:p}`sykova2008`. Convex obstacles are
therefore not enough to explain the detours of extracellular water. Syková and Nicholson attribute
the gap to dead-end pockets of the extracellular space, where water goes in and comes back out
without moving forward {cite:p}`sykova2008`.

## Approach to the plateau in a connected medium

In a disordered medium, $D(t)$ does not reach its plateau $D_\infty$ exponentially, as between two
walls, but according to a power law, $D(t) \approx D_\infty + A\,t^{-\vartheta}$. Novikov and
colleagues showed that the exponent $\vartheta$ depends only on the type of disorder of the
structure on large scales, and not on its details {cite:p}`novikov2014`.
