# Part III. Quantum mechanics: principles

States as vectors, measurement, unitary evolution and entanglement, with one spin and two spins as the simplest systems.

## States and measurement: postulates

Quantum mechanics keeps the scheme of Part I, a state and a law that conserves information, but changes what a state is: a vector, not a point. Observables become operators, and predictions become probabilities.

### State
- id: qp.state
- kind: postulate
- tag: postulate
- graph label: State (quantum)
- rests on: sl.state

a unit vector in a complex vector space (Hilbert space).

```math
\langle A|A\rangle = 1, \qquad \langle B|A\rangle = \langle A|B\rangle^{*}
```

### Basis and components
- id: qp.basis
- kind: definition
- tag: definition
- rests on: qp.state

in an orthonormal basis |i⟩, the components of a vector are its inner products with the basis vectors. Σ|i⟩⟨i| can be inserted anywhere without changing anything.

```math
\langle i|j\rangle = \delta_{ij}, \qquad \alpha_j = \langle j|A\rangle \;\Longrightarrow\; |A\rangle = \sum_i |i\rangle\langle i|A\rangle, \qquad \langle A| = \sum_i \langle A|i\rangle\langle i|
```

### Linear operator
- id: qp.op
- kind: definition
- tag: definition
- rests on: qp.basis

M|A⟩ = |B⟩. In a basis it is a matrix:

```math
\beta_i = \sum_j m_{ij}\,\alpha_j, \qquad m_{ij} \equiv \langle i|M|j\rangle
```

### Hermitian operator
- id: qp.herm
- kind: definition
- tag: definition
- rests on: qp.op

M† maps bras the way M maps kets. M is Hermitian when it equals its own conjugate.

```math
M|A\rangle = |B\rangle \iff \langle A|M^{\dagger} = \langle B|, \qquad (M^{\dagger})_{ij} = m_{ji}^{*}, \qquad M = M^{\dagger} \iff m_{ij} = m_{ji}^{*}
```

### Observables
- id: qp.obs
- kind: postulate
- tag: postulate
- rests on: qp.herm

every measurable quantity is a Hermitian operator L. The possible results are its eigenvalues λᵢ.

```math
L|\lambda_i\rangle = \lambda_i\,|\lambda_i\rangle
```

### Probabilities
- id: qp.born
- kind: postulate
- tag: postulate, Born rule
- graph label: Probabilities (Born rule)
- rests on: qp.obs

the probability of getting λᵢ in the state |A⟩ is the squared modulus of the amplitude ⟨λᵢ|A⟩.

```math
P(\lambda_i) = \langle A|\lambda_i\rangle\langle\lambda_i|A\rangle = |\langle\lambda_i|A\rangle|^2
```

### Measurement
- id: qp.meas
- kind: postulate
- tag: postulate
- rests on: qp.born

a measurement that gives λᵢ leaves the system in |λᵢ⟩. So the apparatus that measures a state also prepares it, and repeating the measurement gives the same result. Whether this "collapse" is a separate law or follows from the Schrödinger evolution of system + apparatus is the measurement problem; see Measurement is entanglement and Decoherence.

## States and measurement: consequences

### Results are real
- id: qm.real
- kind: consequence
- tag: ← L = L†
- rests on: qp.obs

```math
\lambda\,\langle\lambda|\lambda\rangle = \langle\lambda|L|\lambda\rangle = \lambda^{*}\langle\lambda|\lambda\rangle \;\Longrightarrow\; \lambda = \lambda^{*}
```

### Eigenvectors form an orthonormal basis
- id: qm.eigen
- kind: consequence
- tag: ← L = L†
- rests on: qp.obs

eigenvectors with different eigenvalues are orthogonal. Eigenvectors with equal eigenvalues can be chosen orthogonal.

```math
(\lambda_i - \lambda_j)\,\langle\lambda_j|\lambda_i\rangle = 0
```

### Spectral decomposition
- id: qm.spectral
- kind: consequence
- tag: ← orthonormal eigenbasis
- rests on: qm.eigen, qp.born, qp.meas

an observable is a sum of projectors Π_λ onto its eigenspaces. This is the Born rule for degenerate eigenvalues: the probability adds over the eigenspace, and the measurement projects onto it.

```math
L = \sum_\lambda \lambda\,\Pi_\lambda, \qquad \Pi_\lambda = \sum_{L|i\rangle = \lambda|i\rangle} |i\rangle\langle i|, \qquad P(\lambda) = \langle\psi|\Pi_\lambda|\psi\rangle, \qquad |\psi\rangle \to \frac{\Pi_\lambda|\psi\rangle}{\sqrt{P(\lambda)}}
```

### Probabilities sum to 1
- id: qm.sum1
- kind: consequence
- tag: ← unit state + inserting Σ|λᵢ⟩⟨λᵢ|
- rests on: qp.born, qm.eigen

```math
\sum_i P(\lambda_i) = \sum_i \langle A|\lambda_i\rangle\langle\lambda_i|A\rangle = \langle A|A\rangle = 1
```

### Overall phase is unobservable
- id: qm.phase
- kind: consequence
- tag: ← probabilities
- rests on: qp.born

|A⟩ and e^(iφ)|A⟩ give the same probabilities. The relative phase between components does change them.

### Orthogonal ⇔ distinguishable
- id: qm.orth
- kind: consequence
- tag: ← spectral decomposition + probabilities
- rests on: qm.spectral

two states are orthogonal exactly when one measurement tells them apart with certainty. This is not perpendicularity in space: ↑ and ↓ give orthogonal states.

### Average
- id: qm.avg
- kind: consequence
- tag: ← probabilities; αᵢ = ⟨λᵢ|A⟩
- rests on: qp.born, qm.eigen

the average of an observable is the operator sandwiched between the state's bra and ket.

```math
\langle L\rangle = \sum_i \lambda_i\,P(\lambda_i) = \sum_{i,j} \alpha_j^{*}\alpha_i\,\lambda_i\,\langle\lambda_j|\lambda_i\rangle = \langle A|L|A\rangle
```

### Compatible observables
- id: qm.compat
- kind: consequence
- tag: ← measurement
- rests on: qp.meas, qm.eigen

L and M can be measured together exactly when they commute, that is, when their commutator [L, M] = LM − ML vanishes. A joint measurement leaves the system in a common eigenvector, so the two must share an eigenbasis.

```math
LM|i\rangle = l_i m_i|i\rangle = ML|i\rangle \;\text{ for every } |i\rangle \quad\Longleftrightarrow\quad [L, M] = 0
```

### Uncertainty principle
- id: qm.uncert
- kind: consequence
- tag: ← average + Cauchy–Schwarz
- rests on: qm.avg, qm.compat

the spreads of two observables are bounded by their commutator. Compatible observables can both be sharp; non-commuting ones cannot.

```math
\Delta A = \sqrt{\langle A^2\rangle - \langle A\rangle^2}, \qquad \Delta A\,\Delta B \;\ge\; \tfrac12\,\big|\langle[A, B]\rangle\big|
```

```math
|\alpha\rangle = (A - \langle A\rangle)|\psi\rangle,\quad |\beta\rangle = (B - \langle B\rangle)|\psi\rangle: \qquad \Delta A^2\,\Delta B^2 = \langle\alpha|\alpha\rangle\langle\beta|\beta\rangle \ge |\langle\alpha|\beta\rangle|^2 \ge \big(\mathrm{Im}\,\langle\alpha|\beta\rangle\big)^2 = \tfrac14\,\big|\langle[A, B]\rangle\big|^2
```

### Wave function
- id: qm.wave
- kind: definition
- tag: definition
- rests on: qm.compat, qp.basis

the components of the state in a basis labelled by the eigenvalues of commuting observables.

```math
\psi(a, b, \dots) = \langle a\,b\dots|\Psi\rangle, \qquad \langle L\rangle = \sum_{a, a'} \psi^{*}(a')\,L_{a'a}\,\psi(a)
```

## Dynamics

Between measurements the state changes by a law. The requirement of Part I, conservation of information, fixes the form of this law.

### Evolution
- id: qp.evol
- kind: postulate
- tag: postulate
- rests on: qp.state, sl.law, qp.op

between measurements, an isolated system evolves by a linear operator U(t). U(t) is the same for every initial state and is set by the system.

```math
|\Psi(t)\rangle = U(t)\,|\Psi(0)\rangle
```

### Conservation of information
- id: qp.info
- kind: postulate
- tag: postulate, the "minus first law"
- graph label: Conservation of information (quantum)
- rests on: qp.evol, sl.info, qm.orth

distinguishable states stay distinguishable, that is, orthogonal states stay orthogonal (← Orthogonal ⇔ distinguishable).

```math
\langle\Psi(0)|\Phi(0)\rangle = 0 \;\Longrightarrow\; \langle\Psi(t)|\Phi(t)\rangle = 0
```

### Unitarity
- id: qd.unitary
- kind: consequence
- tag: ← conservation of information
- rests on: qp.info

every inner product is conserved, not only zero ones. So U is unitary.

```math
\langle\Psi(t)|\Phi(t)\rangle = \langle\Psi(0)|\,U^{\dagger}U\,|\Phi(0)\rangle = \langle\Psi(0)|\Phi(0)\rangle \;\Longrightarrow\; U^{\dagger}U = I \quad (U^{\dagger} = U^{-1})
```

### Hamiltonian
- id: qd.H
- kind: consequence
- tag: ← unitarity for a small step ε
- graph label: Hamiltonian (quantum)
- rests on: qd.unitary, qp.obs

H is Hermitian, so it is an observable: the energy. Here H does not depend on t.

```math
U(\varepsilon) = I - \frac{i\varepsilon}{\hbar}H, \qquad U^{\dagger}U = I + \frac{i\varepsilon}{\hbar}\big(H^{\dagger} - H\big) + O(\varepsilon^2) = I \;\Longrightarrow\; H = H^{\dagger}
```

### Schrödinger equation
- id: qd.schr
- kind: consequence
- tag: ← U(ε)
- rests on: qd.H

it updates the state deterministically, but the results of measurements stay probabilistic.

```math
\hbar\,\frac{\partial|\Psi\rangle}{\partial t} = -iH|\Psi\rangle, \qquad \hbar\,\frac{\partial\langle\Psi|}{\partial t} = i\langle\Psi|H
```

### Energy eigenstates
- id: qd.eig
- kind: definition
- tag: definition, the time-independent Schrödinger equation
- rests on: qd.H, qm.eigen

the possible energies and the states in which the energy is definite. For a stable system H is bounded below (requirement): there is a lowest energy, the ground state.

```math
H|E_j\rangle = E_j|E_j\rangle
```

### General solution
- id: qd.sol
- kind: consequence
- tag: ← Schrödinger equation in the basis |E_j⟩
- graph label: General solution of the Schrödinger equation
- rests on: qd.schr, qd.eig, qm.phase

each coefficient only turns its phase. The probabilities of energies stay constant; all evolution is in the relative phases, so averages oscillate at the frequencies (E_k − E_j)/ħ. A constant added to H only changes the overall phase.

```math
|\Psi(t)\rangle = \sum_j \alpha_j(t)\,|E_j\rangle, \qquad \hbar\,\frac{d\alpha_j}{dt} = -iE_j\,\alpha_j \;\Longrightarrow\; |\Psi(t)\rangle = \sum_j \alpha_j(0)\,e^{-iE_j t/\hbar}\,|E_j\rangle
```

### Evolution operator
- id: qd.U
- kind: consequence
- tag: ← general solution
- rests on: qd.sol

for a time-independent H.

```math
U(t) = e^{-iHt/\hbar} = \sum_j e^{-iE_j t/\hbar}\,|E_j\rangle\langle E_j|
```

### Heisenberg equation
- id: qd.heis
- kind: consequence
- tag: ← Schrödinger equation + average
- rests on: qd.schr, qm.avg

the change of an average is set by the commutator with H. In the Heisenberg picture the operators evolve and the state stays fixed, and the same equation holds for the operators themselves.

```math
\frac{d\langle L\rangle}{dt} = -\frac{i}{\hbar}\,\langle[L, H]\rangle, \qquad L(t) = U^{\dagger}(t)\,L\,U(t), \qquad \frac{dL(t)}{dt} = -\frac{i}{\hbar}\,[L(t), H]
```

### Symmetries and generators
- id: qd.sym
- kind: consequence
- tag: ← unitarity, as for H
- rests on: qd.H, qd.heis, hc.noether

a continuous symmetry acts on states by a unitary U(ε), and by the same argument as for H its generator G is Hermitian, an observable. G is conserved exactly when it commutes with H, that is, exactly when the symmetry leaves H unchanged: Noether's theorem in quantum form. For G = H this gives the conservation of energy.

```math
U(\varepsilon) = e^{-i\varepsilon G/\hbar}, \quad G = G^{\dagger}, \qquad \frac{d\langle G\rangle}{dt} = 0 \;\Longleftrightarrow\; [G, H] = 0 \;\Longleftrightarrow\; U^{\dagger}HU = H
```

| Symmetry | Unitary | Generator |
| --- | --- | --- |
| Shift in time by t | e^(−iHt/ħ) | Energy H |
| Shift in space by a | e^(−iaP/ħ) | Momentum P (see Particle on a line) |
| Rotation by α about n̂ | e^(−iα n̂·L/ħ) | Angular momentum L (see Spin, Particle on a line) |

### De Broglie relation
- id: qd.broglie
- kind: requirement
- tag: requirement: all observers agree on the phase; ← 4-momentum
- graph label: De Broglie relation: one ħ for energy and momentum
- rests on: qd.sym, qd.sol, sr.p4, sr.simul, gi.ten

between two events separated by a in space and by t in time, the phase of a state of definite energy and momentum differs by k·a − ωt. Here ω = E/ħ, and k is what the generator of shifts in space measures (the wave vector of a plane wave, see Particle on a line). If all observers are to agree on this number, (ω/c, k) must be a 4-vector, because (ct, a) is one. (E/c, p) is a 4-vector too, and by the principle of relativity E = ħω holds in every frame. Two 4-vectors whose time components agree in every frame are equal, so p = ħk: the generator of shifts in space is the momentum, with the same ħ that ties the generator of shifts in time to the energy.

```math
\vec k\cdot\vec a - \omega t = k_\mu a^\mu, \qquad E = \hbar\,\omega \;\text{ in every frame} \quad\Longrightarrow\quad \vec p = \hbar\,\vec k, \qquad p^\mu = \hbar\,k^\mu
```

A particle at rest has p = 0, and its phase is that of a clock: −mc²t₀/ħ. For an observer who sees it move with velocity v, t₀ = γ(t − v·a/c²) (← Lorentz transformation), so the clock becomes a wave with k = γmv/ħ. A moving particle has a wavelength, 2πħ/p, because simultaneity is relative.

```math
-\frac{mc^2}{\hbar}\,t_0 = -\frac{mc^2}{\hbar}\,\gamma\Big(t - \frac{\vec v\cdot\vec a}{c^2}\Big) = \frac{\vec p\cdot\vec a - E\,t}{\hbar}, \qquad \vec p = \gamma m\vec v, \quad E = \gamma mc^2
```

For slow particles the rest energy mc² is a constant in H and changes only the overall phase (← General solution), so it drops out of non-relativistic quantum mechanics. What it leaves behind is the phase that a boost gives to a state, proportional to the mass (← Ten symmetries, ten conserved quantities: the mass in the bracket of a boost with a shift).

### Properties of the commutator
- id: qd.comm
- kind: definition
- tag: ← definition [F, G] = FG − GF
- rests on: hc.props, qm.compat

the same as those of the Poisson bracket, except that the order of factors matters.

| Property | Poisson bracket | Commutator |
| --- | --- | --- |
| Antisymmetry | {F, G} = −{G, F}, so {F, F} = 0 | [F, G] = −[G, F], so [F, F] = 0 |
| Linearity | {F, G + K} = {F, G} + {F, K} | [F, G + K] = [F, G] + [F, K] |
| Product rule | {F, GK} = {F, G} K + G {F, K} | [F, GK] = [F, G] K + G [F, K] |
| Jacobi identity | {F, {G, K}} + {G, {K, F}} + {K, {F, G}} = 0 | [F, [G, K]] + [G, [K, F]] + [K, [F, G]] = 0 |
| Reality | {F, G} is real for real F, G | [F, G]† = −[F, G] for Hermitian F, G, so −i[F, G] is Hermitian |

### Correspondence with classical mechanics
- id: qd.corr
- kind: requirement
- tag: requirement: averages of heavy systems follow the classical law Ḟ = {F, H}
- rests on: qd.heis, qd.comm, hp.motion, qd.sym

The same algebra makes the commutator the natural counterpart of the bracket. The factor i makes it Hermitian, and ħ fixes the dimensions.

```math
\text{classical:}\quad \frac{dL}{dt} = \{L, H\} \qquad\qquad \text{quantum:}\quad \frac{d\langle L\rangle}{dt} = -\frac{i}{\hbar}\,\langle[L, H]\rangle
```

```math
[L, H] \;\longleftrightarrow\; i\hbar\,\{L, H\}
```

The generators fix it: classically p generates shifts and {x, p} = 1; quantum P generates them and [X, P] = iħ (see Particle on a line). Linearity and the product rule extend this to all functions, up to corrections of order ħ² that come from the order of factors.

## Spin

### Experiment
- id: sp.exp
- kind: experiment
- graph label: Spin: the experiment
- rests on: qp.born, qm.avg

any measurement of a spin component gives +1 or −1. For a spin prepared along n̂ and measured along m̂, the average is

```math
\langle \sigma_m \rangle = \cos\theta_{mn} = \hat n \cdot \hat m
```

In particular, perpendicular axes give ±1 with probability 1/2 each.

### State space is two-dimensional
- id: sp.two
- kind: consequence
- tag: ← σ_z has two results, and its eigenvectors |u⟩, |d⟩ form a basis
- rests on: sp.exp, qm.eigen

```math
|A\rangle = \alpha_u|u\rangle + \alpha_d|d\rangle
```

### Two real parameters
- id: sp.param
- kind: consequence
- tag: ← 4 real numbers − normalization − overall phase
- rests on: sp.two, qm.phase

as many as it takes to give a direction in 3D space.

### States along the three axes
- id: sp.axes
- kind: experiment
- tag: ← experiment: 50/50 for perpendicular axes; fixed up to phases
- rests on: sp.two

Complex coefficients are unavoidable for |i⟩, |o⟩.

| Observable | Eigenvector for +1 | Eigenvector for −1 |
| --- | --- | --- |
| σ_z | u (up) | d (down) |
| σ_x | r (right) | l (left) |
| σ_y | i (in) | o (out) |

```math
|u\rangle = \begin{pmatrix}1\\0\end{pmatrix}, \qquad |d\rangle = \begin{pmatrix}0\\1\end{pmatrix}
```

```math
|r\rangle = \begin{pmatrix}\frac{1}{\sqrt2}\\[2pt] \frac{1}{\sqrt2}\end{pmatrix}, \qquad |l\rangle = \begin{pmatrix}\frac{1}{\sqrt2}\\[2pt] -\frac{1}{\sqrt2}\end{pmatrix}
```

```math
|i\rangle = \begin{pmatrix}\frac{1}{\sqrt2}\\[2pt] \frac{i}{\sqrt2}\end{pmatrix}, \qquad |o\rangle = \begin{pmatrix}\frac{1}{\sqrt2}\\[2pt] -\frac{i}{\sqrt2}\end{pmatrix}
```

### Pauli matrices
- id: sp.pauli
- kind: consequence
- tag: ← eigenvalues ±1 and the eigenvectors above
- rests on: sp.axes

```math
\sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \qquad \sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}
```

### Pauli algebra
- id: sp.algebra
- kind: consequence
- tag: ← matrix multiplication
- rests on: sp.pauli, hc.angular, qm.compat

the commutators of the sigmas are again sigmas, with cyclic indices. Up to the factor 2i, this is the angular momentum algebra {L_x, L_y} = L_z.

```math
[\sigma_x, \sigma_y] = 2i\sigma_z, \qquad [\sigma_y, \sigma_z] = 2i\sigma_x, \qquad [\sigma_z, \sigma_x] = 2i\sigma_y
```

### Spin components are incompatible
- id: sp.incompat
- kind: consequence
- tag: ← Pauli algebra + compatible observables
- rests on: sp.algebra

σ_x, σ_y, σ_z do not commute pairwise, so no two of them can be measured together. Each can be measured and confirmed, but not two at once.

### Spin is angular momentum
- id: sp.angular
- kind: consequence
- tag: ← Pauli algebra + symmetries and generators
- rests on: sp.algebra, qd.sym, qd.corr

S = (ħ/2)σ obeys the angular momentum algebra, [L, H] ↔ iħ{L, H} applied to {L_x, L_y} = L_z, so it generates rotations of the spin. A full turn gives −1.

```math
[S_x, S_y] = i\hbar\,S_z, \qquad R_{\hat n}(\alpha) = e^{-i\alpha\,\hat n\cdot\vec S/\hbar} = \cos\tfrac{\alpha}{2}\,I - i\sin\tfrac{\alpha}{2}\,\hat n\cdot\vec\sigma, \qquad R(2\pi) = -I
```

### Hamiltonian in a magnetic field
- id: sp.H
- kind: postulate
- tag: postulate for spin
- graph label: Spin in a magnetic field
- rests on: sp.pauli, ec.moment, qd.H

as for the orbital magnetic moment, energy −μ·B (see Magnetic moment), the energy is proportional to the spin component along the field n̂. It is the most general case: any Hermitian 2 × 2 matrix is a real combination of I, σ_x, σ_y, σ_z, and I only shifts the energy.

```math
H = \frac{\hbar\omega}{2}\,\vec\sigma\cdot\hat n, \qquad \vec\sigma\cdot\hat n = n_x\sigma_x + n_y\sigma_y + n_z\sigma_z = \begin{pmatrix} n_z & n_x - i n_y \\ n_x + i n_y & -n_z \end{pmatrix}
```

### Any axis gives ±1
- id: sp.pm
- kind: consequence
- tag: ← trace and determinant of σ·n̂, |n̂| = 1
- rests on: sp.H

so the energies are ±ħω/2, with the gap ħω for any direction of the field.

```math
\lambda_1 + \lambda_2 = n_z - n_z = 0, \qquad \lambda_1\lambda_2 = -n_z^2 - n_x^2 - n_y^2 = -1 \;\Longrightarrow\; \lambda = \pm 1
```

### Precession
- id: sp.prec
- kind: consequence
- tag: ← Heisenberg equation + Pauli algebra, field along z
- rests on: sp.H, qd.heis, sp.angular

the component along the field is conserved, and the average spin turns around the field with angular velocity ω. It is a rotation: H = ωS_z, so U(t) = R_z(ωt).

```math
\frac{d\langle\sigma_x\rangle}{dt} = -\omega\,\langle\sigma_y\rangle, \qquad \frac{d\langle\sigma_y\rangle}{dt} = \omega\,\langle\sigma_x\rangle, \qquad \frac{d\langle\sigma_z\rangle}{dt} = 0
```

## Composite systems

Two systems taken together are again one quantum system. Most of its states give neither part a state of its own.

### Composite system
- id: qp.comp
- kind: postulate
- tag: postulate
- rests on: qp.basis, qm.orth

the state space of two systems A and I is the tensor product. Its basis is all pairs |a i⟩, orthonormal because states that differ in either subsystem are distinguishable (← Orthogonal ⇔ distinguishable). A general state is any combination of them.

```math
S_{AI} = S_A \otimes S_I, \qquad \dim S_{AI} = D_A \cdot D_I, \qquad \langle b\,j|a\,i\rangle = \delta_{ab}\,\delta_{ij}, \qquad |\Psi\rangle = \sum_{a,i} \psi_{ai}\,|a\,i\rangle
```

### Observables of a subsystem
- id: qc.sub
- kind: consequence
- tag: ← composite system
- rests on: qp.comp, qm.compat

act on their own index and leave the other one unchanged. So observables of different subsystems commute and can be measured together.

```math
[L_A, M_I] = 0
```

### Product and entangled states
- id: qc.ent
- kind: definition
- tag: definition
- rests on: qp.comp

in a product state the coefficients factorize, and each subsystem has a state of its own. Any other state is entangled: no state can be assigned to either subsystem alone.

```math
\psi_{ai} = \alpha_a\,\beta_i \quad\Longleftrightarrow\quad |\Psi\rangle = \Big(\sum_a \alpha_a|a\rangle\Big)\otimes\Big(\sum_i \beta_i|i\rangle\Big)
```

### Correlation
- id: qc.corr
- kind: definition
- tag: definition
- rests on: qc.ent, qm.avg, qc.sub

zero in every product state. So a nonzero correlation between observables of two subsystems means entanglement.

```math
C(L, M) = \langle LM\rangle - \langle L\rangle\langle M\rangle, \qquad \text{product state:}\quad \langle LM\rangle = \langle L\rangle\langle M\rangle
```

### Density matrix
- id: qc.rho
- kind: consequence
- tag: ← average of an observable of subsystem A in a composite state
- rests on: qc.sub, qm.avg

everything Alice, who holds A, can know about her subsystem. Bob's variables, those of the rest, are summed over.

```math
\rho_{aa'} = \sum_b \psi(a, b)\,\psi^{*}(a', b), \qquad \langle L\rangle = \mathrm{Tr}(\rho L)
```

### Entanglement test
- id: qc.test
- kind: consequence
- tag: ← density matrix
- rests on: qc.rho, qc.ent

for a product state ρ = |ψ_A⟩⟨ψ_A| has one eigenvalue 1 and the rest 0. The more nonzero eigenvalues, the stronger the entanglement; in a maximally entangled state all of them equal 1/N.

### Mixed states
- id: qc.mixed
- kind: definition
- tag: definition, ← density matrix
- rests on: qc.rho, qd.unitary

a density matrix also describes a statistical mixture of states with probabilities pᵢ. It is Hermitian, non-negative and has unit trace; the state is pure exactly when ρ² = ρ.

```math
\rho = \sum_i p_i\,|\psi_i\rangle\langle\psi_i|, \qquad \mathrm{Tr}\,\rho = 1, \qquad \rho^2 = \rho \iff \text{pure}, \qquad \rho(t) = U\rho\,U^{\dagger}
```

### Entanglement entropy
- id: qc.S
- kind: definition
- tag: definition
- rests on: qc.mixed, qc.test

measures how mixed ρ is, and for a subsystem of a pure state, how entangled it is. Zero for a product state, ln N for a maximally entangled one.

```math
S = -\mathrm{Tr}\,\rho\ln\rho = -\sum_k p_k \ln p_k, \qquad 0 \le S \le \ln N
```

### Entanglement is monogamous
- id: qc.mono
- kind: consequence
- tag: ← entanglement test
- rests on: qc.test

if two systems A and B together are in a pure state, the pair is in a product state with everything else. So a system that is fully entangled with one partner has no entanglement left for a third.

### No signalling
- id: qc.nosig
- kind: consequence
- tag: ← unitarity
- rests on: qc.rho, qd.unitary, qm.spectral

Bob's action on his subsystem is a unitary U acting on his index only, with a as a spectator. U†U = I removes it from Alice's density matrix, for entangled states too. A measurement by Bob does not change it either once averaged over his results, which Alice does not know: his projectors sum to I. Only a nonlinear modification of quantum evolution could change ρ and let Alice receive signals faster than light.

```math
\psi'(a, b) = \sum_{b'} U_{bb'}\,\psi(a, b')
```

```math
\rho'_{aa'} = \sum_b \psi'(a, b)\,\psi'^{*}(a', b) = \sum_{b', b''} \psi(a, b')\,\psi^{*}(a', b'')\,\underbrace{\sum_b U^{*}_{bb''}\,U_{bb'}}_{(U^{\dagger}U)_{b''b'} \,=\, \delta_{b''b'}} = \rho_{aa'}
```

### No cloning
- id: qc.noclone
- kind: consequence
- tag: ← unitarity
- rests on: qd.unitary, qp.comp

no evolution copies an unknown state. Copying two states would preserve their inner product only if it were 0 or 1.

```math
U|\psi\rangle|0\rangle = |\psi\rangle|\psi\rangle,\;\; U|\phi\rangle|0\rangle = |\phi\rangle|\phi\rangle \quad\Longrightarrow\quad \langle\phi|\psi\rangle = \langle\phi|\psi\rangle^2
```

### Measurement is entanglement
- id: qc.meas
- kind: consequence
- tag: ← composite system + evolution
- rests on: qc.ent, qd.schr, qp.meas, sp.axes

a spin (see Spin) is measured along z; the apparatus starts in |0⟩ and clicks on "up". Seen from the spin alone, this is collapse; seen from spin + apparatus, it is only Schrödinger evolution. Where the boundary is drawn does not change the results.

```math
(\alpha_u|u\rangle + \alpha_d|d\rangle)\,|0\rangle \;\to\; \alpha_u|u\,1\rangle + \alpha_d|d\,0\rangle
```

### Decoherence
- id: qc.decoh
- kind: consequence
- tag: ← measurement is entanglement + density matrix
- rests on: qc.meas, qc.rho

once the apparatus or the environment records the result, the system's density matrix loses its off-diagonal terms. The superposition then looks like a classical mixture of outcomes.

```math
\begin{pmatrix} |\alpha_u|^2 & \alpha_u\alpha_d^{*} \\ \alpha_d\alpha_u^{*} & |\alpha_d|^2 \end{pmatrix} \;\to\; \begin{pmatrix} |\alpha_u|^2 & 0 \\ 0 & |\alpha_d|^2 \end{pmatrix} \qquad (\langle 0|1\rangle = 0)
```

## Two spins

### Basis
- id: ts.basis
- kind: consequence
- tag: ← composite system
- graph label: Basis for two spins
- rests on: qp.comp, sp.pauli

σ is the first spin, τ the second; the first letter in |··⟩ refers to σ. Each operator acts on its own spin as before; the other spin is a spectator.

```math
|uu\rangle,\quad |ud\rangle,\quad |du\rangle,\quad |dd\rangle, \qquad |\Psi\rangle = \psi_{uu}|uu\rangle + \psi_{ud}|ud\rangle + \psi_{du}|du\rangle + \psi_{dd}|dd\rangle
```

### Components of different spins commute
- id: ts.commute
- kind: consequence
- tag: ← observables of a subsystem
- rests on: ts.basis, qc.sub

any component of one spin can be measured together with any component of the other.

```math
[\sigma_n, \tau_m] = 0 \quad \text{for all } n, m \in \{x, y, z\}
```

### Most states are entangled
- id: ts.most
- kind: consequence
- tag: ← 2 real parameters per spin
- rests on: ts.basis, sp.param, qc.ent

a product state has 2 + 2 = 4 real parameters, a general state 8 − 2 = 6.

### A single spin always points somewhere
- id: ts.points
- kind: consequence
- tag: ← any spin state is the +1 eigenvector of some σ·n̂
- rests on: sp.pm, sp.param, qc.ent

so the three averages cannot all vanish. The same holds for σ in any product state.

```math
\langle\vec\sigma\cdot\hat n\rangle = 1 \quad\Longrightarrow\quad (\langle\sigma_x\rangle, \langle\sigma_y\rangle, \langle\sigma_z\rangle) \ne 0
```

### Singlet
- id: ts.singlet
- kind: special case
- tag: example
- rests on: ts.basis, qc.ent

a maximally entangled state.

```math
|\text{sing}\rangle = \frac{1}{\sqrt2}\big(|ud\rangle - |du\rangle\big)
```

### Each spin alone tells nothing
- id: ts.alone
- kind: consequence
- tag: ← averages in the singlet
- rests on: ts.singlet, ts.points

so the singlet is not a product state.

```math
\langle\sigma_x\rangle = \langle\sigma_y\rangle = \langle\sigma_z\rangle = 0 \quad (\text{and the same for } \tau)
```

### All information is in correlations
- id: ts.corr
- kind: consequence
- tag: ← the singlet is an eigenvector of σ_nτ_n with eigenvalue −1
- rests on: ts.singlet, qc.corr

the same component of the two spins is always opposite. In a product state the average of a product would be the product of averages, here 0.

```math
\langle\sigma_x\tau_x\rangle = \langle\sigma_y\tau_y\rangle = \langle\sigma_z\tau_z\rangle = -1
```

### Density matrix of the singlet
- id: ts.rho
- kind: consequence
- tag: ← density matrix
- rests on: ts.singlet, qc.rho, qc.test

each half looks like a completely unpolarized spin. Everything is known about the whole and nothing about the parts.

```math
\rho_{\text{sing}} = \tfrac12\,I, \qquad \langle\sigma_n\rangle = \tfrac12\,\mathrm{Tr}\,\sigma_n = 0
```

### Total spin
- id: ts.total
- kind: consequence
- tag: ← spin is angular momentum
- rests on: ts.singlet, sp.angular

S = (ħ/2)(σ + τ). The singlet has total spin 0, the three triplet states have total spin 1.

```math
\vec S^{\,2} = \frac{\hbar^2}{4}\big(6 + 2\,\vec\sigma\cdot\vec\tau\big): \qquad |\text{sing}\rangle:\; \vec\sigma\cdot\vec\tau = -3,\; \vec S^{\,2} = 0; \qquad |uu\rangle,\; \tfrac{1}{\sqrt2}(|ud\rangle + |du\rangle),\; |dd\rangle:\; \vec\sigma\cdot\vec\tau = 1,\; \vec S^{\,2} = 2\hbar^2
```

### Correlations along any axes
- id: ts.any
- kind: consequence
- tag: ← ⟨σ_iτ_j⟩ = −δ_ij in the singlet: the diagonal from above, the off-diagonal terms vanish
- rests on: ts.corr

```math
\langle\text{sing}|\,(\vec\sigma\cdot\hat a)(\vec\tau\cdot\hat b)\,|\text{sing}\rangle = -\,\hat a\cdot\hat b
```

### Bell's theorem
- id: ts.bell
- kind: consequence
- tag: ← the above
- rests on: ts.any, ts.commute, qc.nosig

suppose each spin carries in advance, in some hidden variable λ, its results A(â, λ), B(b̂, λ) = ±1 for every axis, and the result on one side does not depend on the axis chosen on the other (locality). Then for any two axes on each side the averages E(â, b̂) = ⟨AB⟩ obey the CHSH inequality, because A(â)[B(b̂) + B(b̂′)] + A(â′)[B(b̂) − B(b̂′)] = ±2 for every λ.

```math
\big|E(\hat a, \hat b) + E(\hat a, \hat b') + E(\hat a', \hat b) - E(\hat a', \hat b')\big| \le 2, \qquad \text{singlet: } 2\sqrt2
```

The singlet value comes from the correlations above with â ⟂ â′ and b̂, b̂′ at ±45° to â; experiment agrees with quantum mechanics. So the results do not exist in advance as local properties of each spin. Still, no signal can be sent this way (← no signalling): the difference from classical physics is entanglement, not randomness.
