# Part VI. General relativity

Free fall reveals the metric, which determines causal structure. No geometry is given in advance: the metric has its own dynamics, sourced by stress–energy.

## Free fall and the metric

### Universality of free fall
- id: gg.uni
- kind: experiment
- rests on: sr.proper

The worldline of a freely falling test body is fixed by one event and the velocity there, whatever the body is made of.

### Equivalence principle
- id: gg.equiv
- kind: postulate
- rests on: gg.uni, sr.lorentz

At every event there is a freely falling frame in which nongravitational laws take their special-relativistic form, up to tidal effects that vanish as the region around the event shrinks.

### Spacetime metric
- id: gg.metric
- kind: consequence
- rests on: gg.equiv, sr.inv, sr.proper, sr.causal

The Minkowski intervals of the freely falling frames form one Lorentzian metric. It determines proper times, spatial distances and causal cones for all matter.

```math
ds^2=\eta_{ab}\,d\xi^a d\xi^b=g_{\mu\nu}\,dx^\mu dx^\nu,\qquad d\tau=\sqrt{-ds^2}/c\quad(ds^2<0)
```

### Causal horizons
- id: gg.past
- kind: definition
- rests on: gg.metric, sr.signal

Only events in the causal past of an observer’s worldline can influence the observer. The boundary of this region, if it has one, is a null surface made of light rays, the future horizon of the observer.

### Cauchy surfaces
- id: gg.cauchy
- kind: definition
- rests on: gg.metric, sr.signal, sl.info!

An instant of a curved spacetime is a Cauchy surface, a spacelike surface that every inextendible causal curve meets exactly once. The state of a closed system on one such surface determines its state on every other.

## Connection and curvature

### Levi-Civita connection
- id: gg.nabla
- kind: consequence
- rests on: gg.metric, gg.equiv, gt.local

Comparing vectors at neighbouring events requires a connection. Its components vanish at the origin of a freely falling frame, which selects the unique connection that is free of torsion and preserves the metric.

```math
\nabla_\rho g_{\mu\nu}=0,\qquad \Gamma^\rho_{\mu\nu}=\tfrac12 g^{\rho\sigma}(\partial_\mu g_{\nu\sigma}+\partial_\nu g_{\mu\sigma}-\partial_\sigma g_{\mu\nu})
```

### Local Lorentz frames
- id: gg.frame
- kind: consequence
- rests on: gg.nabla, gg.equiv, gt.local

An orthonormal frame can be chosen independently at every event. This freedom is a local Lorentz symmetry, and the Levi-Civita connection is its gauge field.

```math
g_{\mu\nu}=\eta_{ab}\,e^a{}_\mu e^b{}_\nu,\qquad \nabla_\mu V^a=\partial_\mu V^a+\omega_\mu{}^a{}_b\,V^b
```

### Spacetime curvature
- id: gg.curv
- kind: definition
- rests on: gg.nabla, eg.F

The commutator of covariant derivatives defines the curvature of spacetime, the field strength of the connection. It vanishes in a region exactly when the metric there can be brought to the Minkowski form.

```math
[\nabla_\mu,\nabla_\nu]V^\rho=R^\rho{}_{\sigma\mu\nu}V^\sigma,\qquad R_{\mu\nu}=R^\lambda{}_{\mu\lambda\nu},\qquad R=g^{\mu\nu}R_{\mu\nu}
```

### Contracted Bianchi identity
- id: gg.bianchi
- kind: consequence
- rests on: gg.curv

The contracted Bianchi identity makes the Einstein tensor divergence-free for every metric.

```math
G_{\mu\nu}=R_{\mu\nu}-\tfrac12 Rg_{\mu\nu},\qquad \nabla^\mu G_{\mu\nu}=0
```

### Geodesic motion
- id: gg.geodesic
- kind: consequence
- rests on: gg.nabla, gg.equiv, sr.p4, sr.action

In a freely falling frame the four-momentum of a free particle is constant, so it is parallel transported along the worldline. The worldline is a geodesic: timelike, with stationary proper time, for a massive particle and null for a massless one.

```math
p^\nu\nabla_\nu p^\mu=0\quad\Longleftrightarrow\quad\frac{d^2 x^\mu}{d\lambda^2}+\Gamma^\mu_{\nu\rho}\frac{dx^\nu}{d\lambda}\frac{dx^\rho}{d\lambda}=0,\qquad p^\mu\propto\frac{dx^\mu}{d\lambda}
```

### Geodesic deviation
- id: gg.tidal
- kind: consequence
- rests on: gg.curv, gg.geodesic

Curvature is the tidal acceleration between neighbouring geodesics with tangent u and separation ξ.

```math
\frac{D^2\xi^\mu}{d\tau^2}=-R^\mu{}_{\nu\lambda\sigma}u^\nu\xi^\lambda u^\sigma
```

### Focusing of light rays
- id: gg.focus
- kind: consequence
- rests on: gg.tidal

The expansion θ of a bundle of light rays orthogonal to a surface is the relative growth rate of its cross-section along the affine tangent k. It falls through its own square and the shear σ, and through curvature wherever the last term is negative.

```math
\frac{d\theta}{d\lambda}=-\tfrac12\theta^2-\sigma_{\mu\nu}\sigma^{\mu\nu}-R_{\mu\nu}k^\mu k^\nu
```

## Matter in a gravitational field

### Coupling of matter to the metric
- id: gg.minimal
- kind: consequence
- rests on: gg.equiv, gg.nabla, cf.lorentz

The equivalence principle carries a matter action from special relativity to a general metric, up to explicit couplings to curvature.

```math
\eta_{\mu\nu}\to g_{\mu\nu},\quad\partial_\mu\to\nabla_\mu,\qquad S_{\rm matter}=\int\mathcal L(\phi,\nabla_\mu\phi,g_{\mu\nu})\sqrt{-g}\,d^3x\,dt
```

### Diffeomorphism invariance
- id: gg.cov
- kind: requirement
- rests on: gg.minimal

No geometric structure is given in advance. The action is invariant when a diffeomorphism that preserves the boundary conditions acts on the metric together with all other fields.

### Stress–energy as metric response
- id: ge.T
- kind: definition
- rests on: gg.minimal, cf.T

The stress–energy tensor is the response of the matter action to the metric. It is symmetric, and in flat spacetime it gives the same total four-momentum as the Noether currents.

```math
\delta S_{\text{matter}} = \frac12\int T^{\mu\nu}\,\delta g_{\mu\nu}\,\sqrt{-g}\;d^3x\,dt
```

### Local conservation of stress–energy
- id: ge.cons
- kind: consequence
- rests on: ge.T, gg.cov, cf.identity

Diffeomorphism invariance of the matter action implies covariant stress–energy conservation on solutions of the matter equations.

```math
\nabla_\mu T^{\mu\nu}=0
```

### Null energy condition
- id: ge.nec
- kind: consequence
- rests on: ge.T, cf.scalar, gt.ym

Canonical scalar fields and gauge fields have nonnegative energy density along every null direction k.

```math
T_{\mu\nu}k^\mu k^\nu\ge0\qquad(k_\mu k^\mu=0)
```

### Killing symmetries and conserved currents
- id: ge.killing
- kind: consequence
- rests on: ge.cons, gg.nabla

A Killing vector generates a symmetry of the metric. Contracted with stress–energy it gives a conserved current, the energy current if it is timelike.

```math
\nabla_{(\mu}\xi_{\nu)}=0\quad\Longrightarrow\quad \nabla_\mu(T^{\mu\nu}\xi_\nu)=0
```

### Covariant symplectic form
- id: ge.symp
- sources: [Scalar fields on curved spacetime](https://arxiv.org/abs/1412.5945)
- kind: consequence
- rests on: gg.minimal, gg.cauchy, cf.symp!, cf.scalar

On every spacetime two variations u and v of a solution define a conserved current. For a canonical scalar field its flux through a Cauchy surface, the symplectic form, is the same for every such surface when nothing crosses the boundary.

```math
\Omega_\Sigma(u,v)=\frac1c\int_\Sigma n_\mu(u\nabla^\mu v-v\nabla^\mu u)\,d\Sigma
```

## Dynamics of the metric

### Einstein–Hilbert action
- id: ge.action
- kind: consequence
- rests on: gg.curv, gg.cov, cf.order!, lg.total

Locality, diffeomorphism invariance and the lowest order in derivatives leave the action of the metric two bulk terms, with constants κ and Λ. A boundary term with the extrinsic curvature K makes its variation well defined when the metric is held fixed on the boundary.

```math
S=\frac{1}{2\kappa}\int(R-2\Lambda)\sqrt{-g}\,d^3x\,dt+\frac1\kappa\oint K\sqrt{|h|}\,d^2x\,dt+S_{\mathrm{matter}}
```

### Einstein’s equations
- id: ge.eq
- kind: consequence
- rests on: ge.action, ge.T, cf.el

Stationarity of the total action under metric variations gives the gravitational field equations.

```math
G_{\mu\nu}+\Lambda g_{\mu\nu}=\kappa T_{\mu\nu}
```

### Constraints on initial data
- id: ge.bianchi
- kind: consequence
- rests on: ge.eq, ge.cons, gg.bianchi, gg.cauchy

By the contracted Bianchi identity the components of Einstein’s equations normal to a Cauchy surface contain no second time derivatives. They constrain the initial data. Conservation of the source keeps them satisfied at all times.

```math
(G_{\mu\nu}+\Lambda g_{\mu\nu}-\kappa T_{\mu\nu})\,n^\nu\big|_\Sigma=0
```

### Gravitational constraints and energy
- id: ge.null
- sources: [Covariant phase space with boundaries](https://arxiv.org/abs/1906.08616)
- kind: consequence
- rests on: ge.bianchi, gg.cov, cf.bound

The constraints generate diffeomorphisms. Those that do not vanish at the boundary carry a charge. For time translation at flat infinity it is the total energy, gravity included.

```math
E=\frac1{2\kappa}\oint_{r\to\infty}(\partial_jg_{ij}-\partial_ig_{jj})\,dS_i
```

### Gravitational radiation
- id: ge.waves
- kind: consequence
- rests on: ge.null, ge.eq

The constraints and the freedom of coordinates leave linearized vacuum gravity on Minkowski spacetime with two independent polarizations, transverse and traceless, which propagate at the invariant speed.

```math
\Box h^{\mathrm{TT}}_{ij}=0,\qquad \partial_i h^{\mathrm{TT}}_{ij}=0,\qquad h^{\mathrm{TT}}_{ii}=0
```

## Gravitational coupling and vacuum energy

### Weak-field limit
- id: gg.limit
- kind: consequence
- rests on: gg.geodesic

In a weak static field the time component of the metric defines a potential Φ. It fixes both the rate of clocks at rest and the acceleration of slow test bodies.

```math
g_{00}\simeq-(1+2\Phi/c^2),\qquad \frac{d\tau_{\rm static}}{dt}\simeq1+\frac{\Phi}{c^2},\qquad \ddot{\mathbf x}\simeq-\nabla\Phi
```

### Newtonian gravity
- id: gg.newton
- kind: experiment
- rests on: gg.limit

In a weak static field the potential obeys the Poisson equation with the mass density as its source.

```math
\nabla^2\Phi=4\pi G\,\rho
```

### Gravitational coupling
- id: ge.newton
- kind: consequence
- rests on: ge.eq, gg.newton

Matching the weak, static, nonrelativistic limit of Einstein’s equations to the Poisson equation fixes the gravitational coupling.

```math
\kappa=\frac{8\pi G}{c^4}
```

### Vacuum energy and the cosmological constant
- id: ge.lambda
- kind: consequence
- rests on: ge.eq, ge.newton, gg.equiv

A vacuum is the same in every freely falling frame, so its stress–energy is proportional to the metric. It is equivalent to a cosmological constant.

```math
T^{\text{vac}}_{\mu\nu} = -\rho_\Lambda c^2\,g_{\mu\nu}, \qquad \rho_\Lambda c^2 = \frac{\Lambda c^4}{8\pi G}, \qquad p_\Lambda = -\rho_\Lambda c^2
```

### Maximally symmetric vacua
- id: ge.max
- kind: consequence
- rests on: ge.lambda, ge.killing

Without matter, Einstein’s equations have for each Λ one local solution with the greatest possible symmetry, ten Killing vectors: Minkowski spacetime for Λ = 0, de Sitter spacetime for Λ > 0 and anti-de Sitter spacetime for Λ < 0.

```math
R_{\mu\nu\rho\sigma}=\frac\Lambda3\left(g_{\mu\rho}g_{\nu\sigma}-g_{\mu\sigma}g_{\nu\rho}\right)
```

## Black holes

### Schwarzschild geometry
- id: ge.schw
- kind: consequence
- rests on: ge.newton, ge.killing

For vanishing cosmological constant, spherical symmetry fixes the vacuum metric locally up to a mass parameter.

```math
ds^2=-f c^2dt^2+f^{-1}dr^2+r^2d\Omega^2,\qquad f=1-\frac{r_s}{r},\qquad r_s=\frac{2GM}{c^2}
```

### Event horizon
- id: ge.horizon
- kind: consequence
- rests on: ge.schw, gg.past, gg.curv

The event horizon of a black hole is the common future horizon of all distant observers. In the Schwarzschild geometry it is the null surface r = r_s, where the curvature is finite.

### Singularity theorem
- id: ge.sing
- sources: [The theorem and its proof](https://arxiv.org/abs/1410.5226)
- kind: consequence
- rests on: ge.horizon, gg.focus, ge.nec, ge.eq, gg.cauchy

Behind the Schwarzschild horizon both families of light rays orthogonal to a sphere converge. Wherever a closed surface has this property, null energy is nonnegative and the Cauchy surfaces are noncompact, some of these rays end after a finite affine length.

### Black hole uniqueness
- id: ge.nohair
- kind: consequence
- rests on: ge.horizon, ge.killing, eg.src

In Einstein–Maxwell theory an analytic, stationary and asymptotically flat black hole with a connected regular horizon is fixed outside it by its mass, angular momentum and charges.

### Surface gravity
- id: ge.kappa
- kind: definition
- rests on: ge.horizon, ge.killing

The horizon of a stationary black hole is a Killing horizon, a null surface whose light rays follow a Killing vector ξ. Its surface gravity κ_H, constant over the horizon, sets the exponential rate at which outgoing light is redshifted in the time t of ξ.

```math
\xi^\nu\nabla_\nu\xi^\mu=\frac{\kappa_{\rm H}}{c}\,\xi^\mu,\qquad 1+z\propto e^{\kappa_{\rm H}t/c},\qquad \kappa_{\rm H}=\frac{c^4}{4GM}\ \text{(Schwarzschild)}
```

### First law of black hole mechanics
- id: ge.first
- kind: consequence
- rests on: ge.nohair, ge.kappa, ge.null

Neighbouring stationary black holes differ in energy by the change of the horizon area, weighted with the surface gravity, and by the work of rotation and charge.

```math
d(Mc^2)=\frac{\kappa_{\rm H}c^2}{8\pi G}\,dA+\Omega_{\rm H}\,dJ+\Phi_{\rm H}\,dQ
```

### Area theorem
- id: bh.area
- kind: consequence
- rests on: ge.horizon, gg.focus, ge.nec, ge.eq, gg.cauchy

If null energy is nonnegative and the state on a Cauchy surface determines everything outside the horizon, the light rays that form the horizon never converge. Its area cannot decrease.

```math
\Delta A\ge0
```
