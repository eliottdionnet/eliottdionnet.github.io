---
title: The Diffusion Sequence
short_title: 1. The sequence
description: Chapter 1 of the book. How the Stejskal-Tanner sequence makes the signal sensitive to the displacement of water. Spin echo, two gradients, a phase proportional to the displacement, also seen as a race on a track, with every calculation in detail, the console settings and their cost in echo time, and an interactive exercise.
numbering:
  heading_2: true
  figure:
    enumerator: "1.%s"
  equation:
    enumerator: "1.%s"
---

(sec-sq-intro-en)=
## Introduction

> How can an MRI scanner, which only sees voxels a few millimetres across, sense displacements of
> a few micrometres?

An ordinary MRI image measures how much water there is in each voxel, and how it relaxes. It says
nothing about how this water moves. Yet at 37 °C, every water molecule jiggles constantly and
travels about ten micrometres in a few tens of milliseconds, the size of a cell. That is two
hundred times less than the width of a 2 mm voxel. Diffusion MRI therefore does not see these
displacements one by one. It senses them all together, because they lower the signal of the voxel.

Think of a street photo taken with a long exposure. The passers-by who walk during the exposure
fade away, while the walls and the street lamps stay sharp. You cannot recognise any passer-by, but
you can see very well where things move. The diffusion image does the same with water. Where water
moves a lot, the signal fades. Where it is hindered, the signal remains.

:::{iframe} /figures/irm-diffusion.html#mode=intro&lang=en
:label: fig-sq-irm-en
:class: fig-irm-diffusion-intro
:width: 100%
:title: A virtual diffusion MRI
:placeholder: ../img/placeholders/irm-diffusion-intro-en.png

The same simulated brain, with the same spin echo sequence. On the left without diffusion
gradients, in the middle with them, on the right the map of the diffusion coefficient computed from
the two. The switch turns the gradients on or off, and the menu changes the nature of the lesion.
*Source: interactive figure `figures/irm-diffusion.html`.*
:::

In @fig-sq-irm-en, first set the switch to "Off". You get an ordinary $T_2$-weighted image. Yet it
contains a stroke a few hours old, in the white matter, which you can barely make out, because its
signal is only 15% higher than that of the neighbouring tissue. Then switch to "On". Nothing has
changed in the patient, we have only added two gradients. The cerebrospinal fluid (CSF), where
water moves freely, turns black, like the passers-by in the photo. The lesion, where water is
hindered, stays white, like the walls, and it jumps out.

This chapter explains how two gradients produce this effect, doing every calculation.
[Chapter 2](#sec-sg-intro-en) derives from it the formula of the signal and the ADC map, and
[chapter 3](#sec-tn-intro-en) extends everything to oriented tissues.

(sec-sq-modele-en)=
## Signal modelling

### A spin echo and two gradients

The diffusion sequence used today was proposed by Stejskal and Tanner in 1965, to measure
diffusion in liquids {cite:p}`stejskal1965`. One starts from a spin echo, and places two identical
gradient lobes, one before the 180° pulse and the other after it. It is called a pulsed-gradient
spin echo, or PGSE.

:::{iframe} /figures/valeur-b.html#lang=en
:label: fig-sq-sequence-en
:class: fig-valeur-b
:width: 100%
:title: The Stejskal-Tanner sequence
:placeholder: ../img/placeholders/valeur-b-en.png

At the top, the scanner plays the 90° pulse, the 180° pulse, the echo and the two diffusion
gradient lobes. The two graphs below are used in [chapter 2](#sec-sg-b-en). The three typical
settings give about the same b-value with very different gradients.
*Source: interactive figure `figures/valeur-b.html`.*
:::

Three numbers describe these gradients in @fig-sq-sequence-en. The amplitude $G$ ranges from 30
to 80 mT/m on a clinical scanner. The duration of a lobe, $\delta$, ranges from 10 to 30 ms. The
interval $\Delta$ between the starts of the two lobes ranges from 20 to 50 ms. The rest of the
sequence does not change, and the image is read around the echo, almost always in a single shot
thanks to an echo-planar readout (EPI).

Each lobe has a role. The first sticks on each spin a label that says where it is. The second
peels this label off. For a spin that stayed in place, the label comes off entirely. For a spin
that moved between the two lobes, a piece of it remains, and this piece is what lowers the signal.
The next two sections do the calculation.

### A gradient writes the position into the phase

We do it in four steps.

1. Without a gradient, all spins turn at the same angular speed, $\omega_0 = \gamma B_0$, where
   $\gamma = 2.675\times10^{8}$ rad·s⁻¹·T⁻¹ is the gyromagnetic ratio of the proton. We look at
   them in the rotating frame, which itself turns at $\omega_0$. It is like filming runners from a
   car that drives at their speed. They seem to stand still, and only their gaps remain visible.
   @fig-sq-coureurs-en, further down, shows this race.
2. We switch on a gradient $G$ along $x$. The field is no longer the same everywhere, it equals
   $B_0 + G\,x$ at position $x$. The spin at $x$ therefore turns at $\gamma B_0 + \gamma G x$, and
   in the rotating frame only the difference $\gamma G x$ remains. With $G = 40$ mT/m, a spin
   located 1 µm from the centre turns at

   $$
   \gamma\,G\,x = 2.675\times10^{8} \times 0.040 \times 10^{-6} = 10.7\ \text{rad/s}.
   $$

   A spin twice as far turns twice as fast, and a spin on the other side of the centre turns the
   other way.
3. The gradient stays on for $\delta$. The speed does not change during that time, so the angle
   covered is the speed multiplied by the duration

   ```{math}
   :label: eq-sq-phase-en
   \varphi = \gamma\,G\,x\;\delta = q\,x, \qquad q = \gamma\,G\,\delta
   ```

4. With $\delta = 20$ ms, we find

   $$
   \begin{aligned}
   q = \gamma\,G\,\delta &= 2.675\times10^{8} \times 0.040 \times 0.020 \\
   &= 2.14\times10^{5}\ \text{rad/m} = 0.214\ \text{rad}/\mu\text{m}.
   \end{aligned}
   $$

The angle of each spin is therefore proportional to its position. This is the label. It is
precise, since one more micrometre gives 0.214 rad, or 12° more. Along $x$, the arrows form a ramp
of angles that twists like a spiral staircase, with a full turn ($2\pi = 6.28$ rad) every
$6.28/0.214 = 29$ µm. Across a 2 mm voxel, the staircase covers $2000 \times 0.214 = 428$ rad, or
68 turns. The arrows of the voxel then point in every direction, and their sum is almost zero. Just
after the first lobe, there is no signal left.

### The second lobe undoes the first, for a spin at rest

Let us now follow a spin that is at $x_1$ during the first lobe and at $x_2$ during the second. We
assume the lobes are short enough for the spin not to move while they are on.
[Chapter 2](#sec-sg-b-en) lifts this assumption. We follow its angle step by step.

- The first lobe gives it the angle $q\,x_1$, as we have just seen.
- The 180° pulse flips the magnetization around an axis of the transverse plane. It is like
  flipping a pancake. An angle $\varphi$ becomes $-\varphi$, and the spin that was ahead is now
  behind by the same amount. Its angle is now $-q\,x_1$.
- During the wait, there is no gradient, and the angle does not change. The spin itself moves from
  $x_1$ to $x_2$, carrying its angle with it.
- The second lobe is identical to the first. It adds $q\,x_2$, the angle that corresponds to the
  new position.

At the echo, what remains is therefore

```{math}
:label: eq-sq-dephasage-en
\varphi = -\,q\,x_1 + q\,x_2 = q\,(x_2 - x_1) \qquad\Longrightarrow\qquad \boxed{\;\varphi = q\,\Delta x = \gamma\,G\,\delta\;\Delta x\;}
```

The starting position has disappeared. Only the displacement $\Delta x$ between the two lobes
remains, counted along the gradient. A spin at rest has $\Delta x = 0$ and gets back a zero angle,
as if the gradients had never existed. Its label has come off entirely. A spin that moved keeps an
angle proportional to its displacement. With $q = 0.214$ rad/µm, a displacement of 8 µm, typical
in white matter in 50 ms, leaves $0.214 \times 8 = 1.7$ rad, a little more than a quarter turn.

Without the 180° pulse, a second lobe of opposite sign would be needed to undo the first. This is
the version of the singing class in [chapter 4](#sec-r-adc-vs-micro-en). The 180° pulse has another
advantage, shown in the next figure.

### Runners on a track

To see what each step does, imagine a race. Each spin is a runner on a circular track. Its phase is
its place on the track, and its position $x$ is its lane. The race is filmed from a camera car that
drives at the common speed, as in the rotating frame. The signal is large when the runners are
bunched together, and small when they are scattered around the track.

The gradient is a whistle blow. During the whistle, runners go faster in the outer lanes and slower
in the inner lanes, just as a spin turns faster where the field is stronger. The 180° pulse flips
the track like a pancake, and the echo is the finish photo, taken from the car.

:::{iframe} /figures/coureurs-piste.html#lang=en
:label: fig-sq-coureurs-en
:class: fig-coureurs-piste
:width: 100%
:title: Runners on a track
:placeholder: ../img/placeholders/coureurs-piste-en.png

Seven runners, seven spins. A runner's place on the track is a spin's phase, and their lane is its
position. During a whistle, the lanes are tinted, red where runners go faster and blue where they
go slower. The dashed circles are the ghosts, where the runners would be had they stayed in their
lane. The arrow in the middle is the signal. At the bottom, the signal over time, and its value at
the finish for the four races, with and without the 180°.
*Source: interactive figure `figures/coureurs-piste.html`.*
:::

Run @fig-sq-coureurs-en with "Each in their lane". At the first whistle, the pack fans out. Each
lane further out gives 57° more lead, so each runner's place tells which lane they run in. This is
the label of the first lobe. The 180° flips the track, and a runner who was ahead is now behind by
the same amount. At the second whistle, each runs at the same speed as at the first, since nobody
changed lanes, and makes up exactly the lost ground. The seven runners pass the car together again,
and the signal is back to 1.

Switch to "Two change lanes". During the break, runner 2 moves two lanes outwards, and runner 6 one
lane inwards. At the second whistle, they run at the speed of their new lane. Runner 2 arrives
115° ahead and runner 6 57° behind, while their ghosts arrive on time. One lane of difference gives
a 57° gap, two lanes twice as much. This is equation {eq}`eq-sq-dephasage-en`, with a $q$ of 57°
per lane. The signal drops to 0.73.

The "At random (diffusion)" tab shows the real case. Each runner drifts at random from lane to
lane. The ghosts arrive together, but each runner arrives with a different gap, and the signal
drops markedly. In the first race, only 0.45 is left. With only seven runners, the result changes a
lot from one race to the next, as the "New race" button shows. A voxel contains billions of spins,
and their average no longer varies. [Chapter 2](#sec-sg-modele-en) computes it. Finally, the "All
by the same step" tab shifts everyone one lane outwards. All arrive with the same lead, 57°. The
pack stays together, and the arrow keeps its length and only turns. The panel on the right compares
the four races.

Now tick "Unequal shoes". The field $B_0$ is never perfect, and some spins always turn a little
faster than their neighbours, like runners with better shoes. This advantage does not change during
the race. The fast runner gains a lead before the flip, finds themselves behind by the same amount,
and makes up this delay with the same shoes. At the finish, the shoes have changed nothing.

Then choose "Reverse the rule (no 180°)". There is no flip any more, but the second whistle follows
the reverse rule, like a second lobe of opposite sign, and it also undoes the fan. Without shoes,
both races give exactly the same result. With the shoes, nobody's lead is ever made up. With "Each
in their lane", the signal drops to 0.37 although nobody changed lanes. This is the principle of
every spin echo {cite:p}`hahn1950`, and it is why the diffusion sequence is built on a spin echo,
and not on a gradient echo.

Finally, tick "Film from the stands". Runners and car go round the track together, but the gaps
between runners stay the same. In reality, at 3 T, the spins make 128 million turns per second.
Nothing could be followed, which is why everything is watched from the car, in the rotating frame.

### The same runners, as spins

:::{iframe} /figures/sept-spins.html#lang=en
:label: fig-sq-sept-spins-en
:class: fig-sept-spins
:width: 100%
:title: Seven spins through the sequence
:placeholder: ../img/placeholders/sept-spins-en.png

Seven spins spread over 60 µm, seen from above. Each arrow shows the direction of a spin in the
transverse plane. The red band appears when a gradient is on, and the dotted circles mark the
starting position of a spin that has moved. At the bottom, the sum of the seven arrows, that is the
signal, and its length over time. The tabs change the way the spins move.
*Source: interactive figure `figures/sept-spins.html`.*
:::

@fig-sq-sept-spins-en runs the same race with real spins. Each runner becomes an arrow, and its lane
a position, from −30 to +30 µm. The red band of the gradient plays the role of the lane tint, and
the "Add B₀ imperfections" box that of the shoes. The tabs are those of the race. With "Nobody
moves", all the arrows point up again at the echo. "Some move" leaves two arrows turned, "Diffusion
(at random)" scatters them all, and "All by the same step" turns them all by the same angle. The
sum of the arrows does exactly what the arrow of the pack did.

### Watching the phases spread

:::{iframe} /figures/phase-diffusion.html#lang=en
:label: fig-sq-phases-en
:class: fig-phase-diffusion
:width: 100%
:title: Why moving spins lose signal
:placeholder: ../img/placeholders/phase-diffusion-en.png

Simulation of 320 spins spread over 80 µm, with $\delta = 15$ ms and $\Delta = 35$ ms. Each spin
performs a random walk and accumulates the phase imposed by the gradient where it is. On the left,
the phase of each spin as a function of its position. On the right, the length of the sum, that is
the signal. The dashed line is the value $e^{-bD}$ derived in [chapter 2](#sec-sg-modele-en).
*Source: interactive figure `figures/phase-diffusion.html`.*
:::

@fig-sq-phases-en shows the same thing with 320 spins, and the spiral staircase becomes visible.
With spins at rest, the ramp rises during the first lobe, flips at the 180°, then the second lobe
flattens it perfectly, and the signal goes back to 1. With water in a tissue, the points slide
sideways between the two lobes, carrying their phase. The second lobe straightens the ramp on
average, but the points remain scattered around zero, and the signal only climbs back to about 0.7.
With free water, the displacements are larger, so is the scatter, and less than 0.3 remains. A
stronger gradient makes the ramp steeper, and the same displacement then leaves a larger phase.
[Chapter 2](#sec-sg-modele-en) computes exactly how much signal remains.

(sec-sq-reglages-en)=
## What the console sets

### The echo time

The two lobes and the interval between them must fit between the 90° pulse and the echo. Let us
count the time along the sequence. The first lobe starts about 5 ms after the 90° pulse, the time
needed to play the pulse. The second lobe starts $\Delta$ later and ends $\delta$ after that, at
$5 + \Delta + \delta$ ms. The echo comes about 5 ms later, the time needed to start the readout.
The echo time is therefore at least

```{math}
:label: eq-sq-te-en
\text{TE}_{\min} \approx \Delta + \delta + t_0, \qquad t_0 \approx 10\ \text{ms}
```

With $\delta = 20$ ms and $\Delta = 30$ ms, we find $\text{TE} \approx 30 + 20 + 10 = 60$ ms.
White matter has a $T_2$ of 80 ms, and only $e^{-60/80} = e^{-0.75} = 0.47$ of its signal is left
because of relaxation, before diffusion even acts. Echo times of 60 to 100 ms are common in
diffusion.

### One weighting, several settings

[Chapter 2](#sec-sg-b-en) shows that the attenuation due to diffusion depends on a single number,
the b-value, which combines $G$, $\delta$ and $\Delta$

```{math}
:label: eq-sq-b-en
b = \gamma^2\,G^2\,\delta^2\,\Big(\Delta - \frac{\delta}{3}\Big)
```

The same $b$ can therefore be obtained with strong, brief gradients or with weak, long ones. The
three typical settings of @fig-sq-sequence-en show it, and the readout line of the figure gives for
each of them $b$, the TE and the signal left by $T_2$ in white matter.

| Setting | $G$ | $\delta$ | $\Delta$ | $b$ | TE | Signal left by $T_2$ |
|---|---|---|---|---|---|---|
| Clinical | 40 mT/m | 20 ms | 30 ms | 1070 s/mm² | 60 ms | 47% |
| Short strong lobes | 80 mT/m | 8 ms | 36 ms | 980 s/mm² | 54 ms | 51% |
| Weak gradient | 20 mT/m | 32 ms | 44 ms | 980 s/mm² | 86 ms | 34% |

For the same $b$, the weak gradient forces longer lobes, hence a longer TE, and it loses more than
a quarter of the signal compared with the clinical setting. This is what the powerful gradients of
recent scanners are for, shortening the TE to keep signal. Exercise 1 shows that one can do even
better by choosing $\delta$ and $\Delta$ well.

(sec-sq-pieges-en)=
## Benefits and pitfalls

The sequence is simple and robust. It can be added to any spin echo, the 180° pulse compensates for
the imperfections of the field $B_0$, and a single echo-planar acquisition is enough for a slice.
But

- **not all motions are equal**. In the language of the runners, diffusion makes each one change
  lanes at random, whereas a bulk motion makes everyone change by the same number of lanes.

  | Motion | Displacements in the voxel | Effect on the signal |
  |---|---|---|
  | Diffusion | disordered, with zero mean | the length drops, the phase does not change |
  | Bulk motion (brain pulsation, breathing) | identical for all spins | the length does not change, the phase turns by $q\,\Delta x$ |
  | Flow in the capillaries | disordered at the scale of the voxel | the length drops, like a very fast diffusion |

  The brain beats with the heart, at about 1 mm/s. In 30 ms, it moves by
  $1\ \text{mm/s} \times 0.030\ \text{s} = 30$ µm, which leaves a phase of
  $0.214 \times 30 = 6.4$ rad, a full turn, different from one heartbeat to the next. The whole
  slice is therefore acquired after a single excitation, and only the length of the signal is kept;
- **the echo time is long**, so the starting signal is weak and the image is $T_2$-weighted
  ([chapter 2](#sec-sg-t2-en));
- **strong, fast gradients** create eddy currents that distort the images, and the echo-planar
  readout is sensitive to imperfections of $B_0$, especially near the sinuses;
- **the sequence only measures the displacement along the gradient**. In an oriented tissue, the
  result therefore depends on the chosen direction ([chapter 3](#sec-tn-intro-en)).

## Summary

| Step | What the angle of the spin becomes | What to remember |
|---|---|---|
| First lobe | $\varphi = q\,x_1$, with $q = \gamma G\delta$ | the label, the position written into the angle |
| 180° pulse | $\varphi \to -\varphi$ | lead and delay swap, the imperfections of $B_0$ will cancel |
| Second lobe | $\varphi = q\,(x_2 - x_1)$ | only the displacement between the two lobes remains |
| Echo | signal = sum of the arrows | the more scattered the displacements, the lower the signal |

The sequence is set with $G$, $\delta$ and $\Delta$. Together, they fix the weighting $b$ and the
echo time, and strong gradients give the same $b$ with a shorter TE.

## Exercise

**Exercise 1 — Setting up the sequence**

Your scanner is limited to $G = 40$ mT/m, and the pulses and the start of the readout add
$t_0 = 10$ ms to the echo time. The second lobe can only start 5 ms after the end of the first, the
time needed to play the 180° pulse.

a. Before touching @fig-sq-ex-en, predict whether long, close lobes or short, distant lobes are
better to reach $b = 1000$ s/mm² with the shortest TE.

b. Find a setting that gives $b \ge 1000$ s/mm² with a TE of at most 60 ms.

c. How much TE do you gain if the scanner goes up to 80 mT/m?

:::{iframe} /figures/ex-reglage-sequence.html#lang=en
:label: fig-sq-ex-en
:class: fig-ex-reglage-sequence
:width: 100%
:title: Setting up the sequence
:placeholder: ../img/placeholders/ex-reglage-sequence-en.png

Exercise 1. The sequence drawn according to your settings of $G$, $\delta$ and $\Delta$, with the
resulting b-value and echo time. The red zones flag an impossible setting.
*Source: interactive figure `figures/ex-reglage-sequence.html`.*
:::

:::{dropdown} Solution
a. Long, close lobes. $b$ grows as $\delta^2$, but only as $\Delta$, whereas the TE grows as much
with one as with the other. It is therefore better to set $G$ to the maximum, keep $\Delta$ as
short as possible, $\Delta = \delta + 5$ ms, and lengthen $\delta$ just as much as needed.

b. With $\Delta = \delta + 5$ ms, the effective time is $\Delta - \delta/3 = 2\delta/3 + 5$ ms. To
compute quickly, we keep the times in ms and $q$ in rad/µm. At 40 mT/m,
$\gamma G = 2.675\times10^{8} \times 0.040 = 1.07\times10^{7}$ rad·s⁻¹·m⁻¹, or
$0.0107$ rad·ms⁻¹·µm⁻¹. Since 1 ms/µm² equals 1000 s/mm², we have
$b = 1000 \times (\gamma G\delta)^2 \times (\Delta - \delta/3)$ in s/mm². We try two values.

- With $\delta = 20$ ms, $\gamma G\delta = 0.214$ rad/µm, $\Delta - \delta/3 = 18.3$ ms, and
  $b = 1000 \times 0.0458 \times 18.3 = 840$ s/mm². That is too little.
- With $\delta = 22$ ms, $\gamma G\delta = 0.235$ rad/µm, $\Delta - \delta/3 = 19.7$ ms, and
  $b = 1000 \times 0.0554 \times 19.7 = 1090$ s/mm². That is enough.

The right value lies in between, $\delta \approx 21.3$ ms, with $\Delta \approx 26.3$ ms. The echo
time is then $21.3 + 26.3 + 10 = 57.6$ ms, about 58 ms.

c. At 80 mT/m, $\gamma G$ doubles, and $b$ is multiplied by 4 for the same setting. With
$\delta = 13$ ms, $\gamma G\delta = 0.278$ rad/µm, $\Delta - \delta/3 = 13.7$ ms and
$b = 1060$ s/mm². The right value is slightly below, $\delta \approx 12.7$ ms and
$\Delta \approx 17.7$ ms, which gives a TE of $12.7 + 17.7 + 10 = 40.4$ ms. You gain about 17 ms of
TE, and the signal left by $T_2$ in white matter goes from $e^{-57.6/80} = 49$% to
$e^{-40.4/80} = 60$%.
:::
