---
title: Appendix F — Computing the Tensor with Many Directions
short_title: F. Computing the tensor
description: Complements to chapter 3. Least-squares fit of the tensor with more than six directions, computing the mean diffusivity and the anisotropy without diagonalising, the main direction, and why noise inflates the FA.
numbering:
  heading_2: true
  figure:
    enumerator: "F.%s"
  equation:
    enumerator: "F.%s"
---

(sec-f-intro-en)=
[Chapter 3](#sec-tn-ajustement-en) computed the tensor from six directions, solving the equations by
hand. Scanners do it differently. They acquire about thirty directions, fit the tensor by least
squares, then compute the mean diffusivity, the anisotropy and the main direction without going
through the eigenvalues. This appendix details these calculations, and explains why noise inflates
the FA. All that is needed is the matrix product and the eigenvalues of a symmetric matrix.

(sec-f-moindres-carres-en)=
## More than six directions

Each direction $\hat{\mathbf{g}}_k$ gives an ADC, $A_k = \ln(S_0/S_k)/b$, and hence a linear
equation between the six unknowns (equation {eq}`eq-tn-signal-en`),

$$
A_k = g_x^2 D_{xx} + g_y^2 D_{yy} + g_z^2 D_{zz} + 2g_xg_y D_{xy} + 2g_xg_z D_{xz} + 2g_yg_z D_{yz}.
$$

With $N > 6$ directions, there are more equations than unknowns. We write them in matrix form,

$$
\mathbf{y} = \mathbf{B}\,\mathbf{d}, \qquad
\mathbf{d} = (D_{xx}, D_{yy}, D_{zz}, D_{xy}, D_{xz}, D_{yz})^{T},
$$

where $\mathbf{y}$ contains the $N$ values $\ln(S_0/S_k)$, and where row $k$ of $\mathbf{B}$ is
$b\,(g_x^2,\ g_y^2,\ g_z^2,\ 2g_xg_y,\ 2g_xg_z,\ 2g_yg_z)$. The least-squares solution is

```{math}
:label: eq-f-moindres-carres-en
\hat{\mathbf{d}} = (\mathbf{B}^{T}\mathbf{B})^{-1}\,\mathbf{B}^{T}\,\mathbf{y}
```

This is the generalisation to six parameters of the straight line fitted in
[chapter 2](#sec-sg-ajustement-en). The matrix $(\mathbf{B}^T\mathbf{B})^{-1}\mathbf{B}^T$ only
depends on the protocol, and is computed once for the whole image. With directions spread uniformly
over the sphere, the uncertainty on the tensor is the same whatever the orientation of the fibres
{cite:p}`jones1999`.

(sec-f-invariants-en)=
## MD and FA without diagonalising

The eigenvalues are used to define MD and FA. Yet these two quantities can be computed directly from
the elements of the tensor. Two quantities do not change when the axes are rotated, the trace of a
matrix and the sum of the squares of all its elements. Chapter 3 showed it for the trace, which is a
squared distance divided by $2t$. In the principal axes, the tensor is diagonal, with the
$\lambda_i$ on the diagonal. Therefore

$$
\lambda_1 + \lambda_2 + \lambda_3 = D_{xx} + D_{yy} + D_{zz},
$$

$$
\lambda_1^2 + \lambda_2^2 + \lambda_3^2 = D_{xx}^2 + D_{yy}^2 + D_{zz}^2 + 2\,(D_{xy}^2 + D_{xz}^2 + D_{yz}^2) = \lVert\mathbf{D}\rVert^2 .
$$

We then expand the numerator of the FA, equation {eq}`eq-tn-fa-en`. Since
$\sum\lambda_i = 3\,\text{MD}$,

$$
\sum_i (\lambda_i - \text{MD})^2 = \sum_i\lambda_i^2 - 2\,\text{MD}\sum_i\lambda_i + 3\,\text{MD}^2 = \lVert\mathbf{D}\rVert^2 - 3\,\text{MD}^2 ,
$$

and the FA can be written

```{math}
:label: eq-f-fa-en
\text{FA} = \sqrt{\frac{3}{2}\Big(1 - \frac{3\,\text{MD}^2}{\lVert\mathbf{D}\rVert^2}\Big)}
```

This is the formula used by @fig-tn-fantome-en. It also shows why the FA does not depend on the
orientation of the head, since it only contains quantities that do not change under rotation. With
the fibres of chapter 3 turned by 45°, $D_{xx} = D_{yy} = 1.0$, $D_{zz} = 0.3$ and $D_{xy} = 0.7$.
We find $\text{MD} = 0.77$ and $\lVert\mathbf{D}\rVert^2 = 1 + 1 + 0.09 + 2\times0.49 = 3.07$,
exactly as for the same fibres aligned with $x$, where
$\lVert\mathbf{D}\rVert^2 = 2.89 + 0.09 + 0.09 = 3.07$. The FA is 0.80 in both cases.

The main direction, on the other hand, requires finding the eigenvector associated with the largest
eigenvalue. The figure does it by iterations. An arbitrary vector is multiplied by $\mathbf{D}$,
brought back to a length of 1, and the process starts again. At each pass, the component along the
axis with the largest eigenvalue is amplified the most, and the vector aligns with this axis.

(sec-f-bruit-en)=
## Why noise inflates the FA

Suppose a perfectly isotropic tissue, of diffusivity $D$. The six measured ADCs equal $D$ plus
noise. According to equation {eq}`eq-tn-six-en`, the covariances $D_{xy}$, $D_{xz}$ and $D_{yz}$ are
then not zero. They each equal half the difference of two noises. The diagonal terms are not equal
either.

In equation {eq}`eq-f-fa-en`, $\lVert\mathbf{D}\rVert^2$ adds up the squares of all these errors. It
therefore always exceeds $3\,\text{MD}^2$, and the computed FA is strictly positive. The larger the
relative uncertainty on each ADC, the higher this artificial FA. This can be checked in
@fig-tn-fantome-en by lowering the signal-to-noise ratio. The FA of grey matter, which is 0.07 in
reality, increases.
