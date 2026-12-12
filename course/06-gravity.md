# Part VI. General relativity

The metric determines causal structure. Stress–energy sources its dynamics.

## Free fall and the metric

### Newtonian gravity
- id: gg.newton
- kind: experiment
- rests on: tv.H

In the Newtonian limit, mass density sources a scalar potential that determines the acceleration of freely falling bodies.

```math
\nabla^2\Phi = 4\pi G\,\rho, \qquad \ddot{\vec x} = -\nabla\Phi
```

### Universality of free fall
- id: gg.uni
- kind: experiment
- rests on: gg.newton

At a given event and velocity, freely falling test bodies have the same acceleration irrespective of composition.

### Equivalence principle
- id: gg.equiv
- kind: postulate
- rests on: gg.uni, sr.lorentz

Local nongravitational physics in a freely falling frame obeys special relativity.

### Spacetime metric
- id: gg.metric
- kind: postulate
- rests on: gg.equiv, sr.lorentz, sr.proper

One Lorentzian metric determines proper times, spatial distances and causal cones for all matter.

```math
ds^2=g_{\mu\nu}\,dx^\mu dx^\nu,\qquad d\tau=\sqrt{-ds^2}/c\quad(ds^2<0)
```

### Diffeomorphism invariance
- id: gg.cov
- kind: requirement
- rests on: gg.metric

The action is invariant under simultaneous diffeomorphisms of all dynamical fields that preserve the boundary conditions.

## Connection and curvature

### Levi-Civita connection
- id: gg.nabla
- kind: definition
- rests on: gg.metric, gg.cov

The metric determines a unique torsion-free, metric-compatible connection for parallel transport and covariant differentiation.

```math
\nabla_\rho g_{\mu\nu}=0,\qquad \Gamma^\rho_{\mu\nu}=\tfrac12 g^{\rho\sigma}(\partial_\mu g_{\nu\sigma}+\partial_\nu g_{\mu\sigma}-\partial_\sigma g_{\mu\nu})
```

### Geodesic motion
- id: gg.geodesic
- kind: consequence
- rests on: gg.nabla, sr.action, lg.el

Massive free particles follow timelike geodesics of stationary proper time. Vacuum light rays follow null geodesics in geometric optics.

```math
\frac{d^2 x^\mu}{d\lambda^2}+\Gamma^\mu_{\nu\rho}\frac{dx^\nu}{d\lambda}\frac{dx^\rho}{d\lambda}=0
```

### Weak-field limit
- id: gg.limit
- kind: consequence
- rests on: gg.geodesic, gg.newton

In a weak static field, the same metric component fixes gravitational time dilation and the acceleration of slow test bodies.

```math
g_{00}\simeq-(1+2\Phi/c^2),\qquad \frac{d\tau_{\rm static}}{dt}\simeq1+\frac{\Phi}{c^2},\qquad \ddot{\mathbf x}\simeq-\nabla\Phi
```

### Curvature and geodesic deviation
- id: gg.curv
- kind: definition
- rests on: gg.nabla, gg.geodesic

The curvature of the connection governs tidal acceleration between neighbouring geodesics with tangent u and separation ξ.

```math
[\nabla_\mu,\nabla_\nu]V^\rho=R^\rho{}_{\sigma\mu\nu}V^\sigma,\qquad \frac{D^2\xi^\mu}{d\tau^2}=-R^\mu{}_{\nu\lambda\sigma}u^\nu\xi^\lambda u^\sigma
```

### Contracted Bianchi identity
- id: gg.bianchi
- kind: consequence
- rests on: gg.curv

The contracted Bianchi identity makes the Einstein tensor divergence-free for every metric.

```math
G_{\mu\nu}=R_{\mu\nu}-\tfrac12 Rg_{\mu\nu},\qquad \nabla^\mu G_{\mu\nu}=0
```

## Matter on a fixed geometry

### Stress–energy as metric response
- id: ge.T
- kind: definition
- rests on: gg.metric, gg.nabla, cf.T

The metric variation of the matter action defines the symmetric stress–energy tensor.

```math
\delta S_{\text{matter}} = \frac12\int T^{\mu\nu}\,\delta g_{\mu\nu}\,\sqrt{-g}\;d^3x\,dt
```

### Local conservation of stress–energy
- id: ge.cons
- kind: consequence
- rests on: ge.T, gg.cov, gg.nabla, cf.identity

Diffeomorphism invariance of the matter action implies covariant stress–energy conservation on solutions of the matter equations.

```math
\nabla_\mu T^{\mu\nu}=0
```

### Killing symmetries and conserved currents
- id: ge.killing
- kind: consequence
- rests on: ge.cons, gg.nabla, cf.noether

Each Killing vector defines a conserved current. A normalized timelike Killing vector defines matter energy, conserved in the absence of boundary flux.

```math
\nabla_{(\mu}\xi_{\nu)}=0\quad\Longrightarrow\quad \nabla_\mu(T^{\mu\nu}\xi_\nu)=0
```

### Covariant symplectic form
- id: ge.symp
- sources: [Scalar fields on curved spacetime](https://arxiv.org/abs/1412.5945)
- kind: consequence
- rests on: cf.symp, gg.nabla, gg.metric

The symplectic pairing of real Klein–Gordon solutions of equal mass is independent of the Cauchy surface when boundary flux vanishes.

```math
\Omega_\Sigma(u,v)=\int_\Sigma n_\mu(u\nabla^\mu v-v\nabla^\mu u)\,d\Sigma
```

## Gravitational dynamics

### Einstein–Hilbert action
- id: ge.action
- kind: postulate
- rests on: gg.curv, gg.cov, cf.local

In four dimensions the local diffeomorphism-invariant metric action through two derivatives has two independent bulk terms.

```math
S=\frac{1}{2\kappa}\int(R-2\Lambda)\sqrt{-g}\,d^3x\,dt+S_{\mathrm{matter}}
```

### Einstein’s equations
- id: ge.eq
- kind: consequence
- rests on: ge.action, ge.T, cf.el, gg.bianchi

Stationarity of the total action under metric variations gives the gravitational field equations.

```math
G_{\mu\nu}+\Lambda g_{\mu\nu}=\kappa T_{\mu\nu}
```

### Consistency of the source
- id: ge.bianchi
- kind: consequence
- rests on: ge.eq, ge.cons, cf.identity, gg.bianchi

The contracted Bianchi identity requires the same conservation law for the gravitational source that follows independently from matter dynamics.

### Constraints and boundary charges
- id: ge.null
- sources: [Covariant phase space with boundaries](https://arxiv.org/abs/1906.08616)
- kind: consequence
- rests on: ge.action, ge.bianchi, lg.null, cf.symp

Diffeomorphisms generated by compactly supported constraints are null directions of the restricted symplectic form. Boundary symmetries can carry charges.

### Gravitational coupling
- id: ge.newton
- kind: consequence
- rests on: ge.eq, gg.limit

Matching the weak, static, nonrelativistic limit to the Poisson equation fixes the gravitational coupling.

```math
\kappa=\frac{8\pi G}{c^4}
```

### Vacuum energy and the cosmological constant
- id: ge.lambda
- kind: consequence
- rests on: ge.eq, ge.newton

A constant vacuum energy density is gravitationally equivalent to a cosmological constant.

```math
T^{\text{vac}}_{\mu\nu} = -\rho_\Lambda c^2\,g_{\mu\nu}, \qquad \rho_\Lambda c^2 = \frac{\Lambda c^4}{8\pi G}, \qquad p_\Lambda = -\rho_\Lambda c^2
```

## Gravitational waves and black holes

### Gravitational radiation
- id: ge.waves
- kind: consequence
- rests on: ge.eq, gg.curv

Linearized vacuum gravity on Minkowski spacetime has two transverse, traceless radiative polarizations propagating at light speed.

```math
\Box h^{\mathrm{TT}}_{ij}=0,\qquad \partial_i h^{\mathrm{TT}}_{ij}=0,\qquad h^{\mathrm{TT}}_{ii}=0
```

### Schwarzschild geometry
- id: ge.schw
- kind: consequence
- rests on: ge.newton

For vanishing cosmological constant, spherical symmetry fixes the vacuum metric locally up to a mass parameter.

```math
ds^2=-f c^2dt^2+f^{-1}dr^2+r^2d\Omega^2,\qquad f=1-\frac{r_s}{r},\qquad r_s=\frac{2GM}{c^2}
```

### Event horizon
- id: ge.horizon
- kind: consequence
- rests on: ge.schw, sr.causal, gg.curv

The future Schwarzschild horizon is a regular null surface bounding the region from which no causal signal reaches future null infinity.

### Black hole uniqueness
- id: ge.nohair
- kind: consequence
- rests on: ge.horizon, eg.src

The stationary black hole uniqueness theorems of four-dimensional Einstein–Maxwell theory fix the exterior by mass, angular momentum and charges under their regularity and boundary assumptions.
