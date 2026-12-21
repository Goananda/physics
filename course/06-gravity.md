# Part VI. General relativity

Free fall reveals the metric, which determines causal structure. No geometry is given in advance: the metric has its own dynamics, sourced by stress–energy. Its solutions include black holes, whose horizons obey laws of their own.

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

The Minkowski intervals of the freely falling frames form one Lorentzian metric. It determines proper times, spatial distances and light cones for all matter.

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

In a spacetime with a general metric an instant is a Cauchy surface, a spacelike surface that every inextendible causal curve meets exactly once. The state of a closed system on one such surface determines its state on every other.

## Connection and curvature

### Local Lorentz frames
- id: gg.frame
- kind: consequence
- rests on: gg.metric, gt.local

An orthonormal frame can be chosen independently at every event. This freedom is a local Lorentz symmetry, so comparing vectors at neighbouring events requires a connection, its gauge field.

```math
g_{\mu\nu}=\eta_{ab}\,e^a{}_\mu e^b{}_\nu,\qquad V^a\mapsto\Lambda^a{}_b\,V^b,\qquad \nabla_\mu V^a=\partial_\mu V^a+\omega_\mu{}^a{}_b\,V^b
```

### Levi-Civita connection
- id: gg.nabla
- kind: consequence
- rests on: gg.frame, gg.equiv!

In the coordinates of a freely falling frame the components Γ of the connection vanish at the origin. This selects the unique connection that is free of torsion and preserves the metric.

```math
\nabla_\mu V^\rho=\partial_\mu V^\rho+\Gamma^\rho_{\mu\nu}V^\nu,\qquad \nabla_\rho g_{\mu\nu}=0,\qquad \Gamma^\rho_{\mu\nu}=\tfrac12 g^{\rho\sigma}(\partial_\mu g_{\nu\sigma}+\partial_\nu g_{\mu\sigma}-\partial_\sigma g_{\mu\nu})
```

### Spacetime curvature
- id: gg.curv
- kind: definition
- rests on: gg.nabla, eg.F

The commutator of covariant derivatives defines the curvature of spacetime, the field strength of the connection. It measures how transport depends on the path and obeys the Bianchi identity. It vanishes in a region exactly when coordinates around every event there bring the metric to the Minkowski form.

```math
[\nabla_\mu,\nabla_\nu]V^\rho=R^\rho{}_{\sigma\mu\nu}V^\sigma,\qquad \nabla_{[\lambda}R_{\mu\nu]\rho\sigma}=0,\qquad R_{\mu\nu}=R^\lambda{}_{\mu\lambda\nu},\qquad R=g^{\mu\nu}R_{\mu\nu}
```

### Contracted Bianchi identity
- id: gg.bianchi
- kind: consequence
- rests on: gg.curv

Contracted twice with the metric, the Bianchi identity makes the Einstein tensor divergence-free for every metric.

```math
G_{\mu\nu}=R_{\mu\nu}-\tfrac12 Rg_{\mu\nu},\qquad \nabla^\mu G_{\mu\nu}=0
```

### Geodesic motion
- id: gg.geodesic
- kind: consequence
- rests on: gg.nabla, gg.equiv, sr.p4, sr.action, ec.dof

In a freely falling frame the four-momentum of a free particle and the wave vector of light of short wavelength are constant, so both are parallel transported along the path. The path is a geodesic: timelike, with stationary proper time, for a massive particle, null for a massless one and for a light ray.

```math
p^\nu\nabla_\nu p^\mu=0\quad\Longleftrightarrow\quad\frac{d^2 x^\mu}{d\lambda^2}+\Gamma^\mu_{\nu\rho}\frac{dx^\nu}{d\lambda}\frac{dx^\rho}{d\lambda}=0,\qquad p^\mu\propto\frac{dx^\mu}{d\lambda}
```

### Geodesic deviation
- id: gg.tidal
- kind: consequence
- rests on: gg.curv, gg.geodesic

Curvature is the tidal acceleration between neighbouring geodesics with affine parameter λ, tangent u and separation ξ.

```math
\frac{D^2\xi^\mu}{d\lambda^2}=-R^\mu{}_{\nu\rho\sigma}u^\nu\xi^\rho u^\sigma,\qquad u^\mu=\frac{dx^\mu}{d\lambda}
```

### Focusing of light rays
- id: gg.focus
- kind: consequence
- rests on: gg.tidal

The expansion θ of a bundle of light rays orthogonal to a surface is the relative growth rate of its cross-section along the affine tangent k. Its shear σ is the rate at which the shape of the cross-section changes. The squares of both and positive curvature along k make θ fall.

```math
\frac{d\theta}{d\lambda}=-\tfrac12\theta^2-\sigma_{\mu\nu}\sigma^{\mu\nu}-R_{\mu\nu}k^\mu k^\nu
```

## Matter in a gravitational field

### Coupling of matter to the metric
- id: gg.minimal
- kind: consequence
- rests on: gg.equiv!, gg.curv, cf.lorentz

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

Diffeomorphism invariance of the matter action implies covariant conservation of its stress–energy on solutions of the matter equations.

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

On every spacetime two variations u and v of a solution define a conserved current. For a canonical scalar field its flux through a Cauchy surface with future unit normal n, divided by c, is the symplectic form. It is the same for every such surface when nothing crosses the boundary.

```math
\Omega_\Sigma(u,v)=\frac1c\int_\Sigma n_\mu(u\nabla^\mu v-v\nabla^\mu u)\,d\Sigma
```

## Dynamics of the metric

### Einstein–Hilbert action
- id: ge.action
- kind: consequence
- rests on: gg.curv!, gg.cov, cf.order!, lg.total!

Locality, diffeomorphism invariance and the lowest order in derivatives leave the action of the metric, up to a divergence, two terms with constants κ and Λ. A boundary term with the trace K of the extrinsic curvature makes its variation well defined when the metric is held fixed on the boundary, whose outward unit normal is n.

```math
S=\frac{1}{2\kappa}\int(R-2\Lambda)\sqrt{-g}\,d^3x\,dt+\frac{1}{\kappa c}\oint\varepsilon K\,d\Sigma+S_{\mathrm{matter}},\qquad K=\nabla_\mu n^\mu,\quad \varepsilon=n_\mu n^\mu=\pm1
```

### Einstein’s equations
- id: ge.eq
- kind: consequence
- rests on: ge.action, ge.T, gg.bianchi, cf.el

Stationarity under variations of the metric gives field equations sourced by the stress–energy of matter.

```math
G_{\mu\nu}+\Lambda g_{\mu\nu}=\kappa T_{\mu\nu}
```

### Constraints on initial data
- id: ge.bianchi
- kind: consequence
- rests on: ge.eq, ge.cons, gg.bianchi!, gg.cauchy

By the contracted Bianchi identity the field equations require covariant conservation of their source, and their components normal to a Cauchy surface contain no second time derivatives. These components constrain the initial data, the metric of the surface and its extrinsic curvature. Conservation keeps them satisfied at all times.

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

### Hamiltonian of a closed universe
- id: wd.zero
- kind: consequence
- rests on: ge.null, lg.time

The Hamiltonian of general relativity is a sum of constraints, with multipliers N and N^i, and a boundary charge. The space of a closed universe has no boundary, so the generator of its evolution vanishes on every solution.

```math
H[N,N^i]=\int_\Sigma (N\mathcal H_\perp+N^i\mathcal H_i)\,d^3x\ \approx 0
```

### Gravitational radiation
- id: ge.waves
- kind: consequence
- rests on: ge.null, ge.eq

The constraints and the freedom of coordinates leave linearized vacuum gravity on Minkowski spacetime with two independent polarizations, transverse and traceless, which propagate at the invariant speed.

```math
g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu},\qquad k_ih^{\mathrm{TT}}_{ij}=0,\qquad h^{\mathrm{TT}}_{ii}=0,\qquad \omega^2=c^2\mathbf k^2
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

A vacuum, a state in which the matter fields have the least energy, is the same in every freely falling frame. Its stress–energy is therefore proportional to the metric, with a pressure p_Λ opposite to its energy density ρ_Λ c², and is equivalent to a cosmological constant.

```math
T^{\text{vac}}_{\mu\nu} = -\rho_\Lambda c^2\,g_{\mu\nu}, \qquad \rho_\Lambda c^2 = \frac{\Lambda c^4}{8\pi G}, \qquad p_\Lambda = -\rho_\Lambda c^2
```

### Maximally symmetric vacua
- id: ge.max
- kind: consequence
- rests on: ge.eq, ge.killing

Without matter, Einstein’s equations have for each Λ one local solution with the greatest possible symmetry, ten Killing vectors. It is Minkowski spacetime for Λ = 0, de Sitter spacetime for Λ > 0 and anti-de Sitter spacetime for Λ < 0.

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

A black hole is a region from which no signal reaches the observers who stay at rest far away. Its boundary, the event horizon, is their common future horizon. In the Schwarzschild geometry it is the null surface r = r_s, where the curvature is finite.

### Singularity theorem
- id: ge.sing
- sources: [The theorem and its proof](https://arxiv.org/abs/1410.5226)
- kind: consequence
- rests on: ge.horizon, gg.focus, ge.nec, ge.eq, gg.cauchy

Behind the Schwarzschild horizon both families of light rays orthogonal to a sphere converge. If null energy is nonnegative and the Cauchy surfaces are noncompact, some of the rays from every closed surface with this property end after a finite affine length.

### Black hole uniqueness
- id: ge.nohair
- sources: [Uniqueness theorems](https://arxiv.org/abs/1205.6112)
- kind: consequence
- rests on: ge.horizon, ge.killing, ge.null, eg.src

In Einstein–Maxwell theory an analytic, stationary and asymptotically flat black hole with a connected regular horizon is fixed outside it by its mass, angular momentum and charges.

### Surface gravity
- id: ge.kappa
- kind: definition
- rests on: ge.horizon, ge.killing

A Killing horizon is a null surface whose light rays follow a Killing vector ξ. Its surface gravity κ_H sets the exponential rate at which the wavelength of outgoing light grows in the time t of ξ.

```math
\xi^\nu\nabla_\nu\xi^\mu=\frac{\kappa_{\rm H}}{c}\,\xi^\mu,\qquad \frac{\lambda_{\text{observed}}}{\lambda_{\text{emitted}}}\propto e^{\kappa_{\rm H}t/c},\qquad \kappa_{\rm H}=\frac{c^4}{4GM}\ \text{(Schwarzschild)}
```

### First law of black hole mechanics
- id: ge.first
- sources: [Noether charge derivation](https://arxiv.org/abs/gr-qc/9403028)
- kind: consequence
- rests on: ge.nohair, ge.kappa, ge.null!, gt.gauss

The horizon of a stationary black hole is a Killing horizon with constant surface gravity. The Killing flow leaves the black hole unchanged, so between neighbouring black holes its boundary charge changes equally at infinity and at the horizon. The energy therefore changes by the change of the horizon area, weighted with the surface gravity, and by the work of rotation at the angular velocity Ω_H and of charge at the potential Φ_H.

```math
d(Mc^2)=\frac{\kappa_{\rm H}c^2}{8\pi G}\,dA+\Omega_{\rm H}\,dJ+\Phi_{\rm H}\,dq
```

### Area theorem
- id: bh.area
- sources: [Regularity of horizons and the area theorem](https://arxiv.org/abs/gr-qc/0001003)
- kind: consequence
- rests on: ge.horizon, gg.focus, ge.nec, ge.eq, gg.cauchy

If null energy is nonnegative and the state on one spacelike surface determines everything outside the horizon and on it, the light rays that form the horizon never converge, so its area cannot decrease.

```math
\Delta A\ge0
```
