# Part I. Classical mechanics

State and law, the Hamiltonian and Lagrangian forms of mechanics, symmetry and conservation.

## State and law

General principles, true for any deterministic system, from a coin to a planet.

### State
- id: sl.state
- kind: definition
- tag: definition

everything one needs to know to predict the future. All possible states form the state space.

### Law
- id: sl.law
- kind: definition
- tag: definition
- rests on: sl.state

the rule that moves the state forward in time.

### Conservation of information
- id: sl.info
- kind: requirement
- tag: requirement on any law
- rests on: sl.law

one arrow in, one arrow out. Trajectories never merge or split, so the present state determines both the future and the past.

- Caveat, chaos: the law stays deterministic, but small errors in the initial state grow, so prediction fails in practice.

### Chaos
- id: sl.chaos
- kind: definition
- rests on: sl.law
- stated: inside sl.info

The law stays deterministic, but small errors in the initial state grow, so prediction fails in practice.

### Conserved quantity
- id: sl.conserved
- kind: definition
- tag: definition
- rests on: sl.law

a function on the state space that stays constant along every trajectory.

- Conserved quantities are the part of the future that chaos cannot take from us: even when the state itself cannot be predicted, they are known exactly forever.

## Hamiltonian mechanics: postulates

### Phase space
- id: hp.phase
- kind: postulate
- tag: postulate
- rests on: sl.state

in mechanics the state is a point (q, p). Here q stands for any coordinates (positions, angles, and so on) and p for their momenta; with d spatial dimensions and n free particles there are d·n of each (constraints reduce the count: a pendulum has one angle).

```math
\dim(\text{phase space}) = 2\,d\,n
```

### Hamiltonian
- id: hp.H
- kind: postulate
- tag: postulate
- rests on: hp.phase

a function on phase space, H(q, p). It is the energy of the system.

### Poisson bracket
- id: hp.bracket
- kind: definition
- tag: definition
- rests on: hp.phase

for any two functions on phase space

```math
\{F, G\} = \sum_i \left(\frac{\partial F}{\partial q_i}\frac{\partial G}{\partial p_i} - \frac{\partial F}{\partial p_i}\frac{\partial G}{\partial q_i}\right)
```

### Law of motion
- id: hp.motion
- kind: postulate
- tag: postulate
- rests on: hp.H, hp.bracket, sl.law

for any function F(q, p)

```math
\dot F = \{F, H\}
```

### Action in phase space
- id: hp.action
- kind: consequence
- tag: ⇔ the law
- rests on: hp.motion

treat q(t) and p(t) as independent paths; the actual motion makes the action stationary.

```math
S = \int_{t_0}^{t_1} \Big(\sum_i p_i\,\dot q_i - H(q, p)\Big)\,dt, \qquad \delta S = 0
```

q is fixed at the endpoints.

## Hamiltonian mechanics: consequences

### Properties of the bracket
- id: hc.props
- kind: definition
- tag: ← definition of the bracket
- rests on: hp.bracket

- antisymmetry: {F, G} = −{G, F}, so {F, G} = 0 ⇔ {G, F} = 0, and {F, F} = 0;
- linearity: {F, G + K} = {F, G} + {F, K};
- the product rule: {F, GK} = {F, G} K + G {F, K};
- the Jacobi identity: {F, {G, K}} + {G, {K, F}} + {K, {F, G}} = 0;
- basic brackets:

```math
\{q_i, q_j\} = 0, \qquad \{p_i, p_j\} = 0, \qquad \{q_i, p_j\} = \delta_{ij}
```

### Hamilton's equations
- id: hc.eqs
- kind: consequence
- tag: ← the law applied to qᵢ and pᵢ
- rests on: hp.motion, hc.props

```math
\dot q_i = \{q_i, H\} = \frac{\partial H}{\partial p_i}, \qquad \dot p_i = \{p_i, H\} = -\frac{\partial H}{\partial q_i}
```

### Conservation of information
- id: hc.liouville
- kind: consequence
- tag: ← Hamilton's equations
- graph label: Liouville's theorem: information is conserved
- rests on: hc.eqs, sl.info

the flow through phase space neither compresses nor expands volume (Liouville's theorem). A region of states can change its shape but never shrinks, so trajectories cannot converge: this is the continuous form of "one arrow in, one arrow out" from State and law.

```math
\sum_i\left(\frac{\partial \dot q_i}{\partial q_i} + \frac{\partial \dot p_i}{\partial p_i}\right) = \sum_i\left(\frac{\partial^2 H}{\partial q_i\,\partial p_i} - \frac{\partial^2 H}{\partial p_i\,\partial q_i}\right) = 0
```

### Functions that depend on time explicitly
- id: hc.time
- kind: consequence
- tag: ← the law + chain rule
- rests on: hp.motion

for F(q, p, t)

```math
\dot F = \frac{\partial F}{\partial t} + \{F, H\}
```

### When a quantity is conserved
- id: hc.when
- kind: consequence
- tag: ← the above + antisymmetry
- rests on: hc.time, hc.props, sl.conserved

```math
\dot F = 0 \;\Longleftrightarrow\; \{H, F\} = \frac{\partial F}{\partial t}
```

If F does not depend on t explicitly:

```math
\dot F = 0 \;\Longleftrightarrow\; \{H, F\} = 0 \;\Longleftrightarrow\; \{F, H\} = 0
```

### Canonical transformation
- id: hc.canon
- kind: definition
- tag: definition
- rests on: hc.props

a change of variables (q, p) → (Q, P) that keeps the basic brackets.

```math
\{Q_i, Q_j\} = 0, \qquad \{P_i, P_j\} = 0, \qquad \{Q_i, P_j\} = \delta_{ij}
```

Then every Poisson bracket is the same in both sets of variables, the law keeps its form, and phase-space volume is preserved. Examples:

- A change of coordinates q → Q(q), such as Cartesian to polar, with the momenta transformed to match.
- The swap Q = p, P = −q: coordinates and momenta are on an equal footing.
- Motion itself: the flow of time is a continuous canonical transformation, generated by H (see below).

### Noether's theorem
- id: hc.noether
- kind: consequence
- tag: ← the above
- rests on: hc.canon, hc.when

every function F generates an infinitesimal canonical transformation δG = ε{G, F} (it keeps the brackets by the Jacobi identity). The transformation changes H by ε{H, F}, so F is conserved exactly when that change equals ε ∂F/∂t.

```math
\delta G = \varepsilon\,\{G, F\}, \qquad \dot F = 0 \;\Longleftrightarrow\; \delta H = \varepsilon\,\frac{\partial F}{\partial t}
```

If F does not depend on t explicitly, F is conserved exactly when its transformation leaves H unchanged: symmetries and conserved quantities come in pairs, both ways. If it does, H changes and the explicit time dependence compensates; example: Galilean boosts.

| Symmetry | Conserved generator |
| --- | --- |
| Shift in time | Energy H |
| Shift in space | Momentum |
| Rotation | Angular momentum |
| Galilean boost | K = tP − MX: the center of mass moves uniformly (K depends on t explicitly) |

### Poisson's theorem
- id: hc.poisson
- kind: consequence
- tag: ← the Jacobi identity
- rests on: hc.when, hc.props

the bracket of two conserved quantities is conserved.

```math
\frac{d}{dt}\{F, G\} = \{\dot F, G\} + \{F, \dot G\}
```

### Small transformations commute to first order
- id: hc.commute
- kind: consequence
- tag: ← δG = ε{G, F} + the Jacobi identity
- rests on: hc.noether

the mismatch between the two orders appears at second order, and it is again a transformation of this kind, generated by the bracket of the generators. If the bracket is a constant, it generates nothing, and the two transformations commute exactly.

```math
\delta_F A = \varepsilon\,\{A, F\}, \qquad \delta_F\,\delta_G A - \delta_G\,\delta_F A = \varepsilon\eta\,\{A, \{G, F\}\}
```

### Angular momentum algebra
- id: hc.angular
- kind: consequence
- tag: ← L = q × p, q Cartesian; basic brackets + product rule
- rests on: hc.props, hc.commute, hc.poisson

rotations about different axes do not commute; the mismatch of two small rotations about x and y is a rotation about z. By Poisson's theorem, if two components of L are conserved, so is the third.

```math
\{L_x, L_y\} = L_z, \qquad \{L_y, L_z\} = L_x, \qquad \{L_z, L_x\} = L_y
```

## Lagrangian

### Lagrangian
- id: lg.L
- kind: definition
- rests on: hp.H, hc.eqs
- stated: in the lead

The configuration-space view, convenient for relativity and field theory, where symmetries that mix space and time are seen directly in the action. When every momentum can be expressed through the velocities:

```math
L(q, \dot q) = \sum_i p_i\,\dot q_i - H
```

### Action in configuration space
- id: lg.action
- kind: consequence
- tag: ⇔ the law, ← action in phase space
- rests on: hp.action, lg.L

varying p in S gives q̇ᵢ = ∂H/∂pᵢ, the same relation that expresses p through q̇. Substituting it back leaves a functional of the path q(t) alone.

```math
S = \int_{t_0}^{t_1} L(q, \dot q)\,dt, \qquad \delta S = 0
```

q is fixed at the endpoints. The actual path makes S stationary; "least action" is the traditional name, but the stationary point need not be a minimum.

### Euler–Lagrange equations
- id: lg.el
- kind: consequence
- tag: ← δS = 0; integrate by parts, δqᵢ = 0 at the endpoints
- rests on: lg.action

```math
\frac{d}{dt}\frac{\partial L}{\partial \dot q_i} = \frac{\partial L}{\partial q_i}
```

### Momentum and force
- id: lg.pf
- kind: definition
- tag: definitions, agree with the Hamiltonian p
- rests on: lg.el

the canonical momentum and the generalized force, so the Euler–Lagrange equations read ṗᵢ = Fᵢ.

```math
p_i = \frac{\partial L}{\partial \dot q_i}, \qquad F_i = \frac{\partial L}{\partial q_i}
```

### Total derivatives do not matter
- id: lg.total
- kind: consequence
- tag: ← δS = 0 with q fixed at the endpoints
- rests on: lg.action

adding dΛ(q, t)/dt to L changes the action only by a boundary term, so the motion is the same.

```math
L' = L + \frac{d\Lambda(q, t)}{dt} \;\Longrightarrow\; S' = S + \Lambda\Big|_{t_0}^{t_1}, \qquad \delta S' = \delta S
```

### Noether's theorem, Lagrangian form
- id: lg.noether
- kind: consequence
- tag: ← Euler–Lagrange + the above
- rests on: lg.el, lg.total, lg.pf

if a transformation δqᵢ = ε fᵢ changes L at most by a total derivative, the charge Q is conserved. Along the actual path δL = d/dt(Σ pᵢ δqᵢ), because ṗᵢ = ∂L/∂qᵢ.

```math
\delta L = \varepsilon\,\frac{d\Lambda}{dt} \quad\Longrightarrow\quad Q = \sum_i p_i\,f_i - \Lambda = \text{const}
```

This is the form that carries over to fields: a symmetry of the action gives a conserved current.

- Shift of qᵢ, L does not depend on qᵢ (a cyclic coordinate): fᵢ = 1, Λ = 0, so pᵢ is conserved.
- Shift in time, L does not depend on t: fᵢ = q̇ᵢ, Λ = L, so the energy E = Σ pᵢq̇ᵢ − L = H is conserved.
- Galilean boost: see below.

## Galilean invariance

### Total momentum and centre of mass
- id: gi.cm
- kind: definition
- rests on: hp.phase
- stated: in the lead

n particles with Cartesian positions x_a, momenta p_a, masses m_a.

```math
M = \sum_a m_a, \qquad \vec P = \sum_a \vec p_a, \qquad \vec X = \frac{1}{M}\sum_a m_a \vec x_a
```

### Boost
- id: gi.boost
- kind: definition
- tag: definition
- rests on: gi.cm

adds velocity ε to every particle; it shifts every position by εt and every momentum by m_a ε.

```math
\delta\vec x_a = \vec\varepsilon\,t, \qquad \delta\vec p_a = m_a\,\vec\varepsilon
```

### Generator
- id: gi.gen
- kind: consequence
- tag: ← δG = ε{G, F} from Noether's theorem
- graph label: Generator of boosts
- rests on: gi.boost, hc.noether

it depends on time explicitly.

```math
\vec K = t\,\vec P - M\vec X, \qquad \delta G = \{G,\ \vec\varepsilon\cdot\vec K\}
```

### Principle of relativity
- id: gi.rel
- kind: requirement
- tag: requirement
- rests on: gi.gen, hc.when

the laws are the same in all frames moving uniformly relative to each other, that is, K is conserved.

### When K is conserved
- id: gi.when
- kind: consequence
- tag: ← functions that depend on time explicitly; the condition must hold at every t
- rests on: gi.rel, hc.time

```math
\dot{\vec K} = \vec P + t\,\{\vec P, H\} - \{M\vec X, H\} = 0 \;\Longleftrightarrow\; \{\vec P, H\} = 0 \;\text{ and }\; \sum_a m_a\,\frac{\partial H}{\partial \vec p_a} = \vec P
```

### Form of H
- id: gi.form
- kind: consequence
- tag: ← the two conditions, in center-of-mass and relative variables
- graph label: Galilean-invariant form of H
- rests on: gi.when

the center of mass moves freely, and H_int depends only on relative positions x_a − x_b and relative velocities p_a/m_a − p_b/m_b, which a boost does not change.

```math
H = \frac{\vec P^{\,2}}{2M} + H_{\text{int}}
```

### The center of mass moves uniformly
- id: gi.uniform
- kind: consequence
- tag: ← K is conserved
- rests on: gi.rel

```math
M\vec X - t\,\vec P = \text{const} \;\Longrightarrow\; \vec X(t) = \vec X(0) + \frac{\vec P}{M}\,t
```

### H changes
- id: gi.change
- kind: consequence
- tag: ← Noether's theorem: δH = ε·∂K/∂t
- graph label: A boost changes H
- rests on: gi.gen, hc.noether

a boost changes the kinetic energy of the center of mass; the explicit time dependence of K compensates.

```math
\delta H = \vec\varepsilon\cdot\vec P
```

### In the Lagrangian
- id: gi.lag
- kind: consequence
- tag: ← δẋ_a = ε
- graph label: Boosts in the Lagrangian
- rests on: gi.boost, lg.noether, gi.gen

only the center-of-mass term ½MẊ² changes, and by a total derivative. Noether's theorem in Lagrangian form, with δx_a = εt and Λ = ε·MX, gives back the same charge: Σ p_a·εt − ε·MX = ε·K.

```math
\delta L = M\,\dot{\vec X}\cdot\vec\varepsilon = \frac{d}{dt}\big(\vec\varepsilon\cdot M\vec X\big)
```

### The generators of boosts and translations do not commute
- id: gi.algebra
- kind: consequence
- tag: ← {x_ai, p_bj} = δ_ab δ_ij
- rests on: gi.gen, hc.commute

their bracket is the constant −M. A constant generates nothing, so the transformations themselves commute (← small transformations commute to first order), unlike rotations; but the total mass appears in the algebra of the symmetries, and in quantum mechanics it shows up as a phase.

```math
\{K_i, P_j\} = -M\,\delta_{ij}
```

## Special case: H = T + V

### Special case: H = T + V
- id: tv.H
- kind: special case
- rests on: hp.H
- stated: in the lead

Kinetic plus potential energy, written through momenta, in Cartesian coordinates:

```math
H = \sum_i \frac{p_i^{2}}{2 m_i} + V(q)
```

### Newton's second law
- id: tv.newton
- kind: consequence
- tag: ← the law applied to qᵢ and pᵢ
- rests on: tv.H, hc.eqs

```math
\dot q_i = \frac{p_i}{m_i}, \qquad \dot p_i = -\frac{\partial V}{\partial q_i} = F_i \;\Longrightarrow\; m_i\,\ddot q_i = F_i
```

### Lagrangian
- id: tv.L
- kind: consequence
- tag: ← L = Σ pᵢq̇ᵢ − H, with pᵢ = mᵢq̇ᵢ from the law applied to qᵢ
- graph label: L = T − V
- rests on: tv.H, lg.L

```math
L = \sum_i \tfrac{1}{2}\, m_i \dot q_i^{2} - V(q) = T - V
```

Euler–Lagrange: pᵢ = mᵢq̇ᵢ and ∂L/∂qᵢ = −∂V/∂qᵢ, so mᵢq̈ᵢ = Fᵢ, Newton's second law again.

### Galilean invariance
- id: tv.gal
- kind: consequence
- tag: ← When K is conserved
- graph label: Galilean invariance of T + V; Newtonian gravity
- rests on: tv.H, gi.when

if V depends only on differences x_a − x_b, then {P, H} = 0, and Σ m_a ∂H/∂p_a = Σ p_a = P. Both conditions hold. Newtonian gravity is of this kind: every pair of masses contributes the potential energy

```math
V_{ab} = -\,\frac{G\,m_a m_b}{|\vec x_a - \vec x_b|}
```

### Kinetic energy is a metric
- id: tv.metric
- kind: consequence
- tag: ← L = T in arbitrary coordinates; indices up, summed
- rests on: tv.L, lg.el

in polar, spherical or any other coordinates, T is a quadratic form in the velocities, and its coefficients g_ij(q) are the metric. The Euler–Lagrange equations for free motion are the geodesic equation. The Γ terms are the apparent forces of the coordinates (the centrifugal r φ̇² in polar coordinates); in general relativity gravity itself becomes such a term.

```math
L = \tfrac12\,m\,g_{ij}(q)\,\dot q^i\dot q^j \;\Longrightarrow\; \ddot q^i + \Gamma^i_{jk}\,\dot q^j\dot q^k = 0, \qquad \Gamma^i_{jk} = \tfrac12\,g^{il}\big(\partial_j g_{lk} + \partial_k g_{lj} - \partial_l g_{jk}\big)
```

### Small oscillations
- id: tv.osc
- kind: consequence
- tag: ← Taylor expansion of V near a minimum; masses scaled to equal m
- rests on: tv.H, hc.eqs

V becomes quadratic, and a rotation of coordinates to the eigenvectors of V_ij = ∂²V/∂qᵢ∂q_j (normal modes) splits the motion into independent harmonic oscillators; ω_k² are the eigenvalues of V_ij/m. Each one is a rotation in its own phase-space plane with frequency ω_k.

```math
H \approx \sum_i \frac{p_i^2}{2m} + \frac12\sum_{i,j} V_{ij}\,q_i q_j = \sum_k \Big(\frac{P_k^2}{2m} + \frac{m\,\omega_k^2 Q_k^2}{2}\Big), \qquad Q_k(t) = A_k\cos(\omega_k t + \phi_k)
```

Example: a chain of N masses on springs. Its normal modes are standing waves, and as N → ∞ the chain becomes a field obeying the wave equation. A field is a system of infinitely many oscillators.

## Hamilton–Jacobi: action as a function of the endpoint

### Action as a function of the endpoint
- id: hj.S
- kind: definition
- tag: definition, Hamilton's principal function
- rests on: lg.action

S(q, t) is the action ∫L dt along the actual path from a fixed (q₀, t₀) to (q, t).

### Its derivatives
- id: hj.der
- kind: consequence
- tag: ← move the endpoint of the actual path: since Euler–Lagrange holds along it, only the endpoint contributes, δS = Σ pᵢδqᵢ; and dS/dt = L = Σ pᵢq̇ᵢ − H
- graph label: Derivatives of the action: p and −H
- rests on: hj.S, lg.el, lg.pf, lg.L

```math
\frac{\partial S}{\partial q_i} = p_i, \qquad \frac{\partial S}{\partial t} = -H
```

### Hamilton–Jacobi equation
- id: hj.eq
- kind: consequence
- tag: ← the above
- rests on: hj.der

one first-order partial differential equation for one function S(q, t) instead of 2dn equations of motion.

```math
\frac{\partial S}{\partial t} + H\Big(q, \frac{\partial S}{\partial q}, t\Big) = 0
```

### Conserved energy
- id: hj.energy
- kind: consequence
- tag: ← H does not depend on t
- graph label: Hamilton–Jacobi with conserved energy
- rests on: hj.eq

S = W(q) − Et with H(q, ∂W/∂q) = E.

### Free particle
- id: hj.free
- kind: consequence
- tag: ← the above, V = 0, one coordinate
- graph label: Free particle: S = px − Et
- rests on: hj.energy

a solution is W = px. In quantum mechanics S/ħ becomes the phase of a plane wave.

```math
S = p\,x - \frac{p^2}{2m}\,t
```

### Trajectories are orthogonal to S = const
- id: hj.orth
- kind: consequence
- tag: ← p = ∂S/∂q, H = T + V, Cartesian coordinates
- rests on: hj.der, tv.H

the velocity is along the gradient of S. Mechanics looks like the geometric optics of a wave whose fronts are S = const; quantum mechanics supplies the wave.

```math
m\,\dot{\vec x} = \vec p = \nabla S
```
