# Part II. Special relativity and classical fields

Spacetime, locality and fields: special relativity, classical field theory, electromagnetism as a gauge theory.

## Special relativity

The principle of relativity together with one invariant speed merges space and time into a single spacetime. Galilean mechanics is the limit c → ∞.

### Invariant speed
- id: sr.c
- kind: postulate
- tag: postulate, from experiment
- rests on: gi.rel, gi.boost

there is a speed c that is the same in every inertial frame; light moves at it. The principle of relativity stays (requirement, as in Space and time). A Galilean boost keeps time absolute and simply adds velocities, so it cannot hold: time must transform too.

### Event and interval
- id: sr.interval
- kind: definition
- tag: definition
- rests on: sr.c

an event is a point (t, x, y, z) of spacetime. The interval between two events:

```math
\Delta s^2 = -c^2\,\Delta t^2 + \Delta x^2 + \Delta y^2 + \Delta z^2
```

### The interval is invariant
- id: sr.inv
- kind: consequence
- tag: ← relativity + invariant speed
- rests on: sr.interval, gi.homog

Δs² = 0 for two events on one light ray, and this holds in every frame. The transformation between frames is linear (free motion stays free), so Δs′² = k Δs². Isotropy lets k depend only on the speed, and a boost followed by its inverse gives k² = 1. So all inertial observers agree on the interval, though not on Δt and Δx separately.

### Lorentz transformation
- id: sr.lorentz
- kind: consequence
- tag: ← the interval is invariant
- rests on: sr.inv

for a frame moving with velocity v along x. It is a rotation of the (ct, x) plane through a hyperbolic angle η, with tanh η = v/c; for boosts along one axis the angles add. For v ≪ c it becomes the Galilean boost.

```math
t' = \gamma\Big(t - \frac{v\,x}{c^2}\Big), \qquad x' = \gamma\,(x - v\,t), \qquad y' = y, \quad z' = z, \qquad \gamma = \frac{1}{\sqrt{1 - v^2/c^2}}
```

### Simultaneity is relative
- id: sr.simul
- kind: consequence
- tag: ← Lorentz transformation
- rests on: sr.lorentz

two events at the same time but different places in one frame are not simultaneous in another, Δt′ = −γ v Δx/c². "Now" at a distance has no meaning independent of the frame.

### Time dilation, length contraction, addition of velocities
- id: sr.dilation
- kind: consequence
- tag: ← Lorentz transformation
- rests on: sr.lorentz

a moving clock runs slow by the factor γ, and a moving rod is shorter by γ along its motion. Velocities do not simply add: c combined with any velocity gives c, and no chain of boosts reaches it.

```math
\Delta t = \gamma\,\Delta\tau, \qquad L = \frac{L_0}{\gamma}, \qquad u' = \frac{u - v}{1 - u\,v/c^2}
```

### Causal structure
- id: sr.causal
- kind: consequence
- tag: ← the interval is invariant
- rests on: sr.inv

the sign of Δs² is the same for every observer and sorts pairs of events into three kinds. The light cone of an event separates its future, its past and the rest.

| Interval | Name | Meaning |
| --- | --- | --- |
| Δs² < 0 | timelike | the order in time is the same in every frame; one event can cause the other |
| Δs² = 0 | lightlike | the events lie on one light ray |
| Δs² > 0 | spacelike | the order in time depends on the frame; neither event can influence the other |

### No signal is faster than light
- id: sr.signal
- kind: requirement
- tag: requirement: a cause precedes its effect in every frame; ← causal structure
- rests on: sr.causal

So nothing acts instantly at a distance, and no body is perfectly rigid.

### Proper time
- id: sr.proper
- kind: definition
- tag: definition
- rests on: sr.inv

the time shown by a clock carried along a worldline. It is the interval measured along the path, so every observer agrees on it. Between two events the straight worldline, free motion, has the longest proper time: the twin who travels and returns is the younger one.

```math
d\tau = \frac{1}{c}\sqrt{-ds^2} = dt\,\sqrt{1 - \frac{v^2}{c^2}}
```

### 4-vectors and the metric
- id: sr.vectors
- kind: definition
- tag: definition
- rests on: sr.lorentz

a 4-vector transforms like the coordinates x^μ = (ct, x, y, z). The metric η lowers an index. An index that appears twice, once up and once down, is summed over, and the product a_μ b^μ is the same in every frame. The derivative ∂_μ = ∂/∂x^μ carries a lower index. An equation between tensors of the same type that holds in one frame holds in all: this notation has the principle of relativity built in.

```math
\eta_{\mu\nu} = \mathrm{diag}(-1, 1, 1, 1), \qquad a_\mu = \eta_{\mu\nu}\,a^\nu, \qquad a_\mu b^\mu = -a^0 b^0 + \vec a\cdot\vec b, \qquad \Delta s^2 = \eta_{\mu\nu}\,\Delta x^\mu\,\Delta x^\nu
```

### Symmetries of spacetime
- id: sr.group
- kind: consequence
- tag: ← the above
- rests on: sr.vectors, gi.ten

the transformations that keep η are 3 rotations and 3 boosts (the Lorentz group). With the 4 shifts in time and space there are 10 generators (the Poincaré group), as many as in Galilean mechanics: H, P, L, K.

### Action of a free particle
- id: sr.action
- kind: requirement
- tag: ← requirement: the action is the same in every frame; proper time is the only invariant of a worldline
- rests on: sr.proper, lg.action, gi.free

the constant in front is fixed by the limit v ≪ c, where L ≈ −mc² + ½mv². Free motion makes proper time stationary.

```math
S = -mc^2\int d\tau = -mc^2\int\sqrt{1 - \frac{v^2}{c^2}}\;dt
```

### Momentum and energy
- id: sr.pE
- kind: consequence
- tag: ← p = ∂L/∂v and H = p·v − L
- graph label: Relativistic momentum and energy
- rests on: sr.action, lg.pf

a body at rest has the energy mc², so mass is rest energy. E grows without limit as v → c: a massive body never reaches c.

```math
\vec p = \gamma\,m\,\vec v, \qquad E = \gamma\,mc^2 \approx mc^2 + \tfrac12\,mv^2 \quad (v \ll c)
```

### 4-momentum and the mass shell
- id: sr.p4
- kind: consequence
- tag: ← the above
- rests on: sr.pE, sr.vectors, lg.noether

energy and momentum form one 4-vector, and its square is the same in every frame.

```math
p^\mu = m\,\frac{dx^\mu}{d\tau} = \Big(\frac{E}{c},\ \vec p\Big), \qquad p_\mu p^\mu = -m^2c^2 \;\Longleftrightarrow\; E^2 = \vec p^{\,2}c^2 + m^2c^4, \qquad \vec v = \frac{\vec p\,c^2}{E}
```

- The Hamiltonian is H = √(p²c² + m²c⁴) ≈ mc² + p²/2m.
- A massless particle has E = |p|c and always moves at c; it has no rest frame. Light carries energy and momentum in exactly this ratio.
- The total p^μ is conserved (← Noether's theorem: shifts in time and space). The mass of a composite body is its total energy at rest divided by c², not the sum of the masses of its parts: binding energy lowers it, and a collision with enough energy creates new particles.

### Poincaré algebra
- id: sr.poincare
- kind: consequence
- tag: ← Noether's theorem; compare Ten symmetries, ten conserved quantities
- rests on: sr.p4, gi.ten, sr.group

for a free particle the conserved boost generator is K = tP − (H/c²)X. In the algebra the mass M is replaced by H/c²: energy has inertia. Two boosts no longer commute: their mismatch is a rotation. The limit c → ∞ gives back the Galilean algebra.

```math
\{K_i, P_j\} = -\frac{H}{c^2}\,\delta_{ij}, \qquad \{K_i, H\} = -P_i, \qquad \{K_i, K_j\} = -\frac{1}{c^2}\,\varepsilon_{ijk}\,L_k
```

## Classical field theory

Relativity forbids action at a distance, so interactions are carried by fields: systems with degrees of freedom at every point of space and a local law.

### Field
- id: cf.field
- kind: definition
- tag: definition
- rests on: hp.phase

a quantity φ(t, x) given at every point of space. Its values at different points are the coordinates q of the system; x is a label, like the index i of qᵢ, not a dynamical variable. A field has infinitely many degrees of freedom. It can have several components that mix under rotations and boosts: a scalar φ, a vector A_μ, a tensor g_μν.

### Locality
- id: cf.local
- kind: requirement
- tag: requirement, ← no signal is faster than light
- rests on: cf.field, sr.signal, lg.action

the law at a point involves only the field and its derivatives at that point. So the action is an integral over spacetime of a Lagrangian density ℒ.

### Lorentz invariance
- id: cf.lorentz
- kind: requirement
- tag: requirement, ← principle of relativity
- rests on: cf.local, sr.vectors, gi.rel

ℒ is a scalar, so the field equations are the same in every frame.

```math
S = \int \mathcal{L}\big(\phi,\ \partial_\mu\phi\big)\;d^3x\,dt
```

### Euler–Lagrange equation for a field
- id: cf.el
- kind: consequence
- tag: ← δS = 0; integrate by parts, δφ = 0 on the boundary
- rests on: cf.lorentz, lg.el

```math
\partial_\mu\,\frac{\partial\mathcal{L}}{\partial(\partial_\mu\phi)} = \frac{\partial\mathcal{L}}{\partial\phi}
```

### Scalar field
- id: cf.scalar
- kind: special case
- tag: the simplest case: one real field, ℒ quadratic in first derivatives
- rests on: cf.el, sr.p4

ℒ has the form T − V. The time derivative gives the kinetic energy; the gradient is the energy of the "springs" between neighbouring points.

```math
\mathcal{L} = -\tfrac12\,\partial_\mu\phi\,\partial^\mu\phi - V(\phi) = \frac{1}{2c^2}\Big(\frac{\partial\phi}{\partial t}\Big)^2 - \tfrac12\,(\nabla\phi)^2 - V(\phi)
```

```math
\frac{1}{c^2}\,\frac{\partial^2\phi}{\partial t^2} - \nabla^2\phi + V'(\phi) = 0
```

- V = 0 gives the wave equation: any shape f(x − ct) moves at c unchanged.
- V = ½κ²φ² gives the Klein–Gordon equation. Its plane waves e^(i(k·x − ωt)) have ω² = c²(k² + κ²). In quantum theory E = ħω and p = ħk turn this into E² = p²c² + m²c⁴ with m = ħκ/c: a quadratic potential is a mass.
- Both equations are linear: solutions add, and waves pass through each other. Higher powers of φ in V make waves interact.

### A field is a set of oscillators
- id: cf.osc
- kind: consequence
- tag: ← Small oscillations, with the Fourier transform in x as the change to normal modes
- rests on: cf.scalar, tv.osc

for a quadratic V every plane wave k is an independent harmonic oscillator with frequency ω_k.

### Canonical momentum and energy
- id: cf.energy
- kind: consequence
- tag: ← p = ∂L/∂q̇ and H = Σ p q̇ − L
- graph label: Canonical momentum and energy of a field
- rests on: cf.scalar, lg.pf, hp.bracket

the momentum π(x) is conjugate to φ(x), with {φ(x), π(y)} = δ³(x − y). The energy is bounded below when V is.

```math
\pi = \frac{\partial\mathcal{L}}{\partial\dot\phi} = \frac{\dot\phi}{c^2}, \qquad H = \int\Big(\frac{c^2\pi^2}{2} + \tfrac12\,(\nabla\phi)^2 + V(\phi)\Big)\,d^3x
```

### Noether's theorem for fields
- id: cf.noether
- kind: consequence
- tag: ← Euler–Lagrange equation; compare Noether's theorem, Lagrangian form
- rests on: cf.el, lg.noether

if δφ = ε f changes ℒ at most by a total divergence ε ∂_μK^μ, the current j^μ = (cρ, j) is conserved.

```math
j^\mu = \frac{\partial\mathcal{L}}{\partial(\partial_\mu\phi)}\,f - K^\mu, \qquad \partial_\mu j^\mu = 0 \;\Longleftrightarrow\; \frac{\partial\rho}{\partial t} + \nabla\cdot\vec j = 0, \qquad Q = \int\rho\;d^3x = \text{const}
```

Conservation is local: the charge inside a region changes only by flowing through its boundary. Relativity demands this, because a charge that vanished here and reappeared there at the same moment would do so at different moments in another frame.

### Energy–momentum tensor
- id: cf.T
- kind: consequence
- tag: ← Noether's theorem for the shifts x^μ → x^μ + a^μ
- rests on: cf.noether, cf.scalar, sr.vectors

four conserved currents, one for each direction of spacetime. T⁰⁰ is the energy density, T⁰ⁱ the density of momentum (times c), Tⁱʲ the flux of momentum: stress and pressure. For the scalar field:

```math
T^{\mu\nu} = \partial^\mu\phi\,\partial^\nu\phi + \eta^{\mu\nu}\,\mathcal{L}, \qquad \partial_\mu T^{\mu\nu} = 0, \qquad T^{00} = \frac{\dot\phi^2}{2c^2} + \tfrac12\,(\nabla\phi)^2 + V(\phi)
```

A field carries energy and momentum of its own. This tensor will be the source of gravity.

### Internal symmetry and charge
- id: cf.charge
- kind: consequence
- tag: ← Noether's theorem for fields
- rests on: cf.noether

a complex field whose ℒ depends only on |φ| is unchanged by a constant change of phase, φ → e^(iα)φ. The symmetry acts on the field, not on spacetime. A conserved charge of this kind will be the electric charge.

```math
\mathcal{L} = -\,\partial_\mu\phi^*\,\partial^\mu\phi - V(|\phi|), \qquad j^\mu = i\,\big(\phi^*\,\partial^\mu\phi - \phi\,\partial^\mu\phi^*\big)
```

### Spontaneous symmetry breaking
- id: cf.ssb
- kind: consequence
- tag: ← a symmetric V whose minimum is not at φ = 0
- rests on: cf.charge, cf.scalar

the states of lowest energy form the circle |φ| = v/√2 (the factor follows the convention used later for the Higgs field), and the field has to settle at one point of it. The state then has less symmetry than the law. In the variables φ = ρ e^(iθ):

```math
V = \lambda\,\big(|\phi|^2 - \tfrac12\,v^2\big)^2, \qquad \mathcal{L} = -\,\partial_\mu\rho\,\partial^\mu\rho - \rho^2\,\partial_\mu\theta\,\partial^\mu\theta - V(\rho)
```

Small waves around the chosen state are of two kinds. ρ moves across the valley, where V is curved, and has a mass. θ moves along the valley, where V is flat, and is a massless wave (a Goldstone mode). Every broken continuous symmetry gives one such massless wave.

## Electromagnetism: the gauge principle

Electromagnetism is a vector field coupled to charges in such a way that the potential itself cannot be observed. This requirement, gauge symmetry, fixes both the force on a charge and the equations of the field.

### 4-potential and its coupling to a charge
- id: eg.A
- kind: postulate
- tag: postulate
- rests on: sr.action, cf.field, sr.vectors

the field is a 4-vector A^μ = (φ/c, A). A particle of charge e adds to its action the integral of A_μ along its worldline, the simplest Lorentz-invariant coupling of a worldline to a field. Since A_μ dx^μ = −φ dt + A·dx:

```math
S = -mc^2\int d\tau + e\int A_\mu\,dx^\mu \quad\Longrightarrow\quad L = -mc^2\sqrt{1 - \frac{v^2}{c^2}} - e\,\varphi + e\,\vec A\cdot\vec v
```

### Gauge symmetry
- id: eg.gauge
- kind: consequence
- tag: ← the coupling + L is fixed only up to a total derivative
- rests on: eg.A, lg.total

adding the gradient of any function χ(t, x) to A_μ changes the action only by e[χ(end) − χ(start)], a boundary term, so the motion stays the same. Potentials that differ by a gradient describe one physical situation, and only gauge-invariant quantities can be observed.

```math
A_\mu \to A_\mu + \partial_\mu\chi: \qquad \varphi \to \varphi - \frac{\partial\chi}{\partial t}, \qquad \vec A \to \vec A + \nabla\chi
```

### Field strength
- id: eg.F
- kind: definition
- tag: definition; ← gauge symmetry: the gradient drops out of it
- rests on: eg.gauge

an antisymmetric tensor with 6 components, the electric and the magnetic field.

```math
F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu, \qquad \vec E = -\nabla\varphi - \frac{\partial\vec A}{\partial t}, \qquad \vec B = \nabla\times\vec A, \qquad F_{i0} = \frac{E_i}{c}, \quad F_{ij} = \varepsilon_{ijk}B_k
```

### Lorentz force
- id: eg.force
- kind: consequence
- tag: ← Euler–Lagrange equations for the particle
- rests on: eg.F, lg.el, sr.pE

here p = γmv and u^ν = dx^ν/dτ. The magnetic force is perpendicular to the velocity and does no work; only E changes the energy.

```math
\frac{dp_\mu}{d\tau} = e\,F_{\mu\nu}\,u^\nu \quad\Longleftrightarrow\quad \frac{d\vec p}{dt} = e\,\big(\vec E + \vec v\times\vec B\big), \qquad \frac{d(\gamma mc^2)}{dt} = e\,\vec E\cdot\vec v
```

### Equations without sources
- id: eg.hom
- kind: consequence
- tag: ← F is built from a potential
- graph label: Maxwell's equations without sources
- rests on: eg.F

two of Maxwell's four equations are identities. They say that there are no magnetic charges and that a changing magnetic field produces an electric one (Faraday's law).

```math
\partial_\lambda F_{\mu\nu} + \partial_\mu F_{\nu\lambda} + \partial_\nu F_{\lambda\mu} = 0 \quad\Longleftrightarrow\quad \nabla\cdot\vec B = 0, \qquad \nabla\times\vec E = -\frac{\partial\vec B}{\partial t}
```

### Current
- id: eg.J
- kind: definition
- tag: definition
- rests on: eg.A

many charges are described by the charge density ρ and the current density j, which form the 4-vector J^μ = (cρ, j). The sum of the couplings e∫A_μ dx^μ becomes an integral over spacetime.

```math
S_{\text{int}} = \int J^\mu A_\mu\;d^3x\,dt = \int\big(-\rho\,\varphi + \vec j\cdot\vec A\big)\,d^3x\,dt
```

### Charge is conserved
- id: eg.cons
- kind: consequence
- tag: ← gauge symmetry
- rests on: eg.gauge, eg.J, cf.noether

S_int must not change under A_μ → A_μ + ∂_μχ for any χ. After integration by parts this holds exactly when the current is conserved. A symmetry whose parameter depends on the point goes together with a locally conserved charge.

```math
\delta S_{\text{int}} = \int J^\mu\,\partial_\mu\chi = -\int\chi\,\partial_\mu J^\mu = 0 \quad\Longleftrightarrow\quad \partial_\mu J^\mu = \frac{\partial\rho}{\partial t} + \nabla\cdot\vec j = 0
```

### Action of the field
- id: eg.action
- kind: postulate
- tag: postulate: the simplest ℒ that is Lorentz invariant, gauge invariant and quadratic in the first derivatives of A
- graph label: Action of the electromagnetic field
- rests on: eg.F, eg.J, cf.lorentz

the E² term plays the role of kinetic energy and the B² term of potential energy. The two constants satisfy ε₀μ₀ = 1/c².

```math
\mathcal{L} = -\frac{1}{4\mu_0}\,F_{\mu\nu}F^{\mu\nu} + J^\mu A_\mu = \frac{\varepsilon_0}{2}\,\vec E^{\,2} - \frac{1}{2\mu_0}\,\vec B^{\,2} - \rho\,\varphi + \vec j\cdot\vec A
```

### Equations with sources
- id: eg.src
- kind: consequence
- tag: ← Euler–Lagrange equations for A_ν
- graph label: Maxwell's equations with sources
- rests on: eg.action, cf.el, eg.cons

the other two Maxwell equations, Gauss's law and the Ampère–Maxwell law. Charges produce E; currents and a changing E produce B.

```math
\partial_\mu F^{\nu\mu} = \mu_0\,J^\nu \quad\Longleftrightarrow\quad \nabla\cdot\vec E = \frac{\rho}{\varepsilon_0}, \qquad \nabla\times\vec B = \mu_0\,\vec j + \frac{1}{c^2}\,\frac{\partial\vec E}{\partial t}
```

Because F is antisymmetric, ∂_ν∂_μF^νμ = 0: these equations have solutions only for a conserved current.

## Electromagnetism: consequences

Everything below follows from the action above: static forces, light, the energy of the field, and the Hamiltonian of a slow charge that quantum mechanics will use.

### Coulomb's law
- id: ec.coulomb
- kind: consequence
- tag: ← Gauss's law for a point charge e₁ at rest
- rests on: eg.src

the flux of E through any sphere around the charge is the same, so the field falls as 1/r². V is the potential energy of a second charge e₂: like charges repel.

```math
\varphi = \frac{e_1}{4\pi\varepsilon_0\,r}, \qquad \vec E = \frac{e_1}{4\pi\varepsilon_0\,r^2}\,\hat r, \qquad V(r) = \frac{e_1 e_2}{4\pi\varepsilon_0\,r}
```

### Electromagnetic waves
- id: ec.waves
- kind: consequence
- tag: ← Maxwell's equations without charges
- rests on: eg.src, eg.hom, sr.c

every component of E and B obeys the wave equation with the speed c = 1/√(ε₀μ₀). Light is such a wave, and the invariant speed of relativity is its speed. The wave is transverse: E, B and the direction of motion are mutually perpendicular, and |E| = c|B|. The field has a life of its own: a wave goes on after its source is gone.

```math
\frac{1}{c^2}\,\frac{\partial^2\vec E}{\partial t^2} - \nabla^2\vec E = 0, \qquad c = \frac{1}{\sqrt{\varepsilon_0\mu_0}}
```

### Two degrees of freedom
- id: ec.dof
- kind: consequence
- tag: ← gauge symmetry
- graph label: Two degrees of freedom of light
- rests on: ec.waves, eg.gauge, cf.scalar

A_μ has 4 components. Gauge symmetry removes one, and Gauss's law, which contains no time derivative of E, is a constraint that removes another. Two remain at each point: the two polarizations of the wave. A term m²A_μA^μ in ℒ would break gauge symmetry, so the waves have ω = c|k|, the massless case of the Klein–Gordon relation (← Scalar field).

### Energy and momentum of the field
- id: ec.energy
- kind: consequence
- tag: ← Energy–momentum tensor
- graph label: Energy and momentum of the electromagnetic field
- rests on: cf.T, eg.action, eg.force

the energy density u, the energy flux S (the Poynting vector) and the momentum density S/c². The field exchanges energy with charges at the rate j·E; only the total energy and momentum of charges and field are conserved.

```math
u = \frac{\varepsilon_0}{2}\,\vec E^{\,2} + \frac{1}{2\mu_0}\,\vec B^{\,2}, \qquad \vec S = \frac{1}{\mu_0}\,\vec E\times\vec B, \qquad \frac{\partial u}{\partial t} + \nabla\cdot\vec S = -\,\vec j\cdot\vec E
```

### E and B depend on the frame
- id: ec.frame
- kind: consequence
- tag: ← F_μν is a tensor
- rests on: eg.F, sr.lorentz

under a boost with velocity v the components along v stay the same and the perpendicular ones mix. E and B are parts of one object: a charge at rest has only E, and the same charge seen in motion has B as well. Two combinations are the same in every frame.

```math
\vec E'_\perp = \gamma\,\big(\vec E + \vec v\times\vec B\big)_\perp, \qquad \vec B'_\perp = \gamma\,\Big(\vec B - \frac{\vec v\times\vec E}{c^2}\Big)_\perp, \qquad \vec E^{\,2} - c^2\vec B^{\,2}, \quad \vec E\cdot\vec B \quad \text{invariant}
```

### Slow charge: the Hamiltonian
- id: ec.slow
- kind: consequence
- tag: ← L for v ≪ c, without the constant −mc²
- rests on: eg.A, lg.pf

L = ½mv² + eA·v − eφ. The canonical momentum is not mv, and H depends on p only through p − eA (minimal coupling).

```math
\vec p = \frac{\partial L}{\partial\vec v} = m\vec v + e\vec A, \qquad H = \frac{(\vec p - e\vec A)^2}{2m} + e\,\varphi
```

### A gauge transformation is canonical
- id: ec.canon
- kind: consequence
- tag: ← canonical transformation; every observable generates a flow
- rests on: ec.slow, eg.gauge, hc.canon

for χ(x) it leaves x unchanged, shifts p by e∇χ and is generated by −eχ(x). The canonical momentum p depends on the gauge; the kinetic momentum π = p − eA = mv does not.

```math
\vec x\,' = \vec x, \qquad \vec p\,' = \vec p + e\nabla\chi, \qquad \vec p\,' - e\vec A\,' = \vec p - e\vec A
```

### Kinetic momenta do not commute
- id: ec.pi
- kind: consequence
- tag: ← basic brackets
- rests on: ec.slow, hc.props, eg.force

the magnetic field is the non-commutativity of the kinetic momenta. With H = π²/2m + eφ and static fields, the law of motion gives the Lorentz force again.

```math
\{\pi_i, \pi_j\} = e\,(\partial_i A_j - \partial_j A_i) = e\,\varepsilon_{ijk}B_k, \qquad \dot\pi_i = \{\pi_i, H\} = \frac{1}{m}\,\pi_j\,\{\pi_i, \pi_j\} - e\,\partial_i\varphi = e\,\big(\vec E + \vec v\times\vec B\big)_i
```

### Magnetic moment
- id: ec.moment
- kind: consequence
- tag: ← H in a uniform field B with A = ½B × x, using A·p = ½B·L
- rests on: ec.slow, hc.angular

to first order in B, orbital motion couples to the field through the angular momentum, with the energy −μ·B. Spin couples in the same way (see Spin).

```math
H = \frac{\vec p^{\,2}}{2m} - \frac{e}{2m}\,\vec B\cdot\vec L + \frac{e^2}{2m}\,\vec A^{\,2} + e\,\varphi, \qquad \vec\mu = \frac{e}{2m}\,\vec L
```
