# Physics

Nov 30, 2026 · @Ananda

## Next theories

- Classical field theory
  - Special relativity
  - Electromagnetism: Maxwell's equations
  - Gravity: Newton's law, V = −GMm/r → general relativity
- Cosmology
- Statistical mechanics: entropy and information
- Quantum field theory: the Standard Model
- Quantum gravity
  - Black hole information paradox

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
- linearity: {F, G + K} = {F, G} + {F, K};
- the product rule: {F, GK} = {F, G} K + G {F, K};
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

## Quantum mechanics: postulates

**State** (postulate): a unit vector in a complex vector space (Hilbert space).

```latex
\langle A|A\rangle = 1, \qquad \langle B|A\rangle = \langle A|B\rangle^{*}
```

**Basis and components** (definition): in an orthonormal basis |i⟩, the components of a vector are its inner products with the basis vectors. Σ|i⟩⟨i| can be inserted anywhere without changing anything.

```latex
\langle i|j\rangle = \delta_{ij}, \qquad \alpha_j = \langle j|A\rangle \;\Longrightarrow\; |A\rangle = \sum_i |i\rangle\langle i|A\rangle, \qquad \langle A| = \sum_i \langle A|i\rangle\langle i|
```

**Linear operator** (definition): M|A⟩ = |B⟩. In a basis it is a matrix:

```latex
\beta_i = \sum_j m_{ij}\,\alpha_j, \qquad m_{ij} \equiv \langle i|M|j\rangle
```

**Hermitian operator** (definition): M† maps bras the way M maps kets. M is Hermitian when it equals its own conjugate.

```latex
M|A\rangle = |B\rangle \iff \langle A|M^{\dagger} = \langle B|, \qquad (M^{\dagger})_{ij} = m_{ji}^{*}, \qquad M = M^{\dagger} \iff m_{ij} = m_{ji}^{*}
```

**Observables** (postulate): every measurable quantity is a Hermitian operator L. The possible results are its eigenvalues λᵢ.

```latex
L|\lambda_i\rangle = \lambda_i\,|\lambda_i\rangle
```

**Probabilities** (postulate, Born rule): the probability of getting λᵢ in the state |A⟩ is the squared modulus of the amplitude ⟨λᵢ|A⟩.

```latex
P(\lambda_i) = \langle A|\lambda_i\rangle\langle\lambda_i|A\rangle = |\langle\lambda_i|A\rangle|^2
```

**Measurement** (postulate): a measurement that gives λᵢ leaves the system in |λᵢ⟩. So the apparatus that measures a state also prepares it, and repeating the measurement gives the same result. This "collapse" is expected to follow from the Schrödinger evolution of system + apparatus as one system.

**Composite system** (postulate): the state space of two systems A and I is the tensor product. Its basis is all pairs |a i⟩, orthonormal because states that differ in either subsystem are distinguishable. A general state is any combination of them.

```latex
S_{AI} = S_A \otimes S_I, \qquad \dim S_{AI} = D_A \cdot D_I, \qquad \langle b\,j|a\,i\rangle = \delta_{ab}\,\delta_{ij}, \qquad |\Psi\rangle = \sum_{a,i} \psi_{ai}\,|a\,i\rangle
```

**Identical particles** (postulate): swapping two identical particles leaves the state unchanged up to a sign. Bosons take +, fermions take −.

```latex
\psi(\dots, x_i, \dots, x_j, \dots) = \pm\,\psi(\dots, x_j, \dots, x_i, \dots)
```

**Evolution** (postulate): between measurements, an isolated system evolves by a linear operator U(t). U(t) is the same for every initial state and is set by the system.

```latex
|\Psi(t)\rangle = U(t)\,|\Psi(0)\rangle
```

**Conservation of information** (postulate, the "minus first law"): distinguishable states stay distinguishable.

```latex
\langle\Psi(0)|\Phi(0)\rangle = 0 \;\Longrightarrow\; \langle\Psi(t)|\Phi(t)\rangle = 0
```

## Quantum mechanics: consequences

**Results are real** (← L = L†):

```latex
\lambda\,\langle\lambda|\lambda\rangle = \langle\lambda|L|\lambda\rangle = \lambda^{*}\langle\lambda|\lambda\rangle \;\Longrightarrow\; \lambda = \lambda^{*}
```

**Eigenvectors form an orthonormal basis** (← L = L†): eigenvectors with different eigenvalues are orthogonal. Eigenvectors with equal eigenvalues can be chosen orthogonal.

```latex
(\lambda_i - \lambda_j)\,\langle\lambda_j|\lambda_i\rangle = 0
```

**Spectral decomposition** (← orthonormal eigenbasis): an observable is a sum of projectors Π_λ onto its eigenspaces. This is the Born rule for degenerate eigenvalues: the probability adds over the eigenspace, and the measurement projects onto it.

```latex
L = \sum_\lambda \lambda\,\Pi_\lambda, \qquad \Pi_\lambda = \sum_{L|i\rangle = \lambda|i\rangle} |i\rangle\langle i|, \qquad P(\lambda) = \langle\psi|\Pi_\lambda|\psi\rangle, \qquad |\psi\rangle \to \frac{\Pi_\lambda|\psi\rangle}{\sqrt{P(\lambda)}}
```

**Orthogonal ⇔ distinguishable** (← the above + probabilities): two states are orthogonal exactly when one measurement tells them apart with certainty. This is not perpendicularity in space: ↑ and ↓ give orthogonal states.

**Compatible observables** (← measurement): L and M can be measured together exactly when they commute, that is, when their commutator [L, M] = LM − ML vanishes. A joint measurement leaves the system in a common eigenvector, so the two must share an eigenbasis.

```latex
LM|i\rangle = l_i m_i|i\rangle = ML|i\rangle \;\text{ for every } |i\rangle \quad\Longleftrightarrow\quad [L, M] = 0
```

**Observables of a subsystem** (← composite system): act on their own index and leave the other one unchanged. So observables of different subsystems commute and can be measured together.

```latex
[L_A, M_I] = 0
```

**Product and entangled states** (definition): in a product state the coefficients factorize, and each subsystem has a state of its own. Any other state is entangled: no state can be assigned to either subsystem alone.

```latex
\psi_{ai} = \alpha_a\,\beta_i \quad\Longleftrightarrow\quad |\Psi\rangle = \Big(\sum_a \alpha_a|a\rangle\Big)\otimes\Big(\sum_i \beta_i|i\rangle\Big)
```

**Pauli exclusion** (← identical particles, fermions): two fermions cannot be in the same state.

```latex
\psi(x, x) = -\psi(x, x) = 0
```

**Probabilities sum to 1** (← unit state + inserting Σ|λᵢ⟩⟨λᵢ|):

```latex
\sum_i P(\lambda_i) = \sum_i \langle A|\lambda_i\rangle\langle\lambda_i|A\rangle = \langle A|A\rangle = 1
```

**Overall phase is unobservable** (← probabilities): |A⟩ and e^(iφ)|A⟩ give the same probabilities. The relative phase between components does change them.

**Average** (← probabilities; αᵢ = ⟨λᵢ|A⟩): the average of an observable is the operator sandwiched between the state's bra and ket.

```latex
\langle L\rangle = \sum_i \lambda_i\,P(\lambda_i) = \sum_{i,j} \alpha_j^{*}\alpha_i\,\lambda_i\,\langle\lambda_j|\lambda_i\rangle = \langle A|L|A\rangle
```

**Uncertainty principle** (← average + Cauchy–Schwarz): the spreads of two observables are bounded by their commutator. Compatible observables can both be sharp; non-commuting ones cannot.

```latex
\Delta A = \sqrt{\langle A^2\rangle - \langle A\rangle^2}, \qquad \Delta A\,\Delta B \;\ge\; \tfrac12\,\big|\langle[A, B]\rangle\big|
```

```latex
|\alpha\rangle = (A - \langle A\rangle)|\psi\rangle,\quad |\beta\rangle = (B - \langle B\rangle)|\psi\rangle: \qquad \Delta A^2\,\Delta B^2 = \langle\alpha|\alpha\rangle\langle\beta|\beta\rangle \ge |\langle\alpha|\beta\rangle|^2 \ge \big(\mathrm{Im}\,\langle\alpha|\beta\rangle\big)^2 = \tfrac14\,\big|\langle[A, B]\rangle\big|^2
```

**Wave function** (definition): the components of the state in a basis labelled by the eigenvalues of commuting observables.

```latex
\psi(a, b, \dots) = \langle a\,b\dots|\Psi\rangle, \qquad \langle L\rangle = \sum_{a, a'} \psi^{*}(a')\,L_{a'a}\,\psi(a)
```

**Correlation** (definition): zero in every product state. So a nonzero correlation between observables of two subsystems means entanglement.

```latex
C(L, M) = \langle LM\rangle - \langle L\rangle\langle M\rangle, \qquad \text{product state:}\quad \langle LM\rangle = \langle L\rangle\langle M\rangle
```

**Density matrix** (← average of an observable of subsystem A in a composite state): everything A can know about its subsystem. Bob's variables are summed over.

```latex
\rho_{aa'} = \sum_b \psi(a, b)\,\psi^{*}(a', b), \qquad \langle L\rangle = \mathrm{Tr}(\rho L)
```

**Entanglement test** (← density matrix): for a product state ρ = |ψ_A⟩⟨ψ_A| has one eigenvalue 1 and the rest 0. The more nonzero eigenvalues, the stronger the entanglement; in a maximally entangled state all of them equal 1/N.

**Mixed states** (definition, ← density matrix): a density matrix also describes a statistical mixture of states with probabilities pᵢ. It is Hermitian, non-negative and has unit trace; the state is pure exactly when ρ² = ρ.

```latex
\rho = \sum_i p_i\,|\psi_i\rangle\langle\psi_i|, \qquad \mathrm{Tr}\,\rho = 1, \qquad \rho^2 = \rho \iff \text{pure}, \qquad \rho(t) = U\rho\,U^{\dagger}
```

**Entanglement entropy** (definition): measures how mixed ρ is, and for a subsystem of a pure state, how entangled it is. Zero for a product state, ln N for a maximally entangled one.

```latex
S = -\mathrm{Tr}\,\rho\ln\rho = -\sum_k p_k \ln p_k, \qquad 0 \le S \le \ln N
```

**Unitarity** (← conservation of information): every inner product is conserved, not only zero ones. So U is unitary.

```latex
\langle\Psi(t)|\Phi(t)\rangle = \langle\Psi(0)|\,U^{\dagger}U\,|\Phi(0)\rangle = \langle\Psi(0)|\Phi(0)\rangle \;\Longrightarrow\; U^{\dagger}U = I \quad (U^{\dagger} = U^{-1})
```

**Hamiltonian** (← unitarity for a small step ε): H is Hermitian, so it is an observable: the energy. Here H does not depend on t.

```latex
U(\varepsilon) = I - \frac{i\varepsilon}{\hbar}H, \qquad U^{\dagger}U = I + \frac{i\varepsilon}{\hbar}\big(H^{\dagger} - H\big) + O(\varepsilon^2) = I \;\Longrightarrow\; H = H^{\dagger}
```

**Schrödinger equation** (← U(ε)): it updates the state deterministically, but the results of measurements stay probabilistic.

```latex
\hbar\,\frac{\partial|\Psi\rangle}{\partial t} = -iH|\Psi\rangle, \qquad \hbar\,\frac{\partial\langle\Psi|}{\partial t} = i\langle\Psi|H
```

**No signalling** (← unitarity): Bob's action on his subsystem is a unitary U acting on his index only, with a as a spectator. U†U = I removes it from A's density matrix, for entangled states too. A non-unitary action by Bob would change ρ, so Alice could receive signals faster than light.

```latex
\psi'(a, b) = \sum_{b'} U_{bb'}\,\psi(a, b')
```

```latex
\rho'_{aa'} = \sum_b \psi'(a, b)\,\psi'^{*}(a', b) = \sum_{b', b''} \psi(a, b')\,\psi^{*}(a', b'')\,\underbrace{\sum_b U^{*}_{bb''}\,U_{bb'}}_{(U^{\dagger}U)_{b''b'} \,=\, \delta_{b''b'}} = \rho_{aa'}
```

**No cloning** (← unitarity): no evolution copies an unknown state. Copying two states would preserve their inner product only if it were 0 or 1.

```latex
U|\psi\rangle|0\rangle = |\psi\rangle|\psi\rangle,\;\; U|\phi\rangle|0\rangle = |\phi\rangle|\phi\rangle \quad\Longrightarrow\quad \langle\phi|\psi\rangle = \langle\phi|\psi\rangle^2
```

**Measurement is entanglement** (← composite system + evolution): the apparatus starts in |0⟩ and clicks on "up". Seen from the spin alone, this is collapse; seen from spin + apparatus, it is only Schrödinger evolution. Where the boundary is drawn does not change the results.

```latex
(\alpha_u|u\rangle + \alpha_d|d\rangle)\,|0\rangle \;\to\; \alpha_u|u\,1\rangle + \alpha_d|d\,0\rangle
```

**Decoherence** (← measurement is entanglement + density matrix): once the apparatus or the environment records the result, the system's density matrix loses its off-diagonal terms. The superposition then looks like a classical mixture of outcomes.

```latex
\begin{pmatrix} |\alpha_u|^2 & \alpha_u\alpha_d^{*} \\ \alpha_d\alpha_u^{*} & |\alpha_d|^2 \end{pmatrix} \;\to\; \begin{pmatrix} |\alpha_u|^2 & 0 \\ 0 & |\alpha_d|^2 \end{pmatrix} \qquad (\langle 0|1\rangle = 0)
```

**Energy eigenstates** (definition, the time-independent Schrödinger equation): the possible energies and the states in which the energy is definite.

```latex
H|E_j\rangle = E_j|E_j\rangle
```

**General solution** (← Schrödinger equation in the basis |E_j⟩): each coefficient only turns its phase. The probabilities of energies stay constant; all evolution is in the relative phases. A constant added to H only changes the overall phase.

```latex
|\Psi(t)\rangle = \sum_j \alpha_j(t)\,|E_j\rangle, \qquad \hbar\,\frac{d\alpha_j}{dt} = -iE_j\,\alpha_j \;\Longrightarrow\; |\Psi(t)\rangle = \sum_j \alpha_j(0)\,e^{-iE_j t/\hbar}\,|E_j\rangle
```

**Evolution operator** (← general solution): for a time-independent H.

```latex
U(t) = e^{-iHt/\hbar} = \sum_j e^{-iE_j t/\hbar}\,|E_j\rangle\langle E_j|
```

**Averages in time** (← general solution + average): L_kj is the matrix of L in the energy basis.

```latex
\langle L\rangle(t) = \sum_{j,k} \alpha_k^{*}(0)\,\alpha_j(0)\;L_{kj}\;e^{\,i(E_k - E_j)t/\hbar}, \qquad L_{kj} = \langle E_k|L|E_j\rangle
```

**Heisenberg equation** (← Schrödinger equation + average): the change of an average is set by the commutator with H.

```latex
\frac{d\langle L\rangle}{dt} = \frac{i}{\hbar}\,\langle\Psi|\,HL - LH\,|\Psi\rangle = -\frac{i}{\hbar}\,\langle[L, H]\rangle \qquad \Big(\text{shorthand: } \dot L = -\frac{i}{\hbar}\,[L, H]\Big)
```

**Heisenberg picture** (← evolution operator): the operators evolve and the state stays fixed. The shorthand above becomes an exact equation for operators.

```latex
L(t) = U^{\dagger}(t)\,L\,U(t), \qquad \langle\psi(t)|L|\psi(t)\rangle = \langle\psi(0)|L(t)|\psi(0)\rangle, \qquad \frac{dL(t)}{dt} = -\frac{i}{\hbar}\,[L(t), H]
```

**Energy is conserved** (← Heisenberg equation, L = H):

```latex
\frac{d\langle H\rangle}{dt} = -\frac{i}{\hbar}\,\langle[H, H]\rangle = 0
```

**Properties of the commutator** (← definition [F, G] = FG − GF): the same as those of the Poisson bracket, except that the order of factors matters.

| Property | Poisson bracket | Commutator |
| --- | --- | --- |
| Antisymmetry | {F, G} = −{G, F}, so {F, F} = 0 | [F, G] = −[G, F], so [F, F] = 0 |
| Linearity | {F, G + K} = {F, G} + {F, K} | [F, G + K] = [F, G] + [F, K] |
| Product rule | {F, GK} = {F, G} K + G {F, K} | [F, GK] = [F, G] K + G [F, K] |
| Jacobi identity | {F, {G, K}} + {G, {K, F}} + {K, {F, G}} = 0 | [F, [G, K]] + [G, [K, F]] + [K, [F, G]] = 0 |
| Reality | {F, G} is real for real F, G | [F, G]† = −[F, G] for Hermitian F, G, so −i[F, G] is Hermitian |

**Correspondence with classical mechanics** (requirement: averages of heavy systems follow the classical law Ḟ = {F, H}). The same algebra makes the commutator the natural counterpart of the bracket. The factor i makes it Hermitian, and ħ fixes the dimensions.

```latex
\text{classical:}\quad \frac{dL}{dt} = \{L, H\} \qquad\qquad \text{quantum:}\quad \frac{d\langle L\rangle}{dt} = -\frac{i}{\hbar}\,\langle[L, H]\rangle
```

```latex
[L, H] \;\longleftrightarrow\; i\hbar\,\{L, H\}
```

It follows from [X, P] = iħ (see Particle on a line) by linearity and the product rule, up to corrections of order ħ² that come from the order of factors.

## Spin

**Experiment**: any measurement of a spin component gives +1 or −1. For a spin prepared along n̂ and measured along m̂, the average is

```latex
\langle \sigma_m \rangle = \cos\theta_{mn} = \hat n \cdot \hat m
```

In particular, perpendicular axes give ±1 with probability 1/2 each.

**State space is two-dimensional** (← σ_z has two results, and its eigenvectors |u⟩, |d⟩ form a basis):

```latex
|A\rangle = \alpha_u|u\rangle + \alpha_d|d\rangle
```

**Two real parameters** (← 4 real numbers − normalization − overall phase): as many as it takes to give a direction in 3D space.

**States along the three axes** (← experiment: 50/50 for perpendicular axes; fixed up to phases). Complex coefficients are unavoidable for |i⟩, |o⟩.

| Observable | Eigenvectors (+1 / −1) |
| --- | --- |
| σ_z | \|u⟩ / \|d⟩ |
| σ_x | \|r⟩ / \|l⟩ |
| σ_y | \|i⟩ / \|o⟩ |

```latex
|u\rangle = \begin{pmatrix}1\\0\end{pmatrix}, \qquad |d\rangle = \begin{pmatrix}0\\1\end{pmatrix}
```

```latex
|r\rangle = \begin{pmatrix}\frac{1}{\sqrt2}\\[2pt] \frac{1}{\sqrt2}\end{pmatrix}, \qquad |l\rangle = \begin{pmatrix}\frac{1}{\sqrt2}\\[2pt] -\frac{1}{\sqrt2}\end{pmatrix}
```

```latex
|i\rangle = \begin{pmatrix}\frac{1}{\sqrt2}\\[2pt] \frac{i}{\sqrt2}\end{pmatrix}, \qquad |o\rangle = \begin{pmatrix}\frac{1}{\sqrt2}\\[2pt] -\frac{i}{\sqrt2}\end{pmatrix}
```

**Pauli matrices** (← eigenvalues ±1 and the eigenvectors above):

```latex
\sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \qquad \sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}
```

**Pauli algebra** (← matrix multiplication): the commutators of the sigmas are again sigmas, with cyclic indices. Up to the factor 2i, this is the angular momentum algebra {L_x, L_y} = L_z.

```latex
[\sigma_x, \sigma_y] = 2i\sigma_z, \qquad [\sigma_y, \sigma_z] = 2i\sigma_x, \qquad [\sigma_z, \sigma_x] = 2i\sigma_y
```

**Spin components are incompatible** (← Pauli algebra + compatible observables): σ_x, σ_y, σ_z do not commute pairwise, so no two of them can be measured together. Each can be measured and confirmed, but not two at once.

**Spin uncertainty** (← uncertainty principle + Pauli algebra): σ_x and σ_y can both be sharp only when ⟨σ_z⟩ = 0.

```latex
\Delta\sigma_x\,\Delta\sigma_y \;\ge\; \big|\langle\sigma_z\rangle\big|
```

**Hamiltonian in a magnetic field** (postulate for spin): the energy is proportional to the spin component along the field n̂. It is the most general case: any Hermitian 2 × 2 matrix is a real combination of I, σ_x, σ_y, σ_z, and I only shifts the energy.

```latex
H = \frac{\hbar\omega}{2}\,\vec\sigma\cdot\hat n, \qquad \vec\sigma\cdot\hat n = n_x\sigma_x + n_y\sigma_y + n_z\sigma_z = \begin{pmatrix} n_z & n_x - i n_y \\ n_x + i n_y & -n_z \end{pmatrix}
```

**Any axis gives ±1** (← trace and determinant of σ·n̂, |n̂| = 1): so the energies are ±ħω/2, with the gap ħω for any direction of the field.

```latex
\lambda_1 + \lambda_2 = n_z - n_z = 0, \qquad \lambda_1\lambda_2 = -n_z^2 - n_x^2 - n_y^2 = -1 \;\Longrightarrow\; \lambda = \pm 1
```

**Precession** (← Heisenberg equation + Pauli algebra, field along z): the component along the field is conserved, and the average spin turns around the field with angular velocity ω. The operators do not change; the state does.

```latex
\frac{d\langle\sigma_x\rangle}{dt} = -\omega\,\langle\sigma_y\rangle, \qquad \frac{d\langle\sigma_y\rangle}{dt} = \omega\,\langle\sigma_x\rangle, \qquad \frac{d\langle\sigma_z\rangle}{dt} = 0
```

## Two spins

**Basis** (← composite system): σ is the first spin, τ the second; the first letter in |··⟩ refers to σ. Each operator acts on its own spin as before; the other spin is a spectator.

```latex
|uu\rangle,\quad |ud\rangle,\quad |du\rangle,\quad |dd\rangle, \qquad |\Psi\rangle = \psi_{uu}|uu\rangle + \psi_{ud}|ud\rangle + \psi_{du}|du\rangle + \psi_{dd}|dd\rangle
```

**Components of different spins commute** (← observables of a subsystem): any component of one spin can be measured together with any component of the other.

```latex
[\sigma_n, \tau_m] = 0 \quad \text{for all } n, m \in \{x, y, z\}
```

**Most states are entangled** (← 2 real parameters per spin): a product state has 2 + 2 = 4 real parameters, a general state 8 − 2 = 6.

**A single spin always points somewhere** (← any spin state is the +1 eigenvector of some σ·n̂): so the three averages cannot all vanish. The same holds for σ in any product state.

```latex
\langle\vec\sigma\cdot\hat n\rangle = 1 \quad\Longrightarrow\quad (\langle\sigma_x\rangle, \langle\sigma_y\rangle, \langle\sigma_z\rangle) \ne 0
```

**Singlet** (example): a maximally entangled state.

```latex
|\text{sing}\rangle = \frac{1}{\sqrt2}\big(|ud\rangle - |du\rangle\big)
```

**Each spin alone tells nothing** (← averages in the singlet): so the singlet is not a product state.

```latex
\langle\sigma_x\rangle = \langle\sigma_y\rangle = \langle\sigma_z\rangle = 0 \quad (\text{and the same for } \tau)
```

**All information is in correlations** (← the singlet is an eigenvector of σ_nτ_n with eigenvalue −1): the same component of the two spins is always opposite. In a product state the average of a product would be the product of averages, here 0.

```latex
\langle\sigma_x\tau_x\rangle = \langle\sigma_y\tau_y\rangle = \langle\sigma_z\tau_z\rangle = -1
```

**The singlet has the lowest energy** (← eigenvector of σ_nτ_n with −1): two nearby spins drop into it by emitting energy. Ground states are usually strongly entangled.

```latex
\vec\sigma\cdot\vec\tau\,|\text{sing}\rangle = -3\,|\text{sing}\rangle
```

**Density matrix of the singlet** (← density matrix): each half looks like a completely unpolarized spin. Everything is known about the whole and nothing about the parts.

```latex
\rho_{\text{sing}} = \tfrac12\,I, \qquad \langle\sigma_n\rangle = \tfrac12\,\mathrm{Tr}\,\sigma_n = 0
```

**Bell's theorem** (Susskind's form, stated): a classical computer with random numbers can simulate one spin. Two separated classical computers cannot reproduce an entangled pair without an instantaneous link between them. Yet no signal can be sent this way (← no signalling). So the difference from classical physics is entanglement, not randomness.

**Total spin** (← spin is angular momentum): S = (ħ/2)(σ + τ). The singlet has total spin 0, the three triplet states have total spin 1.

```latex
\vec S^{\,2} = \frac{\hbar^2}{4}\big(6 + 2\,\vec\sigma\cdot\vec\tau\big): \qquad |\text{sing}\rangle:\; \vec\sigma\cdot\vec\tau = -3,\; \vec S^{\,2} = 0; \qquad |uu\rangle,\; \tfrac{1}{\sqrt2}(|ud\rangle + |du\rangle),\; |dd\rangle:\; \vec\sigma\cdot\vec\tau = 1,\; \vec S^{\,2} = 2\hbar^2
```

## Particle on a line

**Position basis** (postulate): the states |x⟩ with a definite position form a continuous basis. Sums become integrals, and the Kronecker delta becomes the Dirac delta.

```latex
\langle x|x'\rangle = \delta(x - x'), \qquad \int dx'\,\delta(x - x')\,f(x') = f(x)
```

**Several coordinates and particles** (postulate, empirical): different coordinates commute, so the wave function depends on all coordinates of all particles at once. It lives on configuration space, not in 3D space.

```latex
[X_i, X_j] = 0, \qquad [P_i, P_j] = 0, \qquad [X_i, P_j] = i\hbar\,\delta_{ij}, \qquad \psi = \psi(\vec x_1, \dots, \vec x_N)
```

**Delta as a sum of plane waves** (← Fourier transform and its inverse):

```latex
\int \frac{dp}{2\pi\hbar}\; e^{ip(x - x')/\hbar} = \delta(x - x')
```

**Wave function** (← basis and components): |ψ(x)|² is a probability density, and functions are vectors.

```latex
\psi(x) = \langle x|\psi\rangle, \qquad |\psi\rangle = \int dx\,\psi(x)\,|x\rangle, \qquad \langle\psi|\phi\rangle = \int \psi^{*}(x)\,\phi(x)\,dx, \qquad \int |\psi|^2\,dx = 1
```

**Hermitian operator on functions** (← Hermitian operator):

```latex
\langle\phi|L|\psi\rangle = \langle\psi|L|\phi\rangle^{*}
```

**Position** (definition): multiplication by x. It is Hermitian because x is real. Its eigenfunctions are delta functions: a particle exactly at x₀.

```latex
X\,\psi(x) = x\,\psi(x), \qquad X\,\delta(x - x_0) = x_0\,\delta(x - x_0)
```

**Momentum** (← d/dx is anti-Hermitian, by integration by parts): the factor −i makes it Hermitian.

```latex
\int \phi^{*}\,\frac{d\psi}{dx}\,dx = -\int \frac{d\phi^{*}}{dx}\,\psi\,dx, \qquad P = -i\hbar\,\frac{d}{dx}
```

**Canonical commutator** (← X and P): this is the missing link of the correspondence [L, H] ↔ iħ{L, H}.

```latex
[X, P]\,\psi = (XP - PX)\,\psi = i\hbar\,\psi \quad\Longrightarrow\quad [X, P] = i\hbar \;\longleftrightarrow\; \{x, p\} = 1
```

**Momentum eigenstates** (← P = −iħ d/dx): plane waves. The larger the momentum, the shorter the wave (de Broglie). A state of definite momentum is spread evenly over the whole line.

```latex
\langle x|p\rangle = \frac{e^{ipx/\hbar}}{\sqrt{2\pi\hbar}}, \qquad \langle p'|p\rangle = \delta(p - p'), \qquad \lambda = \frac{2\pi\hbar}{p}
```

**Momentum representation** (← wave function in the basis |p⟩): ψ̃(p) is the Fourier transform of ψ(x), and |ψ̃(p)|² is the probability density of momentum. X acts as a derivative, with the opposite sign.

```latex
\tilde\psi(p) = \langle p|\psi\rangle = \int \frac{dx}{\sqrt{2\pi\hbar}}\; e^{-ipx/\hbar}\,\psi(x), \qquad \psi(x) = \int \frac{dp}{\sqrt{2\pi\hbar}}\; e^{ipx/\hbar}\,\tilde\psi(p), \qquad X \to i\hbar\,\frac{d}{dp}
```

**Heisenberg uncertainty** (← uncertainty principle + [X, P] = iħ): a property of any Fourier pair: the narrower ψ(x), the wider ψ̃(p). A Gaussian packet gives equality.

```latex
\Delta x\,\Delta p \;\ge\; \frac{\hbar}{2}
```

**Generators** (← Taylor series): an observable generates a transformation, as in Noether's theorem. A transformation by ε is U = e^(−iεF/ħ). F is conserved exactly when [F, H] = 0 (← Heisenberg equation).

| Generator | Transformation | Commutator |
| --- | --- | --- |
| Momentum P = −iħ ∂/∂x | shift in space: ψ(x) → ψ(x − a) | [X, P] = iħ |
| Energy H = iħ ∂/∂t | shift in time: Ψ(t) = e^(−iHt/ħ) Ψ(0) | [t, H] = −iħ (formal) |
| Angular momentum L_z = −iħ ∂/∂φ | rotation: ψ(φ) → ψ(φ − α) | [L_x, L_y] = iħ L_z |

```latex
\psi(x - a) = e^{-a\,d/dx}\,\psi(x) = e^{-iaP/\hbar}\,\psi(x), \qquad \psi(\varphi - \alpha) = e^{-i\alpha L_z/\hbar}\,\psi(\varphi)
```

```latex
L_z = XP_y - YP_x = -i\hbar\,\frac{\partial}{\partial\varphi}, \qquad [L_x, L_y] = i\hbar\,L_z \;\longleftrightarrow\; \{L_x, L_y\} = L_z
```

**Time is not an operator** (← H is bounded below): t is a parameter, so [t, H] = −iħ holds only on functions of t. No Hermitian time operator exists. Still, t and E behave as a Fourier pair: a packet with energy spread ΔE passes a given point within Δt ~ ħ/ΔE.

**Spin is angular momentum** (← Pauli algebra): S = (ħ/2)σ obeys the same algebra, and rotations of a spin are generated by it. A full turn gives −1. Precession is a rotation: for H = (ħω/2)σ_z = ωS_z, evolution turns the spin by the angle ωt about z.

```latex
[S_x, S_y] = i\hbar\,S_z, \qquad R_{\hat n}(\alpha) = e^{-i\alpha\,\hat n\cdot\vec S/\hbar} = \cos\tfrac{\alpha}{2}\,I - i\sin\tfrac{\alpha}{2}\,\hat n\cdot\vec\sigma, \qquad R(2\pi) = -I
```

**Angular momentum is quantized** (← [L_x, L_y] = iħL_z, by ladder operators L_± = L_x ± iL_y): L² and L_z commute and are measured together. Orbital angular momentum takes integer l; spin also allows half-integer values, and spin ½ has S² = ¾ħ².

```latex
\vec L^{\,2}\,|l\,m\rangle = \hbar^2\,l(l+1)\,|l\,m\rangle, \qquad L_z\,|l\,m\rangle = \hbar m\,|l\,m\rangle, \qquad m = -l, \dots, l
```

**A packet moving without change** (← Schrödinger equation with H = cP): any shape moves to the right at speed c, and ⟨x⟩ follows the classical ẋ = ∂H/∂p = c. A model of a massless particle in one dimension, or a phonon.

```latex
i\hbar\,\frac{\partial\psi}{\partial t} = -i\hbar c\,\frac{\partial\psi}{\partial x} \quad\Longrightarrow\quad \psi(x, t) = F(x - ct)
```

**Free particle** (← Schrödinger equation with the classical H = P²/2m):

```latex
i\hbar\,\frac{\partial\psi}{\partial t} = \frac{1}{2m}\left(-i\hbar\,\frac{\partial}{\partial x}\right)^{2}\psi = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2}
```

**Dispersion** (← plane wave e^(i(px − Et)/ħ) in the free equation): waves of different length move at different speeds, so a packet spreads. The packet as a whole moves at the group velocity, mv = p.

```latex
E = \frac{p^2}{2m}, \qquad v_{\text{phase}} = \frac{E}{p} = \frac{p}{2m}, \qquad v_{\text{group}} = \frac{dE}{dp} = \frac{p}{m}
```

**Particle in a potential** (← classical H; V(X) multiplies by V(x)):

```latex
H = \frac{P^2}{2m} + V(X), \qquad i\hbar\,\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2} + V(x)\,\psi, \qquad -\frac{\hbar^2}{2m}\,\psi'' + V\psi = E\,\psi
```

**Probability current** (← Schrödinger equation, V real): probability is conserved locally, like charge.

```latex
\frac{\partial|\psi|^2}{\partial t} + \frac{\partial j}{\partial x} = 0, \qquad j = \frac{\hbar}{m}\,\mathrm{Im}\Big(\psi^{*}\,\frac{\partial\psi}{\partial x}\Big)
```

**Ehrenfest theorem** (← Heisenberg equation + [X, P] = iħ): exact for any wave function.

```latex
[X, H] = \frac{i\hbar}{m}\,P, \quad [P, H] = -i\hbar\,V'(X) \quad\Longrightarrow\quad \frac{d\langle X\rangle}{dt} = \frac{\langle P\rangle}{m}, \qquad \frac{d\langle P\rangle}{dt} = -\big\langle V'(X)\big\rangle
```

**Classical limit** (← Ehrenfest theorem): Newton's law needs F(⟨x⟩), but the theorem gives ⟨F(x)⟩. They agree when the packet is narrow compared with the scale on which the force changes, and exactly for V of at most second degree. Heavy particles stay narrow; sharp details of V scatter the wave, as a grating scatters light.

```latex
\langle F(x)\rangle \approx F(\langle x\rangle), \qquad \Delta x\,\Delta v \sim \frac{\hbar}{m}
```

**Phase is the classical action** (← Schrödinger equation with ψ = A e^(iS/ħ), A and S real): the real part is the Hamilton–Jacobi equation plus a correction of order ħ², so p = ∂S/∂x as in classical mechanics. The imaginary part is the probability current.

```latex
\frac{\partial S}{\partial t} + \frac{1}{2m}\Big(\frac{\partial S}{\partial x}\Big)^2 + V = \frac{\hbar^2}{2m}\,\frac{A''}{A} \;\xrightarrow{\;\hbar\to0\;}\; \frac{\partial S}{\partial t} + H\Big(x, \frac{\partial S}{\partial x}\Big) = 0
```

## Harmonic oscillator

**Hamiltonian** (← particle in a potential, V = mω²x²/2):

```latex
H = \frac{P^2}{2m} + \frac{m\omega^2 X^2}{2}
```

**Ladder operators** (definition): a lowers the energy by ħω, a† raises it.

```latex
a = \sqrt{\frac{m\omega}{2\hbar}}\Big(X + \frac{i}{m\omega}\,P\Big), \qquad [a, a^{\dagger}] = 1, \qquad H = \hbar\omega\Big(a^{\dagger}a + \frac12\Big), \qquad [H, a] = -\hbar\omega\,a
```

**Energy levels** (← ladder operators + H is bounded below): the ladder must stop at a ground state with a|0⟩ = 0. The levels are equally spaced, and the lowest energy is not zero: zero-point energy, required by the uncertainty principle.

```latex
E_n = \hbar\omega\Big(n + \frac12\Big), \qquad |n\rangle = \frac{(a^{\dagger})^n}{\sqrt{n!}}\,|0\rangle
```

**Ground state** (← a|0⟩ = 0): a Gaussian, a packet of minimum uncertainty.

```latex
\psi_0(x) \propto e^{-m\omega x^2/2\hbar}, \qquad \Delta x\,\Delta p = \frac{\hbar}{2}
```
