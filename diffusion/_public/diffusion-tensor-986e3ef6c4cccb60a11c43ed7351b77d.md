---
title: The Diffusion Tensor
short_title: 3. The tensor
description: Chapter 3 of the book. In white matter, the diffusion signal depends on the direction of the gradient. Diffusivities along and across the fibres, diffusion tensor, six directions at least, mean diffusivity and fractional anisotropy, with every calculation in detail, the colour maps and an interactive exercise.
numbering:
  heading_2: true
  figure:
    enumerator: "3.%s"
  equation:
    enumerator: "3.%s"
---

(sec-tn-intro-en)=
## Introduction

> Why does the same white matter look light or dark depending on the direction of the gradient?

So far, the diffusion gradient did have a direction, but it played no role. This is true in the CSF,
roughly true in grey matter, and plainly false in white matter.

:::{iframe} /figures/dti-fantome.html#lang=en
:label: fig-tn-fantome-en
:class: fig-dti-fantome
:width: 100%
:title: Diffusion tensor imaging on a phantom
:placeholder: ../img/placeholders/dti-fantome-en.png

A synthetic phantom. The central disc is CSF, the background grey matter. The ring is made of fibres
that turn around the centre, and the two side patches of fibres perpendicular to the image. On the
left, the diffusion image for the chosen gradient direction. The three other maps are computed from
one image at $b = 0$ and six directions.
*Source: interactive figure `figures/dti-fantome.html`.*
:::

Look at the left image of @fig-tn-fantome-en and change the direction of the gradient. With a
gradient along $x$, the ring is dark at the top and bottom, where the fibres are horizontal, and
light on the sides, where they are vertical. With a gradient along $y$, it is the other way round.
Along $z$, the ring becomes light everywhere, and it is the two patches that darken. The CSF disc
and the background do not change.

The signal therefore drops most when the gradient is parallel to the fibres. Think of a bundle of
drinking straws. Water poured into it runs along the straws, but cannot cross them. A bundle of
white matter fibres is a bundle of microscopic straws. Each axon is a tube about one micrometre in
diameter, wrapped in a myelin sheath. Water moves easily along the axis, and bumps into the
membranes as soon as it heads across. Diffusion is said to be anisotropic {cite:p}`pierpaoli1996`.
This chapter describes this anisotropy with a single object, the diffusion tensor, doing every
calculation, and derives two maps from it, the mean diffusivity and the fractional anisotropy.

(sec-tn-modele-en)=
## Signal modelling

### Two diffusivities for a bundle of fibres

A bundle of parallel fibres is described by two numbers, the diffusivity $\lambda_\parallel$ along
the fibres and the diffusivity $\lambda_\perp$ across them. In the corpus callosum, we find
$\lambda_\parallel \approx 1.7$ and $\lambda_\perp \approx 0.3$, in $10^{-3}$ mm²/s.

The sequence only measures the displacement along the gradient (equation
{eq}`eq-sq-dephasage-en`). It behaves like a police speed radar, which only measures the speed in its
own direction. A car driving across its beam goes unnoticed. Let us compute what this radar
measures when the gradient makes an angle $\theta$ with the fibres.

1. We split the displacement of a molecule into a part $\Delta u$ along the fibres and a part
   $\Delta v$ across them, in the plane that contains the gradient. Both are independent, with zero
   mean, and according to Einstein's law (equation {eq}`eq-sg-einstein-en`)
   $\langle\Delta u^2\rangle = 2\lambda_\parallel t$ and $\langle\Delta v^2\rangle = 2\lambda_\perp t$.
2. The gradient only sees the projection of the displacement on its direction,

   $$
   \Delta x = \Delta u\cos\theta + \Delta v\sin\theta .
   $$

3. We square it,

   $$
   \Delta x^2 = \Delta u^2\cos^2\theta + 2\,\Delta u\,\Delta v\,\cos\theta\sin\theta + \Delta v^2\sin^2\theta .
   $$

4. We take the average. The cross product $\Delta u\,\Delta v$ vanishes, since the two
   displacements are independent, like the steps of the walker in chapter 2. What remains is

   $$
   \langle\Delta x^2\rangle = 2\lambda_\parallel t\cos^2\theta + 2\lambda_\perp t\sin^2\theta .
   $$

5. This is again an Einstein law, $\langle\Delta x^2\rangle = 2\,\text{ADC}\,t$, with the
   coefficient

```{math}
:label: eq-tn-adc-dir-en
\text{ADC}(\theta) = \lambda_\parallel \cos^2\theta + \lambda_\perp \sin^2\theta
```

For the corpus callosum, we find $\text{ADC} = 1.7$ with a gradient parallel to the fibres
($\cos^2 0 = 1$), $0.3$ with a perpendicular gradient ($\sin^2 90° = 1$), and
$(1.7 + 0.3)/2 = 1.0$ at 45°, where $\cos^2\theta = \sin^2\theta = 1/2$. At $b = 1000$ s/mm²,
$e^{-1.7} = 0.18$, $e^{-0.3} = 0.74$ and $e^{-1.0} = 0.37$ of the signal remain.

:::{iframe} /figures/tenseur.html#lang=en
:label: fig-tn-tenseur-en
:class: fig-tenseur
:width: 100%
:title: The diffusion tensor of a voxel
:placeholder: ../img/placeholders/tenseur-en.png

A voxel whose fibres are aligned with $x$. On the left, the diffusion ellipsoid, the gradient arrow
and, in red, the ADC measured for each direction of the plane. On the right, the signal as a
function of the angle between the gradient and the fibres.
*Source: interactive figure `figures/tenseur.html`.*
:::

In @fig-tn-tenseur-en, turn the gradient from 0 to 90° for the corpus callosum, at
$b = 1000$ s/mm². The signal goes from 0.18 to 0.74, a factor of four, following the curve of
equation {eq}`eq-tn-adc-dir-en`. With the CSF, the curve is perfectly flat, since
$\lambda_\parallel = \lambda_\perp$ and $\cos^2\theta + \sin^2\theta = 1$.

### The tensor

In an arbitrary voxel, the direction of the fibres is not known in advance. We therefore start again
from the axes of the scanner, $x$, $y$ and $z$, and redo the same calculation for a gradient of
arbitrary direction $\hat{\mathbf{g}} = (g_x, g_y, g_z)$, of length 1.

1. The displacement of a molecule has three components, $\Delta x$, $\Delta y$ and $\Delta z$. The
   gradient only sees its projection, $g_x\,\Delta x + g_y\,\Delta y + g_z\,\Delta z$.
2. We square it and take the average. We get the three squares, and this time three cross
   products,

   $$
   \begin{aligned}
   &\big\langle (g_x\Delta x + g_y\Delta y + g_z\Delta z)^2 \big\rangle \\
   &\quad = g_x^2\langle\Delta x^2\rangle + g_y^2\langle\Delta y^2\rangle + g_z^2\langle\Delta z^2\rangle \\
   &\qquad + 2g_xg_y\langle\Delta x\Delta y\rangle + 2g_xg_z\langle\Delta x\Delta z\rangle + 2g_yg_z\langle\Delta y\Delta z\rangle .
   \end{aligned}
   $$

3. The cross products no longer vanish. If the fibres run diagonally between $x$ and $y$, a molecule
   that runs along the fibres moves along $x$ and along $y$ at the same time. The two displacements
   go together, and their product is positive on average.
4. We divide each average by $2t$, as in Einstein's law. We set
   $D_{xx} = \langle\Delta x^2\rangle/2t$, $D_{xy} = \langle\Delta x\,\Delta y\rangle/2t$, and so
   on. We arrange these six numbers in a symmetric table, the diffusion tensor, introduced in MRI by
   Basser in the early 1990s {cite:p}`basser1994`,

```{math}
:label: eq-tn-tenseur-en
\mathbf{D} = \begin{pmatrix} D_{xx} & D_{xy} & D_{xz} \\ D_{xy} & D_{yy} & D_{yz} \\ D_{xz} & D_{yz} & D_{zz} \end{pmatrix}
```

The tensor is therefore nothing but the table of the variances and covariances of the
displacements, divided by $2t$. The ADC measured in the direction $\hat{\mathbf{g}}$ follows from
it, and the signal with it,

```{math}
:label: eq-tn-signal-en
\begin{gathered}
\boxed{\;S = S_0\; e^{-b\;\hat{\mathbf{g}}^{T}\mathbf{D}\,\hat{\mathbf{g}}}\;} \\[6pt]
\begin{aligned}
\hat{\mathbf{g}}^{T}\mathbf{D}\,\hat{\mathbf{g}} &= D_{xx}g_x^2 + D_{yy}g_y^2 + D_{zz}g_z^2 \\
&\quad + 2D_{xy}g_xg_y + 2D_{xz}g_xg_z + 2D_{yz}g_yg_z
\end{aligned}
\end{gathered}
```

$D_{xx}$ is nothing but the ADC measured with a gradient along $x$. The off-diagonal terms tell
whether the displacements along two axes go together.

Let us check two cases. If the fibres are aligned with $x$, $D_{xx} = \lambda_\parallel$,
$D_{yy} = D_{zz} = \lambda_\perp$, and the covariances are zero. With a gradient
$\hat{\mathbf{g}} = (\cos\theta, \sin\theta, 0)$, equation {eq}`eq-tn-signal-en` gives
$\lambda_\parallel\cos^2\theta + \lambda_\perp\sin^2\theta$, and we recover equation
{eq}`eq-tn-adc-dir-en`.

Now let us turn the same fibres by 45° in the $(x, y)$ plane. The displacement along the fibres,
$\Delta u$, and the one across them, $\Delta v$, project onto the axes of the scanner,
$\Delta x = (\Delta u - \Delta v)/\sqrt2$ and $\Delta y = (\Delta u + \Delta v)/\sqrt2$. We compute
the averages, remembering that $\langle\Delta u\,\Delta v\rangle = 0$,

$$
\begin{aligned}
D_{xx} &= \frac{\langle\Delta x^2\rangle}{2t} = \frac{\langle\Delta u^2\rangle + \langle\Delta v^2\rangle}{2 \times 2t} = \frac{\lambda_\parallel + \lambda_\perp}{2} = \frac{1.7 + 0.3}{2} = 1.0 \\
D_{yy} &= \frac{\langle\Delta y^2\rangle}{2t} = \frac{\lambda_\parallel + \lambda_\perp}{2} = 1.0 \\
D_{xy} &= \frac{\langle\Delta x\,\Delta y\rangle}{2t} = \frac{\langle\Delta u^2\rangle - \langle\Delta v^2\rangle}{2 \times 2t} = \frac{\lambda_\parallel - \lambda_\perp}{2} = \frac{1.7 - 0.3}{2} = 0.7
\end{aligned}
$$

Along $x$ as along $y$, the ADC is 1.0, and nothing of the anisotropy shows. It lies entirely in the
covariance $D_{xy} = 0.7$, which says that the displacements along $x$ and along $y$ go together.

Every symmetric tensor has three perpendicular directions, its principal axes, in which the
covariances are zero. For a bundle, they are the direction of the fibres and two directions across
it. The diffusivities along these axes are the eigenvalues $\lambda_1 \ge \lambda_2 \ge \lambda_3$.
The direction associated with $\lambda_1$, where water diffuses fastest, is taken as the direction
of the fibres. To picture it all, put a drop of ink on a sheet of paper, and it spreads into a
circle. Put it on a piece of fabric, and it stretches along the threads. The diffusion ellipsoid is
the shape of this stain after a given time, with semi-axes proportional to $\sqrt{\lambda_i}$. It is
the blue surface of @fig-tn-tenseur-en, round in the CSF and elongated like a cigar in a bundle of
fibres.

### Two numbers that do not depend on the orientation

The six elements of the tensor change when the patient turns their head in the scanner, as we have
just seen by turning the fibres by 45°. To sum up the tensor, we therefore use two quantities that
do not change, the size of the stain and its shape.

```{math}
:label: eq-tn-md-en
\text{MD} = \frac{\lambda_1 + \lambda_2 + \lambda_3}{3} = \frac{D_{xx} + D_{yy} + D_{zz}}{3}
```

```{math}
:label: eq-tn-fa-en
\text{FA} = \sqrt{\frac{3}{2}}\;
\frac{\sqrt{(\lambda_1 - \text{MD})^2 + (\lambda_2 - \text{MD})^2 + (\lambda_3 - \text{MD})^2}}
{\sqrt{\lambda_1^2 + \lambda_2^2 + \lambda_3^2}}
```

The mean diffusivity MD measures the size of the stain. It is the ADC averaged over all directions.
The second equality of equation {eq}`eq-tn-md-en` can be proved in one line. The sum
$D_{xx} + D_{yy} + D_{zz}$ equals $\langle\Delta x^2 + \Delta y^2 + \Delta z^2\rangle/2t$, the
squared distance travelled, divided by $2t$. A distance does not depend on the axes used to measure
it. It can therefore be computed in the axes of the fibres, where it equals
$\lambda_1 + \lambda_2 + \lambda_3$. In the example of the fibres at 45°,
$1.0 + 1.0 + 0.3 = 2.3 = 1.7 + 0.3 + 0.3$. Three perpendicular directions are therefore enough to
obtain the MD, and this is how clinical protocols produce an ADC map that does not depend on the
orientation of the fibres.

The fractional anisotropy FA measures the shape of the stain. It is the spread of the three
eigenvalues around their mean, relative to their size, and the factor $\sqrt{3/2}$ makes it range
from 0 for a sphere to 1 for an infinitely thin needle. Let us do the calculation for the corpus
callosum. We first compute MD, then the deviations from MD, $1.7 - 0.77 = 0.93$ for the first
eigenvalue and $0.3 - 0.77 = -0.47$ for the other two. We add their squares, then those of the
eigenvalues, and put it together,

$$
\begin{aligned}
\text{MD} &= (1.7 + 0.3 + 0.3)/3 = 0.77 \\
\textstyle\sum_i (\lambda_i - \text{MD})^2 &= 0.93^2 + 0.47^2 + 0.47^2 = 0.87 + 0.22 + 0.22 = 1.31 \\
\textstyle\sum_i \lambda_i^2 &= 1.7^2 + 0.3^2 + 0.3^2 = 2.89 + 0.09 + 0.09 = 3.07 \\
\text{FA} &= \sqrt{1.5 \times 1.31 / 3.07} = \sqrt{0.64} = 0.80
\end{aligned}
$$

The same calculation gives the other rows of the table.

| Tissue | $\lambda_1$, $\lambda_2$, $\lambda_3$ | MD | FA |
|---|---|---|---|
| CSF | 3.0 · 3.0 · 3.0 | 3.0 | 0 |
| Grey matter | 0.9 · 0.8 · 0.8 | 0.83 | 0.07 |
| Corpus callosum | 1.7 · 0.3 · 0.3 | 0.77 | 0.80 |

Grey matter and the corpus callosum have almost the same mean diffusivity. This is why the healthy
brain shows so little contrast on an ADC map. Their FAs, on the other hand, differ by a factor of
ten. The stain has the same size, but not at all the same shape.

(sec-tn-ajustement-en)=
## Data fitting

### Six directions at least

The tensor has six unknowns, to which $S_0$ is added. At least one image at $b = 0$ and six
diffusion images are therefore needed, in six directions that do not all lie in the same plane.
Each image gives an ADC through equation {eq}`eq-sg-adc2-en`, and each ADC gives an equation of the
form {eq}`eq-tn-signal-en`. It is a bit like guessing the shape of a hidden object by measuring how
far it spreads in a few directions. A single measurement says nothing about the shape, and enough
well-chosen ones are needed.

A classic choice uses the six directions that join the centre of a cube to the middle of its
edges, $(1, \pm1, 0)/\sqrt2$, $(1, 0, \pm1)/\sqrt2$ and $(0, 1, \pm1)/\sqrt2$, numbered from 1 to 6
in this order. We write $A_k$ for the ADC measured in direction $k$, and solve in four steps.

1. For directions 1 and 2, $g_x^2 = g_y^2 = 1/2$, $g_z = 0$ and $g_xg_y = \pm 1/2$. Equation
   {eq}`eq-tn-signal-en` gives

   $$
   A_1 = \tfrac12(D_{xx} + D_{yy}) + D_{xy}, \qquad A_2 = \tfrac12(D_{xx} + D_{yy}) - D_{xy} .
   $$

2. Their difference gives the covariance, $A_1 - A_2 = 2D_{xy}$, and their sum
   $s_{xy} = A_1 + A_2 = D_{xx} + D_{yy}$.
3. The pairs (3, 4) and (5, 6) likewise give $D_{xz}$ and $s_{xz} = D_{xx} + D_{zz}$, then $D_{yz}$
   and $s_{yz} = D_{yy} + D_{zz}$.
4. Three sums remain for three unknowns. To isolate $D_{xx}$, we add the two sums that contain it
   and subtract the third,

   $$
   \begin{aligned}
   s_{xy} + s_{xz} - s_{yz} &= (D_{xx} + D_{yy}) + (D_{xx} + D_{zz}) - (D_{yy} + D_{zz}) \\
   &= 2D_{xx} .
   \end{aligned}
   $$

   We do the same for $D_{yy}$ and $D_{zz}$.

```{math}
:label: eq-tn-six-en
\begin{aligned}
D_{xy} &= \tfrac12(A_1 - A_2), & D_{xx} &= \tfrac12(s_{xy} + s_{xz} - s_{yz}) \\
D_{xz} &= \tfrac12(A_3 - A_4), & D_{yy} &= \tfrac12(s_{xy} + s_{yz} - s_{xz}) \\
D_{yz} &= \tfrac12(A_5 - A_6), & D_{zz} &= \tfrac12(s_{xz} + s_{yz} - s_{xy})
\end{aligned}
```

Adding the last three formulas, we find $\text{MD} = (A_1 + \dots + A_6)/6$. The mean diffusivity
is simply the average of the six ADCs.

Let us apply these formulas to the fibres of the corpus callosum, first aligned with $x$. Directions
1 to 4 all make 45° with the fibres and give $A = 1.0$. Directions 5 and 6 are perpendicular to
them and give $A = 0.3$. The three differences are zero, so are the covariances. The sums are
$s_{xy} = 2.0$, $s_{xz} = 2.0$ and $s_{yz} = 0.6$, hence
$D_{xx} = \tfrac12(2.0 + 2.0 - 0.6) = 1.7$ and $D_{yy} = D_{zz} = \tfrac12(2.0 + 0.6 - 2.0) = 0.3$.
We indeed recover the bundle.

Now let us turn the fibres by 45° in the $(x, y)$ plane. Direction 1 is parallel to the fibres,
$A_1 = 1.7$, and direction 2 perpendicular, $A_2 = 0.3$. Directions 3 to 6 make 60° with the fibres,
since the dot product of $(1, 1, 0)/\sqrt2$ and $(1, 0, 1)/\sqrt2$ is $1/2 = \cos 60°$. They give
$A = 1.7 \times 0.25 + 0.3 \times 0.75 = 0.65$. The formulas give
$D_{xy} = \tfrac12(1.7 - 0.3) = 0.7$, then $s_{xy} = 2.0$ and $s_{xz} = s_{yz} = 1.3$, hence
$D_{xx} = D_{yy} = 1.0$ and $D_{zz} = 0.3$. This is exactly the tensor computed above from the
displacements.

Three directions are not enough. Along $x$, $y$ and $z$, the fibres turned by 45° give 1.0, 1.0
and 0.3. A crossing of two bundles, half along $x$, half along $y$, gives exactly the same three
numbers, since $(1.7 + 0.3)/2 = 1.0$ along $x$ as along $y$. Both voxels have the same MD, 0.77, but
one contains a very ordered bundle and the other two crossing bundles. Direction 1 tells them apart,
since it gives 1.7 for the diagonal bundle and 1.0 for the crossing. In practice, about thirty
directions are rather acquired and the tensor is fitted by least squares, which reduces the noise
([appendix C](#sec-f-intro-en)). The eigenvalues of each voxel are then computed, then MD and FA.

:::{iframe} /figures/croisement-fibres.html#lang=en
:label: fig-tn-croisement-en
:class: fig-croisement-fibres
:width: 100%
:title: One bundle or two?
:placeholder: ../img/placeholders/croisement-fibres-en.png

Two voxels seen almost from above. On the left, a single bundle turned by 45° in the $(x, y)$ plane,
whose stain is a tilted cigar. On the right, two bundles crossing at a right angle, whose average
tensor is a flat cake. The red curve is the ADC measured in each direction of the plane, and the
black dots the directions measured by the scanner. At the bottom, the ADCs of the two voxels side by
side, with the direction chosen by the slider last.
*Source: interactive figure `figures/croisement-fibres.html`.*
:::

@fig-tn-croisement-en shows this trap. With "x, y and z", the bars of the two voxels are identical
pair by pair, and the computed FA is 0.48 for both, whereas that of the bundle is actually 0.80.
Turn the gradient towards 45°, and the bundle gives 1.70 while the crossing gives 1.00. With "the six
directions", directions 1 and 2 tell the two voxels apart, and each one gets back its true FA.

### The maps

@fig-tn-fantome-en shows the three maps produced by diffusion tensor imaging (DTI). On the MD map,
the ring is almost invisible, whereas the diffusion images showed it with strong contrast. The
variations related to direction have disappeared. On the FA map, all the fibres are white whatever
their orientation, including the two patches perpendicular to the image. On the colour map, the
colour encodes the main direction, red for left-right, green for up-down in the image, blue for the
perpendicular direction, and the brightness equals the FA. The ring thus goes from red to green as
it goes around. In a real brain, this convention makes the corpus callosum appear red, the bundles
that connect the front and the back green, and those that go down towards the spinal cord blue.

(sec-tn-pieges-en)=
## Benefits and pitfalls

The tensor sums up all Gaussian diffusion in six numbers per voxel. Its two maps, MD and FA, do not
depend on how the patient is positioned in the scanner, and the main direction makes it possible to
follow fibre bundles from one voxel to the next. But

- **noise inflates the FA**. Measure a circle with a ruler that shakes, and you will always find a
  diameter a little larger in one direction than in the other. The circle will look oval, never
  rounder than a circle. In @fig-tn-fantome-en, lower the signal-to-noise ratio to 10. The FA of
  grey matter, which is 0.07 in reality, then exceeds 0.5. Since the FA cannot be negative, the
  error always goes the same way. It is a bias, a cousin of the noise floor of
  [chapter 2](#sec-sg-ajustement-en) ([appendix C](#sec-f-bruit-en));
- **a voxel contains thousands of axons**. Two crossed bundles of straws look, from afar, like a
  flat cake. For the crossing of the previous section, the average tensor has eigenvalues 1.0, 1.0
  and 0.3, and its FA is 0.48, against 0.80 for each bundle taken alone (@fig-tn-croisement-en). A
  low FA therefore does not necessarily mean damaged fibres;
- **three directions give the MD, but not the FA**, nor the direction of the fibres;
- **the tensor assumes that the displacements follow a Gaussian**. This is only an approximation in
  tissues, where membranes hinder diffusion ([chapter 4](#sec-r-compartiments-en)).

## Summary

| What we write | What it means |
|---|---|
| $\text{ADC}(\theta) = \lambda_\parallel\cos^2\theta + \lambda_\perp\sin^2\theta$ | the gradient only sees the projection of the displacement |
| $\text{ADC} = \hat{\mathbf{g}}^T\mathbf{D}\,\hat{\mathbf{g}}$ | six numbers describe diffusion in every direction |
| $\text{MD} = (\lambda_1 + \lambda_2 + \lambda_3)/3$ | the size of the stain, three directions are enough |
| FA, from 0 to 1 | its shape, round or elongated, at least six directions are needed |

The tensor is the table of the variances and covariances of the displacements. Its covariances
carry the direction of the fibres, and it is for them that more than three directions are needed.

## Exercise

**Exercise 3 — Finding the fibres**

A white matter voxel contains a bundle of fibres in the plane of the image, in an unknown direction.
You can measure the ADC in the direction of your choice.

a. A gradient along $x$ and a gradient along $y$ give the same ADC. Before touching @fig-tn-ex-en,
say what you can conclude from it.

b. Measure in other directions and find the direction of the fibres.

c. Along $z$, the ADC is 0.40. Compute the FA of the voxel with equation {eq}`eq-tn-fa-en`.

:::{iframe} /figures/ex-directions-tenseur.html#lang=en
:label: fig-tn-ex-en
:class: fig-ex-directions-tenseur
:width: 100%
:title: Finding the fibres
:placeholder: ../img/placeholders/ex-directions-tenseur-en.png

Exercise 3. On the left, the voxel seen from above, with the gradient arrow. Each measurement adds a
point at the distance ADC from the centre, in the direction of the gradient. On the right, the same
measurements as a function of the angle. The fibres and the true curve only appear once the
direction has been found. "New voxel" draws another case for practice.
*Source: interactive figure `figures/ex-directions-tenseur.html`.*
:::

:::{dropdown} Solution
a. You cannot conclude that the tissue is isotropic. If the fibres make an angle $\theta_0$ with $x$, equation
{eq}`eq-tn-adc-dir-en` gives
$\text{ADC}_x = \lambda_\parallel\cos^2\theta_0 + \lambda_\perp\sin^2\theta_0$ and
$\text{ADC}_y = \lambda_\parallel\sin^2\theta_0 + \lambda_\perp\cos^2\theta_0$. Their difference is
$(\lambda_\parallel - \lambda_\perp)(\cos^2\theta_0 - \sin^2\theta_0)$. It is zero if the tissue is
isotropic, but also if $\cos^2\theta_0 = \sin^2\theta_0$, that is for fibres at 45° or at 135°.
Both ADCs then equal $(\lambda_\parallel + \lambda_\perp)/2$, here 0.95.

b. We measure along the two diagonals. At 45°, the ADC is 0.40, and at 135°, it is 1.50. The fibres
are in the direction where water diffuses fastest, at 135°.

c. The eigenvalues are 1.50, 0.40 and 0.40, so $\text{MD} = 2.30/3 = 0.77$. The deviations from MD
are $0.733$, $-0.367$ and $-0.367$, and the sum of their squares is
$0.538 + 0.134 + 0.134 = 0.807$. The sum of the squares of the eigenvalues is
$2.25 + 0.16 + 0.16 = 2.57$. We find
$\text{FA} = \sqrt{1.5 \times 0.807 / 2.57} = \sqrt{0.471} = 0.69$. With only $x$, $y$ and $z$, we
would have taken 0.95, 0.95 and 0.40 for the eigenvalues. We would have found the right MD,
$(0.95 + 0.95 + 0.40)/3 = 0.77$, but an FA of only 0.39.
:::
