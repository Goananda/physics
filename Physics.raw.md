# Physics

Nov 29, 2026 · @Ananda

## Theories

- Classical mechanics: particles and fields
  - Special relativity
  - Electromagnetism: Maxwell's electrodynamics
  - Gravity: Newton's law, V = −GMm/r → general relativity
- Quantum mechanics
- Quantum gravity
  - Black hole information paradox
- Statistical mechanics

## State and law

General principles, true for any deterministic system, from a coin to a planet.

- **State** (definition): everything one needs to know to predict the future. All possible states form the state space.
- **Law** (definition): the rule that moves the state forward in time.
- **Conservation of information** (requirement on any law): one arrow in, one arrow out. Trajectories never merge or split, so the present state determines both the future and the past.
  - Caveat, chaos: the law stays deterministic, but small errors in the initial state grow, so prediction fails in practice.
- **Conserved quantity** (definition): a function on the state space that stays constant along every trajectory.

## Hamiltonian mechanics: postulates

**Phase space** (postulate): in mechanics the state is a point (q, p). Here q stands for any coordinates (positions, angles, and so on) and p for their momenta; with d spatial dimensions and n particles there are d·n of each.

```latex
\dim(\text{phase space}) = 2\,d\,n
```

**Hamiltonian** (postulate): a function on phase space, H(q, p). It is the energy of the system.

**Law of motion** (postulate): for any function F(q, p)

```latex
\dot F = \{F, H\}
```

**Action in phase space** (⇔ the law): treat q(t) and p(t) as independent paths; the actual motion makes the action stationary.

```latex
A = \int_{t_0}^{t_1} \Big(\sum_i p_i\,\dot q_i - H(q, p)\Big)\,dt, \qquad \delta A = 0
```

q is fixed at the endpoints.

```latex
A' = \int_{t_0}^{t_1} \Big(-\sum_i q_i\,\dot p_i - H(q, p)\Big)\,dt, \qquad \delta A' = 0
```

p is fixed at the endpoints.

## Consequences

**Conservation of information** (← the law, through Hamilton's equations): the flow through phase space neither compresses nor expands volume (Liouville's theorem). So the requirement "one arrow in, one arrow out" from State and law holds automatically.

```latex
\sum_i\left(\frac{\partial \dot q_i}{\partial q_i} + \frac{\partial \dot p_i}{\partial p_i}\right) = \sum_i\left(\frac{\partial^2 H}{\partial q_i\,\partial p_i} - \frac{\partial^2 H}{\partial p_i\,\partial q_i}\right) = 0
```

**When a quantity is conserved** (← the law + definition of a conserved quantity; the bracket is antisymmetric):

```latex
\dot F = 0 \;\Longleftrightarrow\; \{F, H\} = 0 \;\Longleftrightarrow\; \{H, F\} = 0
```

**Energy conservation** (← the above): {H, H} = 0, so H is conserved since H(q, p) does not depend on time explicitly.

**Noether's theorem** (← the law): every function F generates a transformation of phase space. That transformation leaves H unchanged exactly when F is conserved, so symmetries and conserved quantities come in pairs, both ways.

```latex
\delta G = \varepsilon\,\{G, F\}, \qquad \delta H = \varepsilon\,\{H, F\} = 0 \;\Longleftrightarrow\; \dot F = 0
```

| Symmetry of H | Conserved generator |
| --- | --- |
| Shift in time | Energy H |
| Shift in space | Momentum |
| Rotation | Angular momentum |

**Angular momentum algebra** (← L = q × p, q Cartesian): rotations about different axes do not commute.

```latex
\{L_x, L_y\} = L_z, \qquad \{L_y, L_z\} = L_x, \qquad \{L_z, L_x\} = L_y
```

## Special case: H = T + V

Kinetic plus potential energy, written through momenta:

```latex
H = \sum_i \frac{p_i^{2}}{2 m_i} + V(q)
```

**Newton's second law** (← the law applied to qᵢ and pᵢ):

```latex
\dot q_i = \frac{p_i}{m_i}, \qquad \dot p_i = -\frac{\partial V}{\partial q_i} = F_i \;\Longrightarrow\; m_i\,\ddot q_i = F_i
```

## Lagrangian

The configuration-space view, convenient for relativity and field theory, where symmetries that mix space and time are seen directly in the action. When every momentum can be expressed through the velocities:

```latex
L(q, \dot q) = \sum_i p_i\,\dot q_i - H
```

For H = T + V the law applied to qᵢ gives the velocity; only the kinetic term depends on pᵢ:

```latex
\dot q_i = \{q_i, H\} = \frac{\partial H}{\partial p_i} = \frac{p_i}{m_i} \;\Longrightarrow\; p_i = m_i\,\dot q_i
```

```latex
L = \sum_i \tfrac{1}{2}\, m_i \dot q_i^{2} - V(q) = T - V
```

## Electromagnetism

A particle of charge e in static fields, SI units. x is the Cartesian position, a particular choice of q. φ is the electric potential, so eφ is the potential energy.

**Fields from potentials** (definition):

```latex
\vec E = -\nabla\varphi, \qquad \vec B = \nabla\times\vec A
```

**Gauge freedom** (← ∇ × ∇S = 0): the vector potential is fixed only up to a gradient. The fields, and so the motion, do not change.

```latex
\vec A\,' = \vec A + \nabla S \;\Rightarrow\; \nabla\times\vec A\,' = \nabla\times\vec A + \underbrace{\nabla\times\nabla S}_{=\,0} = \vec B
```

**Hamiltonian** (postulate, minimal coupling): the momentum enters only through p − eA.

```latex
H = \frac{(\vec p - e\vec A)^2}{2m} + e\,\varphi(\vec x)
```

**Canonical and kinetic momentum** (← the law applied to x): the velocity is set by p − eA, so the canonical momentum is not mv.

```latex
m\,\dot{\vec x} = \vec p - e\vec A \quad\Longrightarrow\quad \vec p = m\vec v + e\vec A
```

**Lorentz force** (← the law applied to x and p):

```latex
m\,\ddot{\vec x} = \vec F = e\,(\vec E + \vec v\times\vec B)
```

**The magnetic force does no work** (← v × B ⟂ v): only E changes the speed. The conserved energy is H = ½mv² + eφ, with no magnetic term. The Coriolis force is the mechanical analogue: also of the form v × (something), also perpendicular to v.

**Lagrangian** (← L = Σ pᵢẋᵢ − H, with p = mv + eA):

```latex
L = \frac{m}{2}\,\dot x_i\dot x_i + e\,A_i(\vec x)\,\dot x_i - e\,\varphi(\vec x)
```

**Gauge freedom in L** (← the gauge transformation): L changes by a total time derivative, so the action changes only by a boundary term and the motion stays the same.

```latex
L\,' - L = e\,\dot x_i\,\partial_i S = e\,\frac{dS}{dt}
```
