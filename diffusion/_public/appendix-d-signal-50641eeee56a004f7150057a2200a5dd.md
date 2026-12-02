---
title: Appendix D — From motion to signal
short_title: D. From motion to signal
description: Derivations linking the motion of water to the signal. Einstein's law, b-value, cumulant expansion, Gaussian phase approximation for two walls and a cylinder, long-gradient regime, axon resolution limit, noise on the ADC and choice of b, Rician noise, oscillating gradients.
numbering:
  heading_2: true
  figure:
    enumerator: "D.%s"
  equation:
    enumerator: "D.%s"
---

The chapter describes the motion of molecules through $D(t)$. This appendix shows how this motion
becomes a signal, what the sequence really measures when its gradients last for some time, and how
image noise distorts the measurement.

(sec-b-einstein-en)=
## Einstein's law

A water molecule takes a step of length $\ell$ every $\tau$, in a random direction. Along $x$, each
step is $+\ell$ or $-\ell$ with the same probability, and the steps are independent. After
$N = t/\tau$ steps, the displacement is a sum of $N$ terms with zero mean and variance $\ell^2$. The
variances of independent terms add up, so

$$
\langle\Delta x^2\rangle = N\,\ell^2 = \frac{\ell^2}{\tau}\,t = 2\,D_0\,t, \qquad D_0 = \frac{\ell^2}{2\tau}.
$$

The mean squared displacement grows in proportion to time, and not as the square of time, as it
would for motion in a straight line. According to the central limit theorem, the distribution of
displacements is a Gaussian with variance $2D_0t$. In three dimensions, each direction behaves in
the same way, and $\langle r^2\rangle = 6D_0t$. This is the free water of [part 2](#sec-r-dt-en).

(sec-b-valeur-b-en)=
## The b-value

A gradient $g(t)$ shifts the frequency of a molecule located at $x$ by $\gamma g(t)\,x$. At the end
of the sequence, its phase is

$$
\varphi = \gamma\int_0^T g(t)\,x(t)\,dt ,
$$

where $g$ is counted negatively before the 180° pulse, since this pulse inverts the accumulated
phases. The echo condition $\int_0^T g\,dt = 0$ guarantees that a molecule at rest recovers its
phase. Let $F(t) = \int_0^t g$, which is zero at the start and at the end of the sequence. An
integration by parts gives

$$
\varphi = \gamma\big[F\,x\big]_0^T - \gamma\int_0^T F(t)\,dx(t) = -\gamma\int_0^T F(t)\,dx(t).
$$

Only the way the molecule moves therefore counts, not where it is. For free water, the small
displacements $dx$ are Gaussian, independent and of variance $2D_0\,dt$. The phase is a sum of
independent Gaussian terms, so it is Gaussian, with variance

$$
\langle\varphi^2\rangle = 2D_0\,\gamma^2\int_0^T F(t)^2\,dt .
$$

For a Gaussian phase with zero mean, the average of $e^{i\varphi}$ is
$e^{-\langle\varphi^2\rangle/2}$. The signal is therefore $S = S_0\,e^{-bD_0}$ with

$$
b = \gamma^2\int_0^T F(t)^2\,dt .
$$

In the Stejskal-Tanner sequence, $F$ rises linearly to $G\delta$ during the first lobe, stays
constant until the second, then comes back down to zero. The three pieces give

$$
b = \gamma^2G^2\left[\int_0^\delta t^2\,dt + \delta^2(\Delta - \delta) + \int_0^\delta t^2\,dt\right] = \gamma^2G^2\left[\frac{\delta^3}{3} + \delta^2(\Delta - \delta) + \frac{\delta^3}{3}\right] = \gamma^2G^2\delta^2\Big(\Delta - \frac{\delta}{3}\Big),
$$

which is {eq}`eq-r-signal-en`.

(sec-b-gpa-en)=
## Brief pulses and long lobes

### With brief pulses

If the lobes are very short, each one takes a snapshot of the position of the molecules. The phase
is then $q\,\Delta x$, with $q = \gamma G\delta$, and the normalised signal $E = S/S_0$, the fraction of signal left, equals
$E = \langle e^{iq\Delta x}\rangle$. We expand
the exponential. The odd moments are zero, since a displacement to the right is as likely as a
displacement to the left:

$$
E = 1 - \frac{q^2}{2}\langle\Delta x^2\rangle + \frac{q^4}{24}\langle\Delta x^4\rangle - \dots
$$

We then take the logarithm, with $\ln(1 + \varepsilon) = \varepsilon - \varepsilon^2/2 + \dots$
Squared, $\varepsilon^2$ brings a term $\frac{q^4}{4}\langle\Delta x^2\rangle^2$, hence

```{math}
:label: eq-r-cumulant-en
\ln E = -\frac{q^2}{2}\,\langle\Delta x^2\rangle + \frac{q^4}{24}\Big(\langle\Delta x^4\rangle - 3\langle\Delta x^2\rangle^2\Big) - \dots
```

With $b = q^2\Delta$, the first term is $-q^2D(\Delta)\Delta = -b\,D(\Delta)$. At low $b$, the ADC is
therefore exactly $D(\Delta)$. The second term is zero for a Gaussian, since
$\langle\Delta x^4\rangle = 3\langle\Delta x^2\rangle^2$ in that case. It measures the departure from
the Gaussian: this is the kurtosis of [part 3](#sec-r-compartiments-en).

### With lobes of finite duration

If the lobes last, the molecule moves during each of them. The Gaussian phase approximation assumes
that $\varphi$ stays Gaussian. This is exact for free water, and a good approximation in a pore as
long as the attenuation stays moderate. Then $\ln E = -\langle\varphi^2\rangle/2$, with

$$
\langle\varphi^2\rangle = \gamma^2\iint g(t_1)\,g(t_2)\,\langle x_1x_2\rangle\,dt_1\,dt_2 ,
$$

where $x_1 = x(t_1)$ and $x_2 = x(t_2)$. We write
$\langle x_1x_2\rangle = \tfrac12\big(\langle x_1^2\rangle + \langle x_2^2\rangle - \langle(x_1 - x_2)^2\rangle\big)$.
The first two terms depend on only one of the two times, and they cancel in the integral thanks to
$\int g = 0$. What remains is

```{math}
:label: eq-r-gpa-en
\ln E \approx \frac{\gamma^2}{4}\iint g(t_1)\,g(t_2)\;\big\langle[x(t_1) - x(t_2)]^2\big\rangle\;dt_1\,dt_2
```

The signal is an average of the mean squared displacement over all the time intervals contained in
the shape of the gradient.

This formula can be checked on free water, where $\langle[x(t_1) - x(t_2)]^2\rangle = 2D_0|t_1 - t_2|$.
We write $g = F'$ and integrate twice by parts. Since
$\partial^2|t_1 - t_2|/\partial t_1\partial t_2 = -2\,\delta(t_1 - t_2)$, we obtain
$\iint g_1g_2\,|t_1 - t_2| = -2\int F^2$, and therefore $\ln E = -\gamma^2D_0\int F^2 = -bD_0$. We do
recover the b-value.

### Between two walls

Between two walls, the displacement is replaced by $2[C(0) - C(|t_1 - t_2|)]$, with
{eq}`eq-r-correlation-en`. Let $\beta_k = k^2\pi^2D_0/a^2$ and $c_k = 8a^2/(k^4\pi^4)$. The constant
term $C(0)$ again cancels thanks to $\int g = 0$, and what remains is

$$
\ln E = -\frac{\gamma^2}{2}\sum_{k\ \text{odd}} c_k \iint g(t_1)\,g(t_2)\,e^{-\beta_k|t_1 - t_2|}\,dt_1\,dt_2 .
$$

The gradient is $+G$ during the first lobe and $-G$ during the second, counting the effect of the
180° pulse. The double integral splits into two pieces. When $t_1$ and $t_2$ are in the same lobe,

$$
\int_0^\delta\!\!\int_0^\delta e^{-\beta|t_1 - t_2|}\,dt_1\,dt_2 = 2\int_0^\delta\frac{1 - e^{-\beta t_1}}{\beta}\,dt_1 = \frac{2}{\beta^2}\big(\beta\delta - 1 + e^{-\beta\delta}\big),
$$

and there are two lobes. When $t_1$ and $t_2$ are in two different lobes, the product of the
gradients is $-G^2$, and

$$
\int_0^\delta\!\!\int_\Delta^{\Delta + \delta} e^{-\beta(t_2 - t_1)}\,dt_2\,dt_1 = \frac{1}{\beta^2}\big(e^{-\beta(\Delta - \delta)} + e^{-\beta(\Delta + \delta)} - 2e^{-\beta\Delta}\big),
$$

counted twice. In total,

```{math}
:label: eq-r-gpa-plans-en
\ln E = -\frac{\gamma^2G^2}{2}\sum_{k\ \text{odd}} c_k\,I(\beta_k),\qquad
I(\beta) = \frac{4}{\beta^2}\big(\beta\delta - 1 + e^{-\beta\delta}\big) - \frac{2}{\beta^2}\big(e^{-\beta(\Delta - \delta)} + e^{-\beta(\Delta + \delta)} - 2e^{-\beta\Delta}\big)
```

### In a cylinder

In a cylinder of radius $R$, with a gradient perpendicular to its axis, the same calculation involves
the diffusion modes in a disc. They are written with the Bessel function $J_1$, and the zero-flux
condition at the wall brings in the zeros $x_m$ of $J_1'$ ($1.841$, $5.331$, $8.536$…). With
$\alpha_m = x_m/R$, one obtains van Gelderen's formula {cite:p}`vangelderen1994`:

```{math}
:label: eq-r-cylindre-en
\ln E_\perp = -2\gamma^2G^2\sum_m \frac{1}{\alpha_m^2\,(R^2\alpha_m^2 - 1)}
\left[\frac{2\delta}{D_0\alpha_m^2} - \frac{2 + e^{-D_0\alpha_m^2(\Delta - \delta)} - 2e^{-D_0\alpha_m^2\delta} - 2e^{-D_0\alpha_m^2\Delta} + e^{-D_0\alpha_m^2(\Delta + \delta)}}{(D_0\alpha_m^2)^2}\right]
```

These two formulas were checked against a Monte Carlo simulation, with a gap of a few percent.
@fig-r-gpa-en shows the ADC they predict, as a function of $\Delta$ and of the size of the pore.

:::{iframe} /figures/gpa-adc.html#lang=en
:label: fig-r-gpa-en
:class: fig-gpa-adc
:width: 100%
:title: What the sequence really measures
:placeholder: ../img/placeholders/gpa-adc-en.png

The measured ADC, divided by $D_0$, between two walls or across a cylinder, as a function of the
interval $\Delta$ between the lobes (left) and of the size of the pore (right). In blue free water,
in red brief pulses, for which the ADC equals $D(\Delta)$, and in purple lobes of duration
$\delta$. *Source: interactive figure `figures/gpa-adc.html`, equations {eq}`eq-r-gpa-plans-en` and
{eq}`eq-r-cylindre-en`.*
:::

### Why long lobes shrink the pore

Take two walls 10 µm apart, with $\delta = 20$ ms and $\Delta = 30$ ms. Brief pulses would give
$\text{ADC} = 0.14\,D_0$, but 20 ms lobes give $0.07\,D_0$, half as much. This can be understood by
going back to the phase. The gradient is $+G$ during the first lobe and $-G$ during the second, so

$$
\varphi = \gamma G\Big(\int_{\text{lobe 1}} x\,dt - \int_{\text{lobe 2}} x\,dt\Big) = \gamma G\delta\,(m_1 - m_2),
$$

where $m_1$ and $m_2$ are the mean positions of the molecule during the two lobes, and not its
positions at a given instant. During a long lobe, the molecule goes back and forth several times,
and its mean position stays near the centre. The phases are therefore less scattered, and the pore
looks smaller. @fig-r-ex-lobe-en shows it molecule by molecule.

:::{iframe} /figures/ex-moyenne-lobe.html#lang=en
:label: fig-r-ex-lobe-en
:class: fig-ex-moyenne-lobe
:width: 100%
:title: Why long lobes shrink the pore
:placeholder: ../img/placeholders/ex-moyenne-lobe-en.png

Left, a molecule between two walls 10 µm apart during the sequence. The blue bands are the lobes,
and the purple lines its mean position during each of them. Right, the distribution of $m_2 - m_1$
over 2000 molecules (purple), compared with the instantaneous displacement that brief pulses would
see (grey). Make your prediction first, then vary $\delta$. *Source: interactive figure
`figures/ex-moyenne-lobe.html`.*
:::

## The long-gradient regime

When $\delta$ is long compared with the correlation time of the position, {eq}`eq-r-gpa-en` simplifies.
During a lobe, the gradient creates a frequency shift $\gamma G\,x(t)$ that fluctuates at the pace of
the back-and-forth motion. Its variance is $\gamma^2G^2a^2/12$. Its correlation time is

$$
\tau_c = \frac{1}{C(0)}\int_0^\infty C(t)\,dt = \frac{12}{a^2}\sum_{k\ \text{odd}}\frac{8a^2}{k^4\pi^4}\cdot\frac{a^2}{k^2\pi^2D_0} = \frac{96\,a^2}{\pi^6D_0}\cdot\frac{\pi^6}{960} = \frac{a^2}{10\,D_0},
$$

from {eq}`eq-r-correlation-en` and $\sum_{k\text{ odd}} 1/k^6 = \pi^6/960$. A frequency that fluctuates
fast dephases the spins like a relaxation, at the rate $\gamma^2G^2\langle x^2\rangle\tau_c$, during
the duration $2\delta$ of the two lobes. The same result follows from {eq}`eq-r-gpa-plans-en`, since
$I(\beta) \approx 4\delta/\beta$ when $\beta\delta \gg 1$. The result is

```{math}
:label: eq-r-long-en
\ln E \approx -\frac{\gamma^2G^2\,\delta\,a^4}{60\,D_0}
\qquad\text{(two walls)}, \qquad
\ln E_\perp \approx -\frac{7}{48}\,\frac{\gamma^2G^2\,\delta\,R^4}{D_0}\qquad\text{(cylinder)}
```

The result for the cylinder follows from {eq}`eq-r-cylindre-en` by keeping only the term in
$2\delta/(D_0\alpha_m^2)$, with $\sum_m 1/\big(x_m^4(x_m^2 - 1)\big) = 7/192$ {cite:p}`neuman1974`.
The signal no longer depends on $\Delta$, and the attenuation is inversely proportional to $D_0$. A
fast molecule averages out better the frequency differences it crosses. This is motional narrowing,
the same mechanism that lengthens $T_2$ in liquids.

This limit requires lobes clearly longer than $\tau_c$. Between two walls 10 µm apart,
$\tau_c = 5$ ms, and with 20 ms lobes the formula still overestimates the attenuation by a third. In
an axon a few micrometres across, $\tau_c$ is below a millisecond, and the formula is then very
good.

(sec-b-dmin-en)=
## The axon resolution limit

According to {eq}`eq-r-long-en`, the signal loss across an axon of diameter $d = 2R$ is

$$
1 - E_\perp \approx \frac{7}{48}\,\frac{\gamma^2G^2\,\delta}{D_0}\Big(\frac{d}{2}\Big)^4 = \frac{7\,\gamma^2G^2\,\delta\,d^4}{768\,D_0}.
$$

The axon can only be told apart from an axon of zero diameter if this loss exceeds the smallest
detectable drop $\bar\sigma$, for example twice the relative noise. Solving
$1 - E_\perp = \bar\sigma$ gives the minimal diameter {cite:p}`nilsson2017`,

```{math}
:label: eq-r-dmin-en
d_{\min} = \left(\frac{768}{7}\;\frac{\bar\sigma\,D_0}{\gamma^2G^2\,\delta}\right)^{1/4}
```

Take $D_0 = 2$ µm²/ms, $\delta = 20$ ms and $\bar\sigma = 0.02$. At 80 mT/m,
$\gamma G = 0.0214$ rad·ms⁻¹·µm⁻¹ and $d_{\min} = 4.7$ µm. At 300 mT/m, $d_{\min} = 2.4$ µm. Since
$d_{\min}$ varies as $G^{-1/2}$, gradients 16 times stronger would be needed to divide $d_{\min}$ by
4. Yet most axons in the brain measure 0.2 to 2 µm. Their diameter therefore remains out of reach,
and white matter models treat them as sticks of zero diameter {cite:p}`zhang2012,novikov2019`.

(sec-b-bruit-adc-en)=
## Noise on the ADC and the choice of b

The ADC is computed from an image at $b = 0$ and an image at $b$,
$\text{ADC} = (\ln S_0 - \ln S_b)/b$. Let $\sigma$ be the noise of each image and
$\text{SNR} = S_0/\sigma$. For small noise, an error $\delta S$ on $S$ gives an error $\delta S/S$
on $\ln S$. The two images have independent noises, whose variances add up:

$$
\sigma_{\text{ADC}}^2 = \frac{1}{b^2}\left(\frac{\sigma^2}{S_0^2} + \frac{\sigma^2}{S_b^2}\right), \qquad S_b = S_0\,e^{-b\,\text{ADC}},
$$

hence

```{math}
:label: eq-r-sigma-adc-en
\sigma_{\text{ADC}} \approx \frac{\sqrt{1 + e^{2b\,\text{ADC}}}}{b\cdot\text{SNR}}
```

This is the noise used in @fig-r-ajust-dt-en. It is larger when $D$ is large, hence at short times. The
short-time line is therefore less precise than the long-time tail.

This formula also explains the choice of $b$ in the clinic. If $b$ is too small, the signal barely
drops and the difference between the two images is lost in the noise. If $b$ is too large, the
image at $b$ has almost no signal left. In between, let $x = b\,\text{ADC}$ and look for the minimum
of $(1 + e^{2x})/x^2$. The derivative vanishes when $e^{2x}(x - 1) = 1$, that is $x \approx 1.1$.
The best choice is therefore $b \approx 1.1/\text{ADC}$, which brings the signal down to
$e^{-1.1} = 33$%. For an ADC of 0.8 µm²/ms, this gives $b \approx 1400$ s/mm², close to the
1000 s/mm² of clinical protocols.

(sec-b-rice-en)=
## Rician noise and the noise floor

A diffusion image is a magnitude image. The scanner reconstructs a complex signal, whose real and
imaginary parts each receive an independent Gaussian noise of variance $\sigma^2$. If the true
signal is $A$, one measures

$$
M = \sqrt{(A + n_1)^2 + n_2^2}.
$$

Without signal, $A = 0$, and $M$ is the distance to the origin of a Gaussian point in the plane.
Switching to polar coordinates, the density $\frac{1}{2\pi\sigma^2}e^{-M^2/2\sigma^2}$ is multiplied
by the perimeter $2\pi M$, which gives the Rayleigh distribution

$$
p(M) = \frac{M}{\sigma^2}\,e^{-M^2/2\sigma^2}, \qquad \langle M\rangle = \int_0^\infty \frac{M^2}{\sigma^2}\,e^{-M^2/2\sigma^2}\,dM = \sigma\sqrt{\frac{\pi}{2}} \approx 1.25\,\sigma .
$$

This is the noise floor. A magnitude image is never zero on average, even without signal. It is an
average and not a minimum, since $M$ can take any value from 0 to infinity. A single measurement can
therefore fall below the floor.

With a lot of signal, $A \gg \sigma$, the square root is expanded to second order:

$$
M = A\sqrt{1 + \frac{2n_1}{A} + \frac{n_1^2 + n_2^2}{A^2}} \approx A + n_1 + \frac{n_2^2}{2A},
\qquad \langle M\rangle \approx A + \frac{\sigma^2}{2A}.
$$

The noise is then almost Gaussian, with a small positive bias.

In between, the exact distribution is Rice's,
$p(M) = \frac{M}{\sigma^2}\,e^{-(M^2 + A^2)/2\sigma^2}\,I_0\big(AM/\sigma^2\big)$, whose mean is

```{math}
:label: eq-b-rice-en
\langle M\rangle = \sigma\sqrt{\frac{\pi}{2}}\;e^{-x/2}\Big[(1 + x)\,I_0\Big(\frac x2\Big) + x\,I_1\Big(\frac x2\Big)\Big],\qquad x = \frac{A^2}{2\sigma^2},
```

where $I_0$ and $I_1$ are modified Bessel functions. It gives back $\sigma\sqrt{\pi/2}$ for $A = 0$
and $A + \sigma^2/2A$ for $A \gg \sigma$. This is the yellow "measured" curve of
@fig-r-ajust-kurtosis-en. At high $b$, the true signal $A$ keeps falling, but $\langle M\rangle$
flattens on the floor. The measured curve of $\ln S$ therefore bends upwards. If this bias is not
corrected, the ADC is underestimated and the kurtosis overestimated.

(sec-b-ogse-en)=
## Oscillating gradients

A gradient that oscillates at frequency $f$ for several periods is mostly sensitive to motions of
period $1/f$. It measures the diffusion coefficient at an effective time of the order of $1/(4f)$
{cite:p}`stepisnik1993`, that is 1 ms at 250 Hz.

This gain is paid for in weighting. Take $g(t) = G\cos(2\pi ft)$ during a total duration $T$
containing a whole number of periods. Then $F(t) = G\sin(2\pi ft)/(2\pi f)$, whose square averages
$G^2/(8\pi^2f^2)$, and

$$
b = \gamma^2\int_0^T F^2\,dt = \frac{\gamma^2G^2\,T}{8\pi^2f^2}.
$$

At fixed amplitude and duration, $b$ decreases as $1/f^2$. With 80 mT/m for 40 ms, $b$ is
93 s/mm² at 50 Hz, and only 3.7 s/mm² at 250 Hz. It takes 1000 mT/m, a value for a preclinical
scanner, to reach 580 s/mm² at 250 Hz. This is why times of the order of a millisecond remain hard
to probe in patients.
