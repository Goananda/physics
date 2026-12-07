# Part VI. Gravity

Gravity as the geometry of spacetime: the equivalence principle, Einstein's equations, black holes, gravitational waves.

## Gravity as geometry

Gravity is not a force acting in spacetime. It is the geometry of spacetime, in which freely falling bodies follow the straightest possible paths.

### Newtonian gravity
- id: gg.newton
- kind: experiment
- tag: experiment: the law of gravity for slow bodies; ← H = T + V
- rests on: tv.H, tv.newton

written as a field theory, a mass m has the potential energy mΦ in the gravitational potential Φ, and the density of mass ρ is the source of Φ. For a point mass M, Φ = −GM/r.

```math
\nabla^2\Phi = 4\pi G\,\rho, \qquad \ddot{\vec x} = -\nabla\Phi
```

### It cannot be exact
- id: gg.not
- kind: consequence
- tag: ← no signal is faster than light; mass is rest energy
- graph label: Newtonian gravity cannot be exact
- rests on: gg.newton, sr.signal, sr.pE, cf.T

the equation for Φ has no time derivatives, so the field would follow its source instantly. And its source, mass, is in relativity only one form of energy, one component of T^μν: a relativistic law must have the whole tensor as its source.

### Equivalence principle
- id: gg.equiv
- kind: postulate
- tag: experiment, then postulate
- rests on: gg.newton, sr.vectors, tv.frame

the mass m cancels from the equation of motion. All bodies fall in the same way, whatever their mass and composition; this is verified to about one part in 10¹⁵. So gravity disappears in a small freely falling laboratory, and uniform acceleration imitates it exactly (← Accelerated frame). Postulate: in a small enough freely falling frame all laws of physics take their special-relativistic form.

### What cannot be removed
- id: gg.tides
- kind: consequence
- tag: ← equivalence principle
- graph label: Tides: what cannot be removed
- rests on: gg.equiv

the frame that removes gravity is different at different places. Two neighbouring freely falling bodies still accelerate relative to each other (tides). This relative acceleration is the true gravitational field.

### Clocks run slower lower down
- id: gg.clocks
- kind: consequence
- tag: ← equivalence principle + special relativity
- rests on: gg.equiv, sr.dilation, sr.proper

in a rocket with acceleration g, light sent upward over a height h arrives redshifted by gh/c², because the receiver gains the velocity gh/c while the light is on its way. By the equivalence principle the same happens in a gravitational field, where gh = ΔΦ. Time itself runs at different rates at different heights: gravity is a property of the metric of spacetime, starting with its time component.

```math
\frac{d\tau_{\text{upper}}}{d\tau_{\text{lower}}} \approx 1 + \frac{\Delta\Phi}{c^2}
```

### Metric
- id: gg.metric
- kind: postulate
- tag: postulate
- graph label: Metric of spacetime
- rests on: gg.clocks, sr.vectors, sr.proper

spacetime has a metric g_μν(x) that gives the interval between neighbouring events; proper time along a worldline is c²dτ² = −ds². Coordinates are arbitrary labels. Around any event there are coordinates in which g_μν = η_μν and its first derivatives vanish: the freely falling frame.

```math
ds^2 = g_{\mu\nu}(x)\,dx^\mu\,dx^\nu
```

### General covariance
- id: gg.cov
- kind: requirement
- tag: requirement
- rests on: gg.metric, gi.rel

the laws are equations between tensors and have the same form in all coordinates. This extends the principle of relativity from inertial frames to all frames.

### Free fall is a geodesic
- id: gg.geodesic
- kind: consequence
- tag: ← the action of a free particle, S = −mc²∫dτ, in the metric g; ← kinetic energy is a metric
- rests on: gg.metric, sr.action, tv.metric

the path of stationary proper time. The mass drops out, as the equivalence principle requires. Light follows geodesics with ds² = 0.

```math
\frac{d^2x^\mu}{d\tau^2} + \Gamma^\mu_{\nu\lambda}\,\frac{dx^\nu}{d\tau}\frac{dx^\lambda}{d\tau} = 0, \qquad \Gamma^\mu_{\nu\lambda} = \tfrac12\,g^{\mu\sigma}\big(\partial_\nu g_{\sigma\lambda} + \partial_\lambda g_{\sigma\nu} - \partial_\sigma g_{\nu\lambda}\big)
```

### Newtonian limit
- id: gg.limit
- kind: consequence
- tag: ← geodesic for slow motion in a weak static field
- rests on: gg.geodesic, gg.newton, gg.clocks

the Newtonian potential is the deviation of g₀₀ from −1. For slow bodies gravity is the bending of time, not of space. The same metric gives the rate of clocks above.

```math
g_{00} = -\Big(1 + \frac{2\Phi}{c^2}\Big): \qquad L = -mc^2\,\frac{d\tau}{dt} \approx -mc^2 + \tfrac12\,mv^2 - m\Phi \quad\Longrightarrow\quad \ddot{\vec x} = -\nabla\Phi
```

### Covariant derivative
- id: gg.nabla
- kind: definition
- tag: definition
- rests on: gg.geodesic, gg.cov

the derivative of a vector that is again a tensor. It compares vectors at neighbouring points by parallel transport. Replacing ∂_μ by ∇_μ and η by g in a special-relativistic law couples it to gravity. Γ plays the role of the potential A.

```math
\nabla_\mu V^\nu = \partial_\mu V^\nu + \Gamma^\nu_{\mu\lambda}\,V^\lambda
```

### Curvature
- id: gg.curv
- kind: definition
- tag: definition
- rests on: gg.nabla, gg.tides

the Riemann tensor measures the failure of covariant derivatives to commute: a vector carried around a small closed loop comes back rotated. It vanishes exactly when spacetime is flat, that is, when coordinates with g = η exist everywhere. It is the analogue of the field strength F_μν, and it is the tidal field: it gives the relative acceleration of neighbouring geodesics separated by ξ. Its contractions are the Ricci tensor R_μν and the scalar R.

```math
[\nabla_\mu, \nabla_\nu]\,V^\rho = R^\rho{}_{\sigma\mu\nu}\,V^\sigma, \qquad \frac{D^2\xi^\mu}{d\tau^2} = -R^\mu{}_{\nu\lambda\sigma}\,u^\nu\,\xi^\lambda\,u^\sigma, \qquad R_{\mu\nu} = R^\lambda{}_{\mu\lambda\nu}, \qquad R = g^{\mu\nu}R_{\mu\nu}
```

## Einstein's equations

The metric is a field with an action of its own. Its equations tie the curvature of spacetime to the energy and momentum of matter.

### Action
- id: ge.action
- kind: postulate
- tag: postulate: the simplest invariant action for the metric
- graph label: Einstein–Hilbert action
- rests on: gg.curv, gg.cov, cf.local

the invariant volume element is √(−g) d³x dt with g = det g_μν, and the only scalars with at most two derivatives of the metric are a constant and R. Matter enters through its own action, written in the metric g (← Covariant derivative).

```math
S = \frac{c^4}{16\pi G}\int\big(R - 2\Lambda\big)\sqrt{-g}\;d^3x\,dt + S_{\text{matter}}
```

### Energy–momentum tensor as the source of gravity
- id: ge.T
- kind: definition
- tag: definition
- rests on: ge.action, cf.T

the response of the matter action to a change of the metric, as the current J^μ is its response to a change of A_μ. It is symmetric, and it gives the same total energy and momentum as the Noether tensor. For the scalar field T_μν = ∂_μφ ∂_νφ + g_μν ℒ, as before.

```math
\delta S_{\text{matter}} = \frac12\int T^{\mu\nu}\,\delta g_{\mu\nu}\,\sqrt{-g}\;d^3x\,dt
```

### Einstein's equations
- id: ge.eq
- kind: consequence
- tag: ← δS = 0 under variations of g_μν
- rests on: ge.action, ge.T, cf.el

ten equations for the ten components of the metric. Matter tells spacetime how to curve, and the geodesic equation tells matter how to move.

```math
R_{\mu\nu} - \tfrac12\,R\,g_{\mu\nu} + \Lambda\,g_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu}
```

### Energy and momentum are conserved
- id: ge.cons
- kind: consequence
- tag: ← general covariance
- graph label: Energy and momentum are conserved (gravity)
- rests on: ge.eq, gg.nabla, gg.geodesic

the left side has zero covariant divergence identically (the Bianchi identity), because the action does not depend on the choice of coordinates. So the equations require ∇_μT^μν = 0, as Maxwell's equations require a conserved current. For a small body this conservation law gives back the geodesic equation: the law of motion is contained in the field equations.

```math
\nabla^\mu\big(R_{\mu\nu} - \tfrac12\,R\,g_{\mu\nu}\big) = 0 \quad\Longrightarrow\quad \nabla_\mu T^{\mu\nu} = 0
```

### Newton's law recovered
- id: ge.newton
- kind: consequence
- tag: ← Einstein's equations for a weak static field and slow matter, T₀₀ = ρc²
- rests on: ge.eq, gg.limit

with g₀₀ = −(1 + 2Φ/c²) the 00 equation becomes ∇²Φ = 4πGρ. This fixes the constant 8πG/c⁴: Newton's law is the slow, weak-field form of the geometry.

### Cosmological constant
- id: ge.lambda
- kind: consequence
- tag: ← the constant term in the action
- rests on: ge.eq, ge.action

moved to the right side, Λ is the energy–momentum of empty space: a uniform energy density with negative pressure, the same for every observer. It is far too small to matter in the solar system.

```math
T^{\text{vac}}_{\mu\nu} = -\rho_\Lambda c^2\,g_{\mu\nu}, \qquad \rho_\Lambda c^2 = \frac{\Lambda c^4}{8\pi G}, \qquad p_\Lambda = -\rho_\Lambda c^2
```

## Black holes and gravitational waves

In empty space the equations still have solutions. Around a mass the geometry is fixed by the mass alone and, when the body is small enough, closes behind a horizon; far from any mass it carries waves.

### Schwarzschild solution
- id: ge.schw
- kind: consequence
- tag: ← Einstein's equations outside a spherical mass M, Λ = 0
- rests on: ge.eq, ge.newton, gg.clocks

the only spherically symmetric solution in empty space. r_s is the Schwarzschild radius: about 3 km for the Sun and 9 mm for the Earth.

```math
ds^2 = -\Big(1 - \frac{r_s}{r}\Big)c^2dt^2 + \frac{dr^2}{1 - r_s/r} + r^2\big(d\theta^2 + \sin^2\theta\,d\varphi^2\big), \qquad r_s = \frac{2GM}{c^2}
```

- Far from the mass it gives Newton's law with small corrections. The perihelion of Mercury turns by 43″ per century, and light passing the Sun bends by 1.75″, twice the Newtonian value. Both are observed.
- A clock at rest at r ticks at the rate dτ = √(1 − r_s/r) dt. Light from near r_s reaches a distant observer strongly redshifted.

### Horizon
- id: ge.horizon
- kind: consequence
- tag: ← Schwarzschild solution for a body smaller than r_s
- rests on: ge.schw, sr.causal, gg.equiv

at r = r_s the coordinates fail, not the geometry. A falling observer crosses it in finite proper time and locally notices nothing (← equivalence principle). But inside, r plays the role of time: every worldline leads to smaller r, as surely as time leads to later. No signal from inside reaches the outside. The surface r = r_s is the event horizon, and the region inside is a black hole. At r = 0 the curvature becomes infinite and the theory fails.

### Black holes have no hair
- id: ge.nohair
- kind: consequence
- tag: ← Einstein's equations
- rests on: ge.horizon

a black hole that has settled down is fully described by its mass, angular momentum and charge. Everything else about the matter that formed it is hidden behind the horizon.

### Gravitational waves
- id: ge.waves
- kind: consequence
- tag: ← Einstein's equations for g_μν = η_μν + h_μν with small h
- rests on: ge.eq, ec.waves, ec.dof

in empty space, in suitable coordinates, the perturbation obeys the wave equation. As for A_μ, of the 10 components 4 are removed by the choice of coordinates and 4 by constraints: two polarizations remain. The waves move at c, are transverse, and stretch and squeeze distances across their direction of motion. They carry energy and are emitted by masses in accelerated, non-spherical motion. The first one detected, in 2015, came from two merging black holes.

```math
\Big(\frac{1}{c^2}\,\frac{\partial^2}{\partial t^2} - \nabla^2\Big)\,h_{\mu\nu} = 0
```
