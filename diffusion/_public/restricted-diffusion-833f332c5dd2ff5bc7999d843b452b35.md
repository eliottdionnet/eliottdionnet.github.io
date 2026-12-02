---
title: Restricted Diffusion
short_title: 4. Restricted diffusion
description: A chapter on restricted diffusion in the format of the quantitative MRI mOOC. Time-dependent diffusion coefficient, kurtosis and exchange, applications to stroke and glioma grading, interactive exercises. The derivations and q-space are in the appendices.
date: 2026-11-26
numbering:
  heading_2: true
  figure:
    enumerator: "4.%s"
  equation:
    enumerator: "4.%s"
---

(sec-r-intro-en)=
## Introduction

> Why does water in the brain seem to diffuse four times more slowly than pure water, and even more
> slowly after a stroke?

At 37 °C, pure water diffuses with a coefficient $D_0 = 3.0 \times 10^{-3}$ mm²/s. In the white
matter of the brain, which is 70% water, the ADC map (apparent diffusion coefficient) shows about
$0.7 \times 10^{-3}$ mm²/s, four times less. And a few minutes after a stroke, this value drops by
another third, although the amount of water in the tissue has barely changed {cite:p}`moseley1990`.

During the measurement, water molecules bump into cell membranes. The measured coefficient
therefore no longer describes only the water, it also describes the geometry in which the water
moves. This is restricted diffusion. It explains why the ADC depends on the tissue and on the
sequence, and it makes it possible to measure in the signal lengths a hundred times smaller than
the voxel, such as the size of cells.

This chapter builds on the three basic chapters, the sequence in [chapter 1](#sec-sq-intro-en), the
signal and the ADC map in [chapter 2](#sec-sg-intro-en), and the tensor in
[chapter 3](#sec-tn-intro-en). We will look here at the time dependence of the diffusion coefficient ([section 2](#sec-r-dt-en)) and
at the curvature of the signal when several compartments coexist
([section 3](#sec-r-compartiments-en)). [Section 4](#sec-r-applications-en) applies them to stroke and
to glioma grading. Each part ends with a short exercise, done in an interactive figure that checks
the answers. Always predict before you play with the figure, since it is the gap between what you
expected and what you see that makes you understand. [Review exercises](#sec-r-exercices-en) mixing
the parts close the chapter. The derivations are gathered in appendices A to C. Appendix C also
presents q-space, which reads the shape of pores in the signal but requires gradients beyond the
reach of a clinical scanner.

(sec-r-adc-vs-micro-en)=
### ADC map and microstructure imaging

One acquires an image without weighting ($S_0$) and a diffusion-weighted image, and computes in
each voxel the coefficient that accounts for the loss of signal:

```{math}
:label: eq-r-signal-en
S = S_0\,e^{-b\,\text{ADC}}, \qquad
b = \gamma^2G^2\delta^2\Big(\Delta - \frac{\delta}{3}\Big)
```

The b-value grows with the amplitude $G$ and the duration $\delta$ of the two gradient lobes, and
with the interval $\Delta$ between them ([appendix B](#sec-b-valeur-b-en)). The sequence is a spin
echo, and both images are acquired with the same echo time. $S_0$ is therefore already a
$T_2$-weighted image, and the diffusion image is this $T_2$ image attenuated by motion. Dividing
the two images removes everything that does not depend on motion: the amount of water, $T_2$, the
scanner settings. The ADC does not tell how much water there is, but how freely it can move.

:::{iframe} /figures/classe-chante.html#lang=en
:label: fig-r-classe-en
:class: fig-classe-chante
:width: 100%
:title: The singing class
:placeholder: ../img/placeholders/classe-chante-en.png

A class seen from above: the students are the water molecules. Their needle is not the note but
where each one is in the song (its phase), and two parallel needles sing in unison. ① Without a
gradient, everyone sings the same note and the needles stay aligned: this is the volume $S_0$.
② First lobe: each one sings higher or lower depending on where they stand, and their needle moves
ahead or falls behind accordingly. ③ Pause: everyone sings the same note again, the needles keep
their offset, and the students wander between the tables. ④ Second lobe: the opposite, according
to the new position. ⑤ The needles are more or less scattered: this is the volume $S$. At the
bottom, the volume over time and the comparison of the three rooms; the "hear the choir" box plays
the sound during playback. *Source: interactive figure `figures/classe-chante.html`.*
:::

Blindfolded, we only hear the whole class, just as MRI only hears the whole voxel. A student who
stayed in place gets back exactly to their starting needle. A student who moved sings the right
note again, but out of time with the others, and the more so the further they went. The ratio of
the volumes $S/S_0$ no longer depends on the number of students, only on how far they moved, and it
is what gives the ADC. The more crowded the room, the less far the students go, the more in tune the choir
stays, and the lower the ADC. In a tissue, the tables are the cells, and a stroke makes them
swell: there is as much water, but less room to move.

The ADC map thus sums up diffusion in a single number, measured at a single diffusion time. It is
an excellent detector of change, but it does not tell what has changed. Microstructure imaging
varies what the ADC map keeps fixed, the diffusion time or the value of $q$, then fits a model
whose parameters have physical units: a size in µm, a membrane surface, an exchange time.

:::{iframe} /figures/tissu-avc.html#lang=en
:label: fig-r-tissu-en
:class: fig-tissu-avc
:width: 100%
:title: Water between the cells
:placeholder: ../img/placeholders/tissu-avc-en.png

The same water molecules in three simplified tissues: water without cells (left), a healthy tissue
(middle) and the same tissue after a stroke, where the cells have swollen (right; the "Vasogenic
edema" button shows shrunken cells). Three molecules leave a trace. At the bottom, the diffusion
coefficient measured over 40 ms in each panel. *Source: interactive figure
`figures/tissu-avc.html`.*
:::

Start the animation of @fig-r-tissu-en. In free water, the traces spread widely. In the healthy
tissue, an extracellular molecule follows the corridors and an intracellular molecule bounces off
its membrane, and the coefficient is divided by three. After the stroke, the cells have swollen
until they almost touch, most molecules are trapped, and the coefficient drops by nearly another
30%. The number of molecules has not changed, only the room left to them.

:::{note} Two values of $D_0$
Throughout the chapter, $D_0$ is the diffusion of water without walls. It is $3.0$ µm²/ms for free
water (pure water at 37 °C, cerebrospinal fluid, water between the cells) and about $2$ µm²/ms
for water inside cells and axons, already slightly slowed by the cytoplasm, crowded with proteins
and filaments, before it even touches a membrane.
:::

Everything depends on the size $a$ of the compartments compared with the distance a molecule
travels during the measurement, the diffusion length

```{math}
:label: eq-r-ld-en
\ell_D = \sqrt{2\,D_0\,t}
```

For intracellular water ($D_0 = 2$ µm²/ms), $\ell_D$ is 2 µm in 1 ms and 13 µm in 40 ms, about
the size of a cell.

### Exercise

**Exercise 1 — The singing class**

a. Before starting @fig-r-classe-en, predict in which room the choir will be the most in tune at the
end. In which room will the ADC be the largest?

b. Run the three rooms and check. Why do the signal and the ADC vary in opposite directions?

c. In @fig-r-tissu-en, which panel corresponds to which room? On a diffusion image, does a stroke
lesion appear bright or dark? And on the ADC map?

:::{dropdown} Solution
a. The choir stays the most in tune in the crowded room ($S/S_0 = 0.55$), because the students go
the least far there. The ADC is largest in the empty room.

b. The ADC is computed from the loss of signal, $\text{ADC} = \ln(S_0/S)/b$. The less signal is
left, the more the students have moved, and the larger the ADC.

c. Free water = empty room, healthy tissue = room with tables, stroke = crowded room. In a stroke,
the signal is preserved: the lesion is bright on the diffusion image and dark on the ADC map. This
pair is the signature of restricted diffusion. Conversely, cerebrospinal fluid is dark on the
diffusion image and bright on the ADC map.
:::

(sec-r-dt-en)=
## Time-dependent diffusion

> If we vary the measurement time, what does the way the diffusion coefficient changes tell us
> about the size of the cells and the surface of their membranes?

In free water, the mean squared displacement grows in proportion to time,
$\langle\Delta x^2\rangle = 2D_0t$ (Einstein's law, [appendix B](#sec-b-einstein-en)). This relation
is generalised by defining, in any medium, the time-dependent diffusion coefficient

```{math}
:label: eq-r-dt-en
D(t) = \frac{\langle\Delta x^2\rangle(t)}{2\,t}
```

In free water, $D(t) = D_0$ at all times. As soon as there are obstacles, $D(t)$ decreases as $t$
increases, because the longer we wait, the more walls the molecules have met. This time
dependence is the signature of restricted diffusion, and it is what the word apparent hides. The
ADC is the value of $D(t)$ at the diffusion time of the sequence.

:::{iframe} /figures/libre-parois.html#lang=en
:label: fig-r-libre-parois-en
:class: fig-libre-parois
:width: 100%
:title: Free water and water between two walls
:placeholder: ../img/placeholders/libre-parois-en.png

The same molecules, with the same random steps, free (left) or trapped between two walls a
distance $a$ apart (right). Below, the mean squared displacement and $D(t)$: theory as a solid
line, the 400 simulated molecules as dots. *Source: interactive figure
`figures/libre-parois.html`.*
:::

In @fig-r-libre-parois-en, the two clouds look alike at first, then the one on the right runs into
the walls, its displacement levels off and $D(t)$ drops away from $D_0$. Two cases can be
distinguished. When the molecules are trapped for good, as in a cell or across an axon, $D(t)$
tends to zero: this is restricted diffusion in the strict sense. When the corridors are connected,
as between cells, the molecules can go anywhere by taking detours, and $D(t)$ tends to a non-zero
value: this is hindered diffusion. A tissue mixes the two.

### Signal modelling

Between two walls, $D(t)$ can be computed exactly ([appendix A](#sec-a-exacte-en)). @fig-r-regimes-en
shows its three regimes, and each says something different about the geometry.

:::{iframe} /figures/dt-regimes.html#lang=en
:label: fig-r-regimes-en
:class: fig-dt-regimes
:width: 100%
:title: The three regimes of D(t)
:placeholder: ../img/placeholders/dt-regimes-en.png

$D(t)/D_0$ between two walls a distance $a$ apart: exact solution (red), short-time limit (dashes),
long-time limit (dots), free water (blue). The "Open pore: tissue" button shows $D(t)$ in the
simulated tissue of @fig-r-tissu-en. *Source: interactive figure `figures/dt-regimes.html`.*
:::

**At short times**, only the molecules that started less than $\ell_D$ from a wall have met it.
Their proportion is about $(S/V)\,\ell_D$, the membrane surface per unit volume times the diffusion
length. It grows as $\sqrt t$, and $D$ departs from $D_0$ in the same way {cite:p}`mitra1992`
([appendix A](#sec-a-forme-en)):

```{math}
:label: eq-r-court-en
\boxed{\;\frac{D(t)}{D_0} \approx 1 - \frac{4}{3\sqrt{\pi}\,d}\;\frac{S}{V}\;\sqrt{D_0\,t}\;}
```

where $d$ is the dimension of space (1 for two walls, 3 for a cell). Without knowing anything about
the shape of the cells, the slope gives the surface of their membranes.

**At long times, in a closed pore**, each molecule has explored the whole compartment. Its
mean squared displacement levels off at $a^2/6$ between two walls, and

```{math}
:label: eq-r-plafond-en
D(t) \approx \frac{a^2}{12\,t}
```

$D_0$ has disappeared, and diffusion has become a ruler that measures $a$. This regime starts
around the crossing time $\tau = a^2/2D_0$, the time needed to go from one wall to the other: 25 ms
for 10 µm. But $D$ does not wait for this time to drop. The molecules start from everywhere, and
the nearest wall is on average only $a/4$ away. Between two walls 10 µm apart, $D$ has already lost
half its value at 5 ms. Between the two limits, roughly from $\tau/5$ to $\tau$, lies an
intermediate regime where no simple formula works ([appendix A](#sec-a-regimes-en)).

**At long times, in a connected medium**, $D(t)$ tends to a plateau $D_\infty$, all the lower as
the detours are long. The tortuosity $\lambda$ is defined by

```{math}
:label: eq-r-tortuosite-en
D_\infty = \frac{D_0}{\lambda^2}
```

In the extracellular space of the brain, $\lambda \approx 1.6$ {cite:p}`sykova2008`
([appendix A](#sec-a-tortuosite-en)). The tissue mode of @fig-r-regimes-en shows this plateau: 0.93
µm²/ms for the healthy tissue, 0.69 after the stroke, already almost reached at 40 ms. This plateau
is what the ADC map sees.

(sec-r-sequence-en)=
### What the sequence measures

MRI does not measure a displacement directly. During a gradient lobe, the magnetisation of each
molecule rotates, like a needle, at a speed proportional to its position, in one direction on one
side of the pore and in the other direction on the other side. The second lobe makes it rotate the
opposite way. A molecule that has not moved therefore returns to its starting angle, and a
molecule that has moved keeps an angle proportional to its displacement. The signal is the sum of
all the needles, so the more scattered they are, the weaker it is, and the larger the ADC.

:::{iframe} /figures/sequence-phase.html#lang=en
:label: fig-r-sequence-en
:class: fig-sequence-phase
:width: 100%
:title: What the sequence really measures
:placeholder: ../img/placeholders/sequence-phase-en.png

Top, the gradient applied over time. Middle, molecules between two walls 10 µm apart, each with its
needle; the colour band shows the direction of rotation depending on position, and the orange line
the mean position of the tracked molecule during a long lobe. Right, all the needles gathered in a
circle: the length of the arrow is the signal. Bottom, the ADC measured for the three sequences,
set to have the same b-value. *Source: interactive figure `figures/sequence-phase.html`,
simulation of 1500 molecules.*
:::

Run @fig-r-sequence-en with the three sequences.

- **Brief lobes.** Each lobe is a snapshot of the positions. The angles reflect the true
  displacement between the two snapshots, and the ADC equals $D(\Delta)$, here $0.14\,D_0$.
- **Long lobes, as in the clinic.** During a 20 ms lobe, the angle depends on the mean position of
  the molecule (orange line), which stays near the centre. The ADC falls to $0.07\,D_0$ and the
  pore looks smaller. Two ADCs can therefore only be compared with the same $\delta$ and $\Delta$
  ([appendix B](#sec-b-gpa-en)). This is also what prevents measuring the diameter of axons in the
  brain ([appendix B](#sec-b-dmin-en)).
- **Oscillating gradient.** The gradient changes direction every 2 ms, so only the displacements
  made in about a millisecond count. The sequence measures $D$ at an effective time of the order of
  $1/(4f)$ {cite:p}`stepisnik1993`, and the ADC rises back to $0.80\,D_0$, since almost no molecule
  has had time to touch a wall. This is how the short times of {eq}`eq-r-court-en` are reached.

### Data fitting

The ADC is measured at several diffusion times, then a size is derived from it. Two simple methods
each use one end of the curve, and they do not make the same assumptions:

| Method | Points used | What it assumes | What it gives |
|---|---|---|---|
| **Short times**: $D$ versus $\sqrt t$ is a straight line, {eq}`eq-r-court-en` | the first ones | nothing about the shape, if $t$ is short enough | $D_0$ (at $t = 0$) and $S/V$ (the slope) |
| **Long times**: $a = \sqrt{12\,t\,D(t)}$, {eq}`eq-r-plafond-en` | the last ones | that the pore has been fully explored, and its shape to turn the result into a size | $a$, without knowing $D_0$ |

If the shape is known, its exact solution can also be fitted to all the points
([appendix A](#sec-a-exacte-en)). This is more precise, but rarely possible in a tissue.

:::{iframe} /figures/ajustement-dt.html#lang=en
:label: fig-r-ajust-dt-en
:class: fig-ajustement-dt
:width: 100%
:title: Fitting D(t) to measure a size
:placeholder: ../img/placeholders/ajustement-dt-en.png

Fifteen noisy measurements of $D(t)$, from 0.5 to 100 ms, on logarithmic scales, and the two fits
on the same graph. The true curve is the grey band, and a fit that leaves it is wrong. Each method
is drawn as a solid line over the points it uses, the blue window for short times and the purple
window for long times, then extended as thin dashes. The boxes hide a fit. Below, the size found
by each method: the dot for this measurement, the bar for 100 repeated measurements and the dotted
line for the true value. Situations ① to ④ simulate two walls, situation ⑤ a sphere, for which the
long times are also read with the formula of a sphere (in green). *Source: interactive figure
`figures/ajustement-dt.html`.*
:::

The bottom panel of @fig-r-ajust-dt-en separates the two ways of being wrong. A bar shifted from the
dotted line is a bias: the method is wrong even without noise, because it is used outside its
domain. A long bar is a scatter: the method is right on average, but a single measurement can land
far away. In situation ①, both methods are right. The others each show a pitfall:

- ② **short-time window too wide**: the last points are no longer on the line, the slope is too
  small and the size too large. This is a bias;
- ③ **pore too large**: at 100 ms, the molecules have not finished exploring a 25 µm pore, and the
  tail gives a size that is too small. This is a bias. The short-time line, on the other hand,
  benefits from the large pore, since its regime lasts longer and the window can extend to 30 ms;
- ④ **clinical noise**: both methods stay right on average but scatter, since each rests on only a
  few points;
- ⑤ **spherical cells**: the points come from a 10 µm sphere. The tail stays in the grey band and
  measures $\langle x^2\rangle$ correctly, but read with the formula of two walls it gives 7.7 µm,
  and with that of a sphere 10 µm. The short-time line also finds about 8 µm, because the curved
  wall of a small sphere distorts the slope from 0.5 ms onwards.

Situation ⑤ shows the limit of the whole method. Without assuming anything about the shape, the
measurements give $S/V$ at very short times and the variance of the position $\langle x^2\rangle$
at long times ([appendix A](#sec-a-regimes-en)). To derive a diameter, a shape must be chosen, and
$D(t)$ does not tell which one. q-space can settle the question ([appendix C](#sec-r-q-en)), but it
requires gradients beyond the reach of a clinical scanner.

### Benefits and pitfalls

Time dependence gives geometric quantities with very few assumptions: $S/V$ whatever the shape of
the cells, a size without knowing the viscosity of the water, the tortuosity of a connected medium.
But:

- **long lobes distort the diffusion time**: two ADCs can only be compared with the same $\delta$
  and $\Delta$;
- **short times are expensive**: a fast oscillating gradient gives little weighting, hence little
  precision ([appendix B](#sec-b-ogse-en));
- **long times cost signal** (the echo time gets longer), and water ends up crossing the membranes
  ([section 3](#sec-r-compartiments-en));
- **a voxel is not a pore**: the fitted size is an average dominated by the largest compartments.

### Exercises

**Exercise 2.1 — Free, restricted or hindered?**

a. In @fig-r-ex-milieux-en, predict for each geometry what $D(t)$ becomes at long times, then run the
simulation.

b. Which one resembles intracellular water, and which one extracellular water? How can the same
water be free in one direction and restricted in the other?

:::{iframe} /figures/ex-trois-milieux.html#lang=en
:label: fig-r-ex-milieux-en
:class: fig-ex-trois-milieux
:width: 100%
:title: Free, restricted or hindered?
:placeholder: ../img/placeholders/ex-trois-milieux-en.png

Exercise 2.1. The same water ($D_0 = 2$ µm²/ms) in an axon seen in cross-section, the same axon
seen along its axis, and between tightly packed cells; the displacement is measured along the
horizontal. *Source: interactive figure `figures/ex-trois-milieux.html`.*
:::

:::{dropdown} Solution
a. Across the axon, $D(t) \to 0$ (restricted); along the axis, $D(t) = D_0$ (free); between the
cells, $D(t)$ levels off around $0.6\,D_0$ (hindered).

b. Intracellular water resembles the first two cases, extracellular water the third. A molecule
trapped in an axon is blocked across it but free along its axis, so the measured $D$ depends on the
direction of the gradient. This is the anisotropy of white matter, described by the diffusion
tensor.
:::

**Exercise 2.2 — A mystery pore**

a. In @fig-r-ex-pore-long-en, a pore of unknown size awaits you, and you are allowed only four
measurements. Before measuring, decide at which times to do it. Find $a$.

b. Why does a measurement at short times not help you? What does the $1/t$ axis show?

:::{iframe} /figures/ex-pore-mystere.html#lang=en
:label: fig-r-ex-pore-long-en
:class: fig-ex-pore-mystere
:width: 100%
:title: Mystery pore
:placeholder: ../img/placeholders/ex-pore-mystere-en.png

Exercise 2.2. A pore between two walls, with unknown size $a$ and unknown $D_0$. Choose a time,
measure (3% noise), four times at most, then enter $a$. *Source: interactive figure
`figures/ex-pore-mystere.html`.*
:::

:::{dropdown} Solution
a. Measure at the longest times (100 to 200 ms), where $D(t) = a^2/12t$, then
$a = \sqrt{12\,t\,D}$, without knowing $D_0$. With 3% noise on $D$, the error on $a$ is only 1.5%.

b. At short times, $D \approx D_0$: the measurement tells about the water, not about the pore. On a
$1/t$ axis, the long-time points line up on a straight line through the origin, of slope
$a^2/12$. If they depart from it, the long times have not been reached yet.
:::

(sec-r-compartiments-en)=
## Multiple compartments: kurtosis and exchange

> A voxel contains several kinds of water, more or less free. How can this be seen in the signal,
> and what happens when water moves from one to another?

A voxel contains millions of cells, axons and corridors. If water does not move from one
compartment to another during the measurement, the normalised signal $E(b) = S(b)/S_0$, that is the
fraction of signal left after diffusion weighting, is the sum of the contributions of each
compartment $i$, weighted by its water fraction $f_i$,

```{math}
:label: eq-r-somme-en
E(b) = \sum_i f_i\,e^{-b\,D_i}
```

A sum of exponentials is not an exponential. $\ln E$ is therefore no longer a straight line versus
$b$, and the ADC depends on the b-values chosen. It always decreases as $b$ increases
([appendix C](#sec-c-jensen-en)).

### Signal modelling

The curvature of $\ln E$ is measured by the kurtosis $K$ {cite:p}`jensen2005`,

```{math}
:label: eq-r-kurtosis-en
\ln E \approx -\,b\,D + \frac{1}{6}\,b^2D^2K
```

$K$ measures how far the distribution of displacements is from a Gaussian. It is zero for free
water, and positive when there are more small and more large displacements than in a Gaussian.
Consider compartments in which water diffuses freely, each with its own $D$, called Gaussian
compartments. Each one, taken alone, has zero kurtosis, and it is their mixture that makes it
positive ([appendix C](#sec-c-kurtosis-en)),

```{math}
:label: eq-r-k-compartiments-en
K = 3\,\frac{\text{Var}(D)}{\langle D\rangle^2} \ \ge 0
```

Heterogeneity therefore always gives $K > 0$. Conversely, a single closed pore gives $K = -0.6$,
because its displacements never exceed its size. The kurtosis of about 1 in white matter therefore
comes from the mixture of compartments with very different $D$, not from restriction itself.

:::{iframe} /figures/kurtosis-sens.html#lang=en
:label: fig-r-k-sens-en
:class: fig-kurtosis-sens
:width: 100%
:title: What K measures
:placeholder: ../img/placeholders/kurtosis-sens-en.png

The distribution of displacements over 40 ms (solid line), compared with the Gaussian of the same
width (dashes). In green what is in excess, in blue what is missing. The dotted lines show each
compartment alone. *Source: interactive figure `figures/kurtosis-sens.html`.*
:::

In @fig-r-k-sens-en, each compartment taken alone is a Gaussian, but their sum is no longer one. The
slow water forms a narrow peak, the fast water wide wings, and the mixture has more small and large
displacements and fewer medium ones. This departure from the Gaussian is what $K$ measures.

Membranes are not watertight. If water changes compartment during the measurement, each molecule
sees several $D$ and the signal gets closer to a single exponential, so the kurtosis decreases as
the diffusion time $\Delta$ increases. With $\tau_{ex}$ the exchange time {cite:p}`fieremans2010`
([appendix C](#sec-c-k-delta-en)),

```{math}
:label: eq-r-k-echange-en
K(\Delta) \approx K_0\;\frac{2\,\big(u - 1 + e^{-u}\big)}{u^2},\qquad u = \frac{\Delta}{\tau_{ex}}
```

Measuring $K$ at several $\Delta$ gives $\tau_{ex}$, then, with the size of the cells, the
permeability of the membranes ([appendix C](#sec-c-echange-en)).

### Data fitting

Two models are common. Both describe the normalised signal $E(b)$ as a function of $b$,
but they do not make the same assumptions.

1. A single exponential, the model of the ADC map,

   $$E(b) = e^{-b\,\text{ADC}}$$

   It assumes a single kind of water, hence a straight line for $\ln E$, whose slope is the ADC. It
   has only one parameter. It is fitted at low $b$, up to 1000 s/mm² as in the clinic, where the
   curvature cannot be seen yet.

2. Kurtosis, which adds a term in $b^2$, as in {eq}`eq-r-kurtosis-en`,

   $$\ln E(b) = -\,b\,D + \frac{1}{6}\,b^2D^2K$$

   This is a parabola for $\ln E$, with two parameters, $D$ and $K$. It assumes nothing about the
   number of compartments, since $K$ sums up the curvature whatever its origin. But it is only an
   expansion at low $b$, valid as long as $bD$ stays below 1 or 2, and it keeps only the mean and
   the variance of $D$.

| Model | Parameters | What it assumes | Where it is valid |
|---|---|---|---|
| A single exponential | ADC | a single kind of water | at low $b$ |
| Kurtosis | $D$, $K$ | nothing about the number of compartments | as long as $bD$ stays below 1 or 2 |

@fig-r-ajust-kurtosis-en compares them on the same data.

:::{iframe} /figures/ajustement-kurtosis.html#lang=en
:label: fig-r-ajust-kurtosis-en
:class: fig-ajustement-kurtosis
:width: 100%
:title: Fitting the signal as a function of b
:placeholder: ../img/placeholders/ajustement-kurtosis-en.png

Noisy signal of a voxel with several compartments and the two fits: a single exponential fitted on
$b \le 1000$ s/mm², whose slope is the ADC (orange), and kurtosis (blue). The boxes show the models
one at a time. On a logarithmic scale, a single exponential would be a straight line, so it is the
curvature that reveals several compartments. The measurements are magnitude images, as in the
clinic. Even without signal, noise alone gives a positive value, the noise floor
([appendix B](#sec-b-rice-en)), and at high $b$ the average measured signal (yellow dots) flattens on
this floor while the true signal keeps falling. Below, the gap between the points and each model,
divided by the noise, one model per band. An acceptable model leaves small gaps, sometimes above,
sometimes below, inside the grey band. An incorrect model leaves gaps that all grow in the same
direction. The table at the bottom gives each model's values and its two verdicts. *Source:
interactive figure `figures/ajustement-kurtosis.html`.*
:::

@fig-r-ajust-kurtosis-en judges each model twice. It is acceptable if it follows the points of the
displayed measurement, with no gap larger than the noise. Its values are then judged one by one
over 80 repeated measurements, $D$ for the ADC, $D$ and $K$ for kurtosis. A value is right if it
falls on the truth on average. It is scattered if it changes a lot from one measurement to the
next, and wrong only if its gap to the truth exceeds this scatter. A model can be acceptable and
still give scattered values. The following table sums up the situations.

| Situation | A single exponential | Kurtosis |
|---|---|---|
| ① a single compartment | acceptable, $D$ right | acceptable, $D$ and $K$ right |
| ② two compartments | incorrect, $D = 0.69$ instead of 0.80 | acceptable, $D = 0.76$ and $K = 1.00 \pm 0.07$ for 0.80 and 1.12 |
| ③ $b$ up to 6000 s/mm² | incorrect | incorrect, $K = 0.79$ instead of 1.12 |
| ④ SNR of 15 | incorrect | acceptable, but $K = 0.97 \pm 0.53$ |
| ⑤ ten compartments | incorrect, $D = 0.68$ instead of 0.77 | acceptable, $D$ right, but $K = 0.79 \pm 0.11$ instead of 1.11 |
| ① with $b$ up to 1000 s/mm² only | acceptable, $D$ right | acceptable, but $K = -0.6 \pm 1.5$ |

The last row shows the opposite pitfall to situation ③. With b-values that are too low, the curve
does not have time to bend. $K$ is then not wrong but undetermined, which is why kurtosis is
measured with b-values up to 2000 or 3000 s/mm².

Situation ⑤ shows the limit of kurtosis itself. The voxel contains ten compartments instead of two,
with almost the same mean $D$ and the same true $K$ as in situation ②. Kurtosis still follows the
points, since it assumes nothing about the number of compartments, and $D$ stays right. But $K$
comes out too low, whereas it was right with two compartments. The parabola keeps only the mean and
the variance of $D$. Here, a tail of fast water makes the distribution asymmetric, and the signal
falls faster than the parabola at high $b$. To follow the points, the fit lowers $K$. The measured
$K$ is therefore an apparent $K$, which depends on the distribution of $D$ and on the b-values
used. Two values of $K$ can only be compared with the same b-values, just as two ADCs with the same
$\delta$ and $\Delta$.

Neither model is right everywhere. A single exponential is only valid at low $b$, since it cannot
follow a curve. Kurtosis captures the curvature with only one extra parameter, provided $b$ is
neither too low nor too high, and the signal is sufficient.

### Benefits and pitfalls

Kurtosis is the simplest extension of the ADC. It is sensitive to tissue heterogeneity, and
exchange also gives access to membrane permeability. But

- a positive $K$ does not tell where the heterogeneity comes from, which may be several
  compartments, capillary blood or crossing fibres;
- the parabola {eq}`eq-r-kurtosis-en` is only valid as long as $bD$ stays below 1 or 2. In situation ③
  of @fig-r-ajust-kurtosis-en, with $b$ up to 6000 s/mm², it still seems to follow the points, but its
  gaps form a wave and the fitted $K$ is 0.79 instead of 1.12;
- the fitted $K$ is an apparent $K$. In situation ⑤, with ten compartments, it is 0.79 instead of
  1.11, and it changes with the b-values used;
- everything depends on the diffusion time, and a value of $K$ only makes sense with its $\Delta$
  and its b-values.

### Exercise

**Exercise 3 — What kurtosis measures**

a. In @fig-r-ex-kurtosis-en, match each of the three distributions of displacements with its
kurtosis. Try the logarithmic scale.

b. Build a two-compartment voxel with $\langle D\rangle = 0.80$ µm²/ms and $K = 1.0$. Can such a
mixture give a negative $K$?

:::{iframe} /figures/ex-kurtosis.html#lang=en
:label: fig-r-ex-kurtosis-en
:class: fig-ex-kurtosis
:width: 100%
:title: What kurtosis measures
:placeholder: ../img/placeholders/ex-kurtosis-en.png

Exercise 3. Top, three distributions of displacements with the same variance (purple), compared
with the Gaussian of the same variance (dashes). Bottom, a mixture of two compartments that you
set. *Source: interactive figure `figures/ex-kurtosis.html`.*
:::

:::{dropdown} Solution
a. A has $K = +1.6$: two compartments, with heavier tails than the Gaussian. B has $K = -0.6$: a
closed pore, whose distribution stops abruptly. C has $K = 0$: free water, a Gaussian.

b. For example $f = 50$%, $D = 1.26$ and $0.34$ µm²/ms. There are infinitely many solutions, since
two numbers do not fix three parameters. A mixture never gives $K < 0$, since
$K = 3\,\text{Var}(D)/\langle D\rangle^2 \ge 0$. Only restriction makes $K$ negative.
:::

(sec-r-applications-en)=
## Applications

> What is all this useful for in practice, beyond the ADC map?

Parts 2 and 3 each give different information about the tissue. They are applied here to two real
cases. In stroke, they explain what the ADC map shows. Glioma grading then shows part 3 at work on
its own. For each case, we say what is applied and what is obtained. {numref}`tab-r-applications-en`
sums it all up.

(sec-r-avc-sequences-en)=
### Stroke

#### The ADC map detects the lesion

The idea of the introduction is applied first. The ADC measures how freely water can move, not how
much of it there is. In the clinic, the MRI of a stroke chains several contrasts.
@fig-r-avc-sequences-en simulates them on a brain slice at 3 T, from measured tissue values
({numref}`tab-r-tissus-en`). From one time point to the next, only the lesion changes.

:::{iframe} /figures/avc-sequences.html#lang=en
:label: fig-r-avc-sequences-en
:class: fig-avc-sequences
:width: 100%
:title: A stroke seen by four contrasts
:placeholder: ../img/placeholders/avc-sequences-en.png

Axial slice of a brain at 3 T with a stroke in the left middle cerebral artery territory, on the
right of the image by radiological convention, in T1, in T2, in diffusion at $b = 1000$ s/mm² and on
the ADC map. The anatomy is that of the BrainWeb model {cite:p}`collins1998,cocosco1997`, which
gives for each pixel the fraction of white matter, grey matter, CSF, fat, bone and skin. Each image
is computed from these fractions and the values of {numref}`tab-r-tissus-en`, the lesion being added
by hand. Under each image, the signal difference between the lesion and healthy white matter.
*Source: interactive figure `figures/avc-sequences.html`.*
:::

In the first hours, only diffusion sees the lesion {cite:p}`moseley1990`. T1 and T2 depend on the
amount of water and on its interactions with macromolecules. In cytotoxic edema, water moves from
the extracellular space into the cells without its amount changing, so T1 and T2 do not change. The
ADC, on the other hand, measures how freely water can move, and it drops within the first minutes.
A few hours later, the blood-brain barrier gives way and water enters the tissue (vasogenic edema).
T2 then gets longer, and the lesion appears in T2. A lesion visible in diffusion but not yet in T2
therefore probably dates the stroke to less than about 4.5 h, the thrombolysis window
{cite:p}`thomalla2011`. In practice, it is looked for in FLAIR, a T2 image in which the CSF is
nulled. T1 remains the least sensitive. The longer T1 darkens the lesion, but the extra water
brightens it, and the two effects partly cancel.

The diffusion image and the ADC map do not say the same thing. The diffusion image remains a
T2-weighted image, attenuated by motion. A lesion with a long T2 stays bright on it even when its
ADC has returned to normal, as at 10 days in @fig-r-avc-sequences-en. This is the "T2 shine-through"
effect. The ADC map keeps only the mobility, since T2 cancels in the ratio of the two images. Both
are therefore always read together, and a lesion that is bright in diffusion is an acute stroke
only if it is also dark on the ADC map.

```{list-table} Values at 3 T used in @fig-r-avc-sequences-en.
:label: tab-r-tissus-en
:header-rows: 1

* -
  - T1 (ms)
  - T2 (ms)
  - water (proton density)
  - ADC (10⁻³ mm²/s)
* - White matter
  - 1084
  - 69
  - 0.69
  - 0.75
* - Grey matter
  - 1820
  - 99
  - 0.80
  - 0.85
* - Cerebrospinal fluid
  - ≈ 4300
  - ≈ 2000
  - 1
  - 3.0
```

The relaxation times of white and grey matter are those of {cite:t}`stanisz2005`. In the lesion,
the ADC drops by 35% at 2 hours and by 45% between 12 hours and 3 days, returns to normal around 10
days, then exceeds it, while T1 and T2 get longer with the edema. These factors are orders of
magnitude, chosen from the evolution described by {cite:t}`lansberg2001`.

What is obtained is a lesion visible within the first minutes, and dated by comparison with T2.

(sec-r-avc-en)=
#### Time dependence tells what has changed

Part 2 is applied next. A few minutes after an artery is blocked, the ADC of the affected territory
drops by 30 to 50% {cite:p}`moseley1990`. Two causes are possible. Either the water becomes more
viscous, and $D_0$ drops. Or the geometry changes, because cells deprived of energy swell by taking
up extracellular water, and the space between them becomes narrower and more tortuous
{cite:p}`sykova2008`. Dendrites also become beaded {cite:p}`budde2010`.

Time dependence settles the question, because these two causes do not act at the same times. More
viscous water lowers $D$ from the shortest times onwards. A change of geometry, on the contrary,
only shows once the molecules have travelled a few micrometres, so the drop must be small at short
times. This is what Does and colleagues measured with oscillating gradients {cite:p}`does2003`. In
the simulated tissue of @fig-r-tissu-en, making only the cells swell takes the ADC at 40 ms from 1.00
to 0.72 µm²/ms, a 29% drop, at the low end of the observed range. Exercise 6.4 repeats this
reasoning step by step.

In the following days, the cells die and fluid accumulates between them (vasogenic edema, second
button of @fig-r-tissu-en). The ADC rises again, passes through normal around the second week, then
exceeds it. A normal ADC therefore does not prove that a tissue is healthy.

What is obtained is the cause of the drop. It is the geometry of the tissue that changes, not the
viscosity of the water.

#### Kurtosis tells that the lesion becomes heterogeneous

Part 3 is applied last. The mean kurtosis increases in the acute lesion {cite:p}`hui2012`. The
swollen cells and the narrowed corridors make the water more heterogeneous, and the signal departs
further from a single exponential. What is obtained is information that the ADC does not have. The
lesion is not only slower, it is also more heterogeneous.

(sec-r-gliomes-en)=
### Glioma grading

Kurtosis measures how heterogeneous the water in a voxel is, which the ADC summarises poorly. Van
Cauter and colleagues measured the kurtosis of gliomas, brain tumours, before surgery, then compared
it with the grade later given by tissue analysis {cite:p}`vancauter2012`. High-grade gliomas, the
most aggressive ones, have a higher kurtosis than low-grade ones. Their tissue is denser in cells
and more heterogeneous.

What is obtained is an estimate of the grade before surgery, which complements the ADC. Exercise 4
shows why two tumours with the same ADC can have very different kurtosis.

### What each part brings

```{list-table} What each part of the chapter brings in practice.
:label: tab-r-applications-en
:header-rows: 1

* - Part
  - In stroke
  - Other uses in MRI
* - Introduction, the ADC map
  - sees the lesion within the first minutes, and dates it by comparison with T2
  - —
* - 2, time dependence
  - shows that the geometry changes, not the viscosity
  - the size and density of tumour cells {cite:p}`jiang2017`, also estimated by the VERDICT
    model together with the volume of the vessels {cite:p}`panagiotaki2014`
* - 3, kurtosis and exchange
  - shows that the lesion becomes more heterogeneous {cite:p}`hui2012`
  - glioma grading {cite:p}`vancauter2012`, white matter models in which axons are sticks
    {cite:p}`zhang2012,novikov2019`
```

### Exercise

**Exercise 4 — Two tumours with the same ADC**

Two gliomas, A and B, are measured at $b = 1000$ and $2000$ s/mm². The normalised signal is
$E = 0.408$ in both tumours at $b = 1000$ s/mm². At $b = 2000$ s/mm², it is $0.185$ in A and
$0.248$ in B.

a. Compute the clinical ADC of each tumour, from the images at $b = 0$ and $b = 1000$ s/mm². Can
they be told apart?

b. With the kurtosis model, $\ln E = -bD + b^2D^2K/6$, and the two b-values, find $D$ and $K$ in
each tumour. You can set $x = D$ and $y = D^2K/6$, with $b$ in ms/µm².

c. According to {cite:t}`vancauter2012`, which one is probably high grade?

d. Why do the two tumours have the same ADC although their $D$ are different?

:::{dropdown} Solution
a. $\text{ADC} = -\ln(0.408)/1 = 0.90$ µm²/ms in both tumours. The ADC map cannot tell them apart.

b. With $b$ in ms/µm², $\ln E(1) = -x + y$ and $\ln E(2) = -2x + 4y$, hence
$x = [\ln E(2) - 4\ln E(1)]/2$ and $y = \ln E(1) + x$. In A, $D = 0.95$ µm²/ms and $K = 0.35$. In
B, $D = 1.10$ µm²/ms and $K = 1.00$.

c. B, whose kurtosis is almost three times higher. Its water is much more heterogeneous.

d. In B, the water is faster on average, but its curvature is stronger. At $b = 1000$ s/mm², the
curvature raises the signal and exactly offsets the faster diffusion. The ADC mixes the two effects
into a single number, and only a second b-value can separate them. This is also why the ADC stays
below the mean $D$ as soon as the kurtosis is positive ([appendix C](#sec-c-jensen-en)).
:::

## Summary

| What is measured | What it reveals | Under which condition |
|---|---|---|
| $D(t)$ at short times | the membrane surface $S/V$ | times of the order of a ms (oscillating gradients) |
| $D(t)$ at long times, closed pore | the size $a$ ($D \approx a^2/12t$) | time long compared with $a^2/2D_0$ |
| $D(t)$ at long times, connected medium | the tortuosity ($D_\infty = D_0/\lambda^2$) | time long compared with crossing the cells |
| the curvature of $\ln E$ (kurtosis) | the heterogeneity between compartments | $bD$ below 1 or 2 |
| the drop of $K$ with $\Delta$ | the exchange time, the permeability | several $\Delta$ |

The clinical ADC, measured at a single time around 40 ms, mixes all this information into a single
number. This is its strength for detecting a stroke, and its limit as soon as one wants to
understand what has changed. One must then vary the diffusion time, the shape of the gradients and
$b$.

(sec-r-exercices-en)=
## Exercises

These review exercises mix several parts of the chapter. Like those of each part, they are partly
done in interactive figures that check the answers. Exercises 6.5 and 6.6 are done on paper.

**Exercise 6.1 — Reading a stroke exam**

a. A patient arrives two hours after the onset of symptoms. On the diffusion-weighted image, is the
lesion bright or dark? And on the ADC map? Explain with the singing class (@fig-r-classe-en).

b. With oscillating gradients, the ADC in the lesion is 0.90 µm²/ms at 2 ms and 0.45 µm²/ms at
40 ms, against 1.00 and 0.70 in the neighbouring healthy tissue. Has the stroke made the water more
viscous, or has it changed the geometry of the tissue? Use the tissue mode of @fig-r-regimes-en.

c. Ten days later, the ADC map of the lesion is back to normal. Is the tissue healed?

:::{dropdown} Solution
a. The lesion is bright on the diffusion image and dark on the ADC map. The cells have swollen, the
water goes less far and the choir stays more in tune. The signal is therefore preserved, and the
ADC $= \ln(S_0/S)/b$ is low.

b. At 40 ms, the ADC drops by 36%, at 2 ms by only 10%. More viscous water would lower $D_0$, hence
the ADC at short times by at least as much as at long times. The much stronger drop at long times
shows that the geometry has changed, since it is only felt once the molecules have travelled a few
micrometres. This is what @fig-r-regimes-en shows in tissue mode, where the gap between the healthy
tissue and the stroke widens with time.

c. No. Around the second week, the cells die and fluid accumulates between them (vasogenic edema).
The ADC rises again and passes through normal values: this is pseudo-normalisation. A normal ADC
does not prove that a tissue is healthy, and the T2-weighted image and the clinical history are
also needed.
:::

**Exercise 6.2 — The surface of cells from short times**

a. In @fig-r-ex-pore-court-en, your scanner only has oscillating gradients, and the accessible times
range from 0.2 to 4 ms. With five measurements, find $D_0$ and the size $a$ of the pore.

b. Which representation turns the problem into simply drawing a straight line? Where should the
measurements be placed for the slope to be as precise as possible?

c. Why can the same measurement not be made with a clinical sequence at $\Delta = 30$ ms?

:::{iframe} /figures/ex-pore-mystere.html#mode=court&lang=en
:label: fig-r-ex-pore-court-en
:class: fig-ex-pore-mystere-court
:width: 100%
:title: Mystery pore: the surface from short times
:placeholder: ../img/placeholders/ex-pore-mystere-court-en.png

Exercise 6.2. An unknown pore probed with oscillating gradients ($t \approx 1/(4f)$, from 0.2 to
4 ms). Five measurements, with a noise of 0.02 µm²/ms. Switch the horizontal axis to $\sqrt t$.
*Source: interactive figure `figures/ex-pore-mystere.html#mode=court`.*
:::

:::{dropdown} Solution
a and b. At short times, $D$ is a straight line versus $\sqrt t$, {eq}`eq-r-court-en`. On a $\sqrt t$
axis, the intercept gives $D_0$ and the slope gives $S/V$, hence $a = 2/(S/V)$ for two walls
([appendix A](#sec-a-exacte-en)). For a precise slope, a long lever arm is needed, with measurements at
both ends of the interval (0.2 and 4 ms) rather than bunched in the middle.

c. At 30 ms, the diffusion length is about 11 µm, as large as the pore, and the short times are long
gone. To probe the millisecond, a gradient that oscillates is needed, whose effective time is about
$1/(4f)$ (@fig-r-sequence-en).
:::

**Exercise 6.3 — Measuring the permeability of a membrane**

a. @fig-r-ex-echange-en gives the kurtosis of an unknown tissue measured at nine diffusion times.
First predict whether the kurtosis will rise or fall as $\Delta$ increases, and why.

b. Fit $K_0$ and $\tau_{ex}$ by hand. Which points set $K_0$, and which set $\tau_{ex}$?

c. Deduce the permeability of the membranes.

:::{iframe} /figures/ex-echange.html#lang=en
:label: fig-r-ex-echange-en
:class: fig-ex-echange
:width: 100%
:title: Measuring the permeability of a membrane
:placeholder: ../img/placeholders/ex-echange-en.png

Exercise 6.3. Kurtosis of an unknown tissue measured at nine diffusion times (noise of 0.03), and
the model {eq}`eq-r-k-echange-en` that you set. The sum of the squared gaps, in units of noise,
indicates the quality of the fit. *Source: interactive figure `figures/ex-echange.html`.*
:::

:::{dropdown} Solution
a. It falls. The longer one waits, the more time water has had to move from one compartment to the
other. Each molecule then sees several $D$, and the signal gets closer to a single exponential.

b. The points at short $\Delta$ set $K_0$, since almost no molecule has changed compartment yet.
The decrease sets $\tau_{ex}$, the kurtosis falling to half of $K_0$ around
$\Delta \approx 2.5\,\tau_{ex}$.

c. With the intracellular fraction $p$, the residence time in the cells is
$\tau_i = \tau_{ex}/(1 - p)$, and for a sphere of diameter $d_c$, the permeability is
$\kappa = d_c/(6\tau_i)$ ([appendix C](#sec-c-echange-en)). One thus goes from a signal curve to a
property of a membrane a few nanometres thick.
:::

**Exercise 6.4 — Investigating a lesion**

A patient has a lesion whose clinical ADC has changed. Three causes are possible: more viscous
water, swollen cells or fluid between the cells. @fig-r-ex-enquete-en guides you through the
investigation step by step. Each step only opens when the previous one is solved, and you are
allowed only five measurements.

a. Step 1. What does the ADC map tell you, and what does it not tell you?

b. Step 2. For each cause, predict how the ratio between the ADC of the lesion and that of the
healthy tissue varies as the diffusion time gets longer.

c. Steps 3 and 4. Choose your diffusion times, measure, then conclude. The "New case" button draws
another lesion. Solve at least two.

:::{iframe} /figures/ex-enquete.html#lang=en
:label: fig-r-ex-enquete-en
:class: fig-ex-enquete
:width: 100%
:title: Investigating a lesion
:placeholder: ../img/placeholders/ex-enquete-en.png

Exercise 6.4. A lesion of unknown cause and a neighbouring healthy tissue, each modelled by water
trapped in cells and hindered water between them. You choose the diffusion time of each
measurement, from 0.5 to 80 ms, and the figure gives the ratio between the ADC of the lesion and
that of the healthy tissue, with 2% noise. *Source: interactive figure `figures/ex-enquete.html`.*
:::

:::{dropdown} Solution
a. The ADC map says that in 40 ms the water of the lesion moves less far, or further, than that of
the healthy tissue. It tells neither how much water there is, since the division by $S_0$ removes
it, nor why the water moves differently. At 40 ms, more viscous water and swollen cells give almost
identical drops, of about 20 and 25%.

b. More viscous water lowers $D_0$, hence the ADC from the shortest times onwards, by about a
third. At long times, the water trapped in the cells is limited by the walls, which have not
changed, and the drop fades. Swollen cells change almost nothing at short times, since few
molecules have then touched a wall, but the drop deepens at long times. Fluid between the cells
frees the water, and the ADC increases, especially at long times.

c. At least one measurement at short times is needed, around 1 ms with an oscillating gradient, and
one at long times, around 40 to 80 ms. It is where the gap to the healthy tissue is largest that
points to the cause. Measurements all made around 40 ms, as in the clinic, cannot settle it. This is
the reasoning of Does and colleagues for stroke ([part 4](#sec-r-avc-en)).
:::

**Exercise 6.5 — Same ADC, different tissues**

Two voxels give the same ADC, measured as in the clinic with $b = 0$ and $b = 1000$ s/mm². Voxel A
contains a single kind of water. Voxel B contains two kinds of water without exchange, in equal
proportions, one at $D = 1.2$ µm²/ms, the other at $D = 0.3$ µm²/ms. Recall that 1000 s/mm² equals
1 ms/µm².

a. Compute the signal $S/S_0$ of B at $b = 1000$ s/mm², then its ADC. What is then the $D$ of A?

b. Compute $S/S_0$ for A and for B at $b = 2000$ s/mm². Which extra measurement can tell the two
voxels apart, and with roughly what signal-to-noise ratio?

c. The ADC of B is smaller than the mean of its two $D$. Explain why without calculation, then
compute the kurtosis of B.

d. The membranes of B become permeable, with an exchange time $\tau_{ex} = 20$ ms. What does the
kurtosis measured at $\Delta = 20$ ms become, then at $\Delta = 100$ ms? What do you conclude about
the choice of $\Delta$?

:::{dropdown} Solution
a. $S/S_0 = 0.5\,e^{-1.2} + 0.5\,e^{-0.3} = 0.151 + 0.370 = 0.521$, hence
$\text{ADC} = \ln(1/0.521) = 0.65$ µm²/ms. A therefore has $D = 0.65$ µm²/ms.

b. For A, $e^{-2 \times 0.65} = 0.27$. For B, $0.5\,e^{-2.4} + 0.5\,e^{-0.6} = 0.045 + 0.274 =
0.32$. At $b = 2000$ s/mm², the signal of B is 18% stronger, because its slow water keeps some
signal when the fast water has died out. The gap is 0.05 of $S_0$. To see it, the noise must be
clearly smaller, about 0.01 of $S_0$, that is a signal-to-noise ratio of about 100 on the
unweighted image.

c. The mean is $\langle D\rangle = 0.75$ µm²/ms. Between $b = 0$ and $b = 1000$, the fast water
loses its signal first, and the signal falls more and more slowly. The ADC measures the average
slope over this interval, smaller than the initial slope, which equals $\langle D\rangle$. For the
kurtosis, $\text{Var}(D) = 0.25 \times 0.9^2 = 0.2025$, hence $K = 3 \times 0.2025/0.75^2 = 1.08$.

d. With {eq}`eq-r-k-echange-en`, $u = 1$ gives $2(1 - 1 + e^{-1}) = 0.74$, hence $K = 0.79$. And
$u = 5$ gives $2(5 - 1 + e^{-5})/25 = 0.32$, hence $K = 0.35$. At long times, exchange mixes the two
kinds of water and B looks more and more like A. To see the compartments, $\Delta$ must be short
compared with the exchange time.
:::

**Exercise 6.6 — The size of tumour cells**

In a tumour, the signal of intracellular water is isolated and measured with oscillating gradients.
One finds $D = 1.86$ µm²/ms at $t = 0.25$ ms and $D = 1.72$ µm²/ms at $t = 1$ ms. The cells are
assumed to be spherical, for which $S/V = 6/d_c$, with $d_c$ their diameter.

a. Check that we are indeed at short times. It is enough that the diffusion length stays small
compared with a cell about ten micrometres across.

b. With {eq}`eq-r-court-en`, in dimension $d = 3$, find $D_0$ then $S/V$. Remember to plot $D$ versus
$\sqrt t$.

c. Deduce the diameter of the cells.

d. Chemotherapy kills some of the cells, and the space between the remaining cells widens. How do
the membrane surface per unit volume of tissue and the clinical ADC change? Why can this change be
seen before the tumour shrinks?

:::{dropdown} Solution
a. At 1 ms, $\ell_D = \sqrt{2 \times 2 \times 1} = 2$ µm, much less than a cell. Only the molecules
close to the membrane have touched it, so we are at short times.

b. Versus $\sqrt t$, the two points are $(0.5,\ 1.86)$ and $(1,\ 1.72)$. The slope is
$(1.72 - 1.86)/0.5 = -0.28$, and the intercept $D_0 = 1.86 + 0.28 \times 0.5 = 2.00$ µm²/ms.
According to {eq}`eq-r-court-en`, the slope is $-\frac{4}{3\sqrt\pi\,d}\,\frac{S}{V}\,D_0^{3/2}$.
With $d = 3$ and $D_0^{3/2} = 2.83$, one finds
$S/V = 0.28 \times 3\sqrt\pi \times 3/(4 \times 2.83) = 0.39$ µm⁻¹.

c. $d_c = 6/(S/V) = 6/0.39 \approx 15$ µm.

d. Fewer cells means fewer membranes per unit volume, so the surface decreases and water moves more
freely. The clinical ADC increases. This change in microstructure appears within a few days,
whereas the size of the tumour often decreases only after several weeks. This is what makes
diffusion an early marker of response to treatment, and what motivates the methods that measure the
size and density of tumour cells {cite:p}`jiang2017`.
:::

:::{note} Use of AI
This book was made with the help of Claude (Anthropic), an artificial intelligence assistant, which
wrote much of the text and programmed the interactive figures at my request.
:::
