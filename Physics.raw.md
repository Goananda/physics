# Physics

Nov 30, 2026 · @Ananda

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

**Poisson bracket** (definition): for any two functions on phase space

```latex
\{F, G\} = \sum_i \left(\frac{\partial F}{\partial q_i}\frac{\partial G}{\partial p_i} - \frac{\partial F}{\partial p_i}\frac{\partial G}{\partial q_i}\right)
```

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

**Properties of the bracket** (← definition of the bracket):

- antisymmetry: {F, G} = −{G, F}, so {F, G} = 0 ⇔ {G, F} = 0, and {F, F} = 0;
- linearity and the product rule: {F, GK} = {F, G} K + G {F, K};
- the Jacobi identity: {F, {G, K}} + {G, {K, F}} + {K, {F, G}} = 0;
- basic brackets:

```latex
\{q_i, q_j\} = 0, \qquad \{p_i, p_j\} = 0, \qquad \{q_i, p_j\} = \delta_{ij}
```

**Hamilton's equations** (← the law applied to qᵢ and pᵢ):

```latex
\dot q_i = \{q_i, H\} = \frac{\partial H}{\partial p_i}, \qquad \dot p_i = \{p_i, H\} = -\frac{\partial H}{\partial q_i}
```

**Conservation of information** (← Hamilton's equations): the flow through phase space neither compresses nor expands volume (Liouville's theorem). So the requirement "one arrow in, one arrow out" from State and law holds automatically.

```latex
\sum_i\left(\frac{\partial \dot q_i}{\partial q_i} + \frac{\partial \dot p_i}{\partial p_i}\right) = \sum_i\left(\frac{\partial^2 H}{\partial q_i\,\partial p_i} - \frac{\partial^2 H}{\partial p_i\,\partial q_i}\right) = 0
```

**Functions that depend on time explicitly** (← the law + chain rule): for F(q, p, t)

```latex
\dot F = \frac{\partial F}{\partial t} + \{F, H\}
```

**When a quantity is conserved** (← the above + antisymmetry):

```latex
\dot F = 0 \;\Longleftrightarrow\; \{H, F\} = \frac{\partial F}{\partial t}
```

If F does not depend on t explicitly:

```latex
\dot F = 0 \;\Longleftrightarrow\; \{H, F\} = 0 \;\Longleftrightarrow\; \{F, H\} = 0
```

**Noether's theorem** (← the above): every function F generates a transformation of phase space, and the transformation changes H by ε{H, F}. So F is conserved exactly when that change equals ε ∂F/∂t.

```latex
\delta G = \varepsilon\,\{G, F\}, \qquad \dot F = 0 \;\Longleftrightarrow\; \delta H = \varepsilon\,\frac{\partial F}{\partial t}
```

If F does not depend on t explicitly, F is conserved exactly when its transformation leaves H unchanged: symmetries and conserved quantities come in pairs, both ways. If it does, H changes and the explicit time dependence compensates; example: Galilean boosts.

| Symmetry | Conserved generator |
| --- | --- |
| Shift in time | Energy H |
| Shift in space | Momentum |
| Rotation | Angular momentum |
| Galilean boost | K = tP − MX: the center of mass moves uniformly (K depends on t explicitly) |

**Poisson's theorem** (← the Jacobi identity): the bracket of two conserved quantities is conserved.

```latex
\frac{d}{dt}\{F, G\} = \{\dot F, G\} + \{F, \dot G\}
```

**Angular momentum algebra** (← L = q × p, q Cartesian; basic brackets + product rule): rotations about different axes do not commute. By Poisson's theorem, if two components of L are conserved, so is the third.

```latex
\{L_x, L_y\} = L_z, \qquad \{L_y, L_z\} = L_x, \qquad \{L_z, L_x\} = L_y
```

## Lagrangian

The configuration-space view, convenient for relativity and field theory, where symmetries that mix space and time are seen directly in the action. When every momentum can be expressed through the velocities:

```latex
L(q, \dot q) = \sum_i p_i\,\dot q_i - H
```

**Action in configuration space** (⇔ the law, ← action in phase space): varying p in A gives q̇ᵢ = ∂H/∂pᵢ, the same relation that expresses p through q̇. Substituting it back leaves a functional of the path q(t) alone.

```latex
A = \int_{t_0}^{t_1} L(q, \dot q)\,dt, \qquad \delta A = 0
```

q is fixed at the endpoints. The actual path makes A stationary; "least action" is the traditional name, but the stationary point need not be a minimum.

**Euler–Lagrange equations** (← δA = 0; integrate by parts, δqᵢ = 0 at the endpoints):

```latex
\frac{d}{dt}\frac{\partial L}{\partial \dot q_i} = \frac{\partial L}{\partial q_i}
```

**Momentum and force** (definitions, agree with the Hamiltonian p): the canonical momentum and the generalized force, so the Euler–Lagrange equations read ṗᵢ = Fᵢ.

```latex
p_i = \frac{\partial L}{\partial \dot q_i}, \qquad F_i = \frac{\partial L}{\partial q_i}
```

**Cyclic coordinate** (← Euler–Lagrange): if L does not depend on qᵢ, then pᵢ is conserved. This is Noether's theorem for a shift of qᵢ, in Lagrangian form.

## Canonical transformations and Hamilton–Jacobi

New coordinates on phase space, chosen so that the motion becomes simple.

**Canonical transformation** (definition): a change of variables (q, p) → (Q, P) that keeps the basic brackets.

```latex
\{Q_i, Q_j\} = 0, \qquad \{P_i, P_j\} = 0, \qquad \{Q_i, P_j\} = \delta_{ij}
```

Then every Poisson bracket is the same in both sets of variables, the law keeps its form, and phase-space volume is preserved (Liouville's theorem holds in any canonical variables). Examples:

- A change of coordinates q → Q(q), such as Cartesian to polar, with the momenta transformed to match.
- The swap Q = p, P = −q: coordinates and momenta are on an equal footing.
- The transformations generated by F in Noether's theorem: infinitesimal canonical transformations.
- Motion itself, generated by H: the flow of time is a continuous canonical transformation.

**Generating function** (← action in phase space): two actions give the same motion if their integrands differ by a total time derivative.

```latex
\sum_i p_i\,\dot q_i - H = \sum_i P_i\,\dot Q_i - K + \frac{dF}{dt}
```

With F = F₂(q, P, t) − Σ QᵢPᵢ, the old and new variables and the new Hamiltonian K follow from one function F₂:

```latex
p_i = \frac{\partial F_2}{\partial q_i}, \qquad Q_i = \frac{\partial F_2}{\partial P_i}, \qquad K = H + \frac{\partial F_2}{\partial t}
```

F₂ = Σ qᵢPᵢ gives the identity.

**Action as a function of the endpoint** (definition, Hamilton's principal function): S(q, t) is the action ∫L dt along the actual path from a fixed (q₀, t₀) to (q, t).

**Its derivatives** (← move the endpoint of the actual path: since Euler–Lagrange holds along it, only the endpoint contributes, δS = Σ pᵢδqᵢ; and dS/dt = L = Σ pᵢq̇ᵢ − H):

```latex
\frac{\partial S}{\partial q_i} = p_i, \qquad \frac{\partial S}{\partial t} = -H
```

**Hamilton–Jacobi equation** (← the above): one first-order equation for one function S(q, t) instead of 2dn equations of motion.

```latex
\frac{\partial S}{\partial t} + H\Big(q, \frac{\partial S}{\partial q}, t\Big) = 0
```

**Solving the motion** (← generating function with K = 0): take a complete solution S(q, α, t) with n independent constants αᵢ and use it as F₂ with new momenta P = α. Then K = H + ∂S/∂t = 0, so the new coordinates are constant too. Solving for q gives q(t):

```latex
\frac{\partial S}{\partial \alpha_i} = \beta_i = \text{const}, \qquad p_i = \frac{\partial S}{\partial q_i}
```

**Conserved energy** (← H does not depend on t): S = W(q) − Et with H(q, ∂W/∂q) = E. If the equation splits into one equation per coordinate (separation of variables), each separation constant is a conserved quantity and the problem is solved by quadratures.

## Galilean boosts

n particles with Cartesian positions x_a, momenta p_a, masses m_a.

```latex
M = \sum_a m_a, \qquad \vec P = \sum_a \vec p_a, \qquad \vec X = \frac{1}{M}\sum_a m_a \vec x_a
```

**Boost** (definition): shifts every position by εt and every momentum by m_a ε.

```latex
\delta\vec x_a = \vec\varepsilon\,t, \qquad \delta\vec p_a = m_a\,\vec\varepsilon
```

**Generator** (← δG = ε{G, F} from Noether's theorem): it depends on time explicitly.

```latex
\vec K = t\,\vec P - M\vec X, \qquad \delta G = \{G,\ \vec\varepsilon\cdot\vec K\}
```

**When K is conserved** (← functions that depend on time explicitly; the condition must hold at every t): H does not change under shifts, and the center of mass moves with velocity P/M.

```latex
\dot{\vec K} = \vec P + t\,\{\vec P, H\} - \{M\vec X, H\} = 0 \;\Longleftrightarrow\; \{\vec P, H\} = 0 \;\text{ and }\; \sum_a m_a\,\frac{\partial H}{\partial \vec p_a} = \vec P
```

**Form of H** (← the two conditions, in center-of-mass and relative variables): the center of mass moves freely, and H_int depends only on relative positions x_a − x_b and relative velocities p_a/m_a − p_b/m_b.

```latex
H = \frac{\vec P^{\,2}}{2M} + H_{\text{int}}
```

**A boost adds velocity ε to every particle** (← form of H): relative variables do not change, so neither does H_int; only Ẋ = P/M changes, by ε.

**The center of mass moves uniformly** (← K is conserved):

```latex
M\vec X - t\,\vec P = \text{const} \;\Longrightarrow\; \vec X(t) = \vec X(0) + \frac{\vec P}{M}\,t
```

**H changes** (← Noether's theorem: δH = ε·∂K/∂t): a boost changes the kinetic energy of the center of mass; the explicit time dependence of K compensates.

```latex
\delta H = \vec\varepsilon\cdot\vec P
```

**In the Lagrangian** (← δẋ_a = ε): relative positions and velocities do not change, only the center-of-mass term ½MẊ² does. L changes by a total time derivative, as under a gauge transformation, so the motion is the same.

```latex
\delta L = M\,\dot{\vec X}\cdot\vec\varepsilon = \frac{d}{dt}\big(\vec\varepsilon\cdot M\vec X\big)
```

**Boosts and translations do not commute** (← {x_ai, p_bj} = δ_ab δ_ij): the total mass appears in the algebra of the symmetries.

```latex
\{K_i, P_j\} = -M\,\delta_{ij}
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

**Lagrangian** (← L = Σ pᵢq̇ᵢ − H, with pᵢ = mᵢq̇ᵢ from the law applied to qᵢ):

```latex
L = \sum_i \tfrac{1}{2}\, m_i \dot q_i^{2} - V(q) = T - V
```

Euler–Lagrange: pᵢ = mᵢq̇ᵢ and ∂L/∂qᵢ = −∂V/∂qᵢ, so mᵢq̈ᵢ = Fᵢ, Newton's second law again.

**Free particle, Hamilton–Jacobi** (V = 0, one coordinate):

```latex
\frac{\partial S}{\partial t} + \frac{1}{2m}\Big(\frac{\partial S}{\partial q}\Big)^2 = 0, \qquad S = \alpha q - \frac{\alpha^2 t}{2m}
```

```latex
\beta = \frac{\partial S}{\partial \alpha} = q - \frac{\alpha t}{m} \;\Longrightarrow\; q(t) = \beta + \frac{\alpha}{m}\,t, \qquad p = \frac{\partial S}{\partial q} = \alpha
```

**Trajectories are orthogonal to S = const** (← p = ∂S/∂q): in Cartesian coordinates the velocity is along the gradient of S.

```latex
m\,\dot{\vec x} = \vec p = \nabla S
```

**Galilean boosts** (← When K is conserved): if V depends only on differences x_a − x_b, then {P, H} = 0, and Σ m_a ∂H/∂p_a = Σ p_a = P. Both conditions hold.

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
