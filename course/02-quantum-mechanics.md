# Part II. Quantum mechanics

States as vectors and measurement, unitary evolution, composite systems and entanglement, symmetry and the correspondence with classical mechanics, spin, position and momentum, the sum over paths and the classical limit, the oscillator.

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

a measurement that gives λᵢ leaves the system in |λᵢ⟩. So the apparatus that measures a state also prepares it, and repeating the measurement gives the same result.

## States and measurement: consequences

### Eigenvectors form an orthonormal basis
- id: qm.eigen
- kind: consequence
- tag: ← L = L†
- rests on: qp.obs

the eigenvalues are real, and eigenvectors with different eigenvalues are orthogonal. Eigenvectors with equal eigenvalues can be chosen orthogonal.

```math
\langle\lambda_j|L|\lambda_i\rangle = \lambda_i\,\langle\lambda_j|\lambda_i\rangle = \lambda_j^{*}\,\langle\lambda_j|\lambda_i\rangle \;\Longrightarrow\; \lambda_i = \lambda_i^{*}, \qquad (\lambda_i - \lambda_j)\,\langle\lambda_j|\lambda_i\rangle = 0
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

two states are orthogonal exactly when one measurement tells them apart with certainty.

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
- kind: requirement
- tag: requirement on any law, the "minus first law"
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

the possible energies and the states in which the energy is definite.

```math
H|E_j\rangle = E_j|E_j\rangle
```

### Stability
- id: qd.stable
- kind: requirement
- tag: requirement
- graph label: Stability: the energy is bounded below
- rests on: qd.eig

the energy of a system is bounded below: there is a lowest energy, and the state that has it is the ground state. With no lowest energy a system could give up energy to others without end.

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

Bob's action on his subsystem is a unitary U acting on his index only, with a as a spectator. U†U = I removes it from Alice's density matrix, for entangled states too. A measurement by Bob does not change it either once averaged over his results, which Alice does not know: his projectors sum to I. Only a nonlinear modification of quantum evolution could change ρ and carry a signal from Bob to Alice at once, over any distance.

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
- rests on: qc.ent, qd.schr, qp.meas

an apparatus that measures L is a quantum system too. It starts in a state |0⟩, and the interaction takes it to the state |i⟩ that shows the result λᵢ. The evolution is linear, so a superposition of the system becomes an entangled state of the two. Seen from the system alone, this is collapse; seen from system + apparatus, it is only Schrödinger evolution. Where the boundary is drawn does not change the results.

```math
|\lambda_i\rangle\,|0\rangle \;\to\; |\lambda_i\rangle\,|i\rangle \quad\Longrightarrow\quad \Big(\sum_i \alpha_i\,|\lambda_i\rangle\Big)\,|0\rangle \;\to\; \sum_i \alpha_i\,|\lambda_i\rangle\,|i\rangle
```

### Decoherence
- id: qc.decoh
- kind: consequence
- tag: ← measurement is entanglement + density matrix
- rests on: qc.meas, qc.rho

once the apparatus or the environment records the result, the system's density matrix loses its off-diagonal terms, because the records |i⟩ are orthogonal. The superposition then looks like a classical mixture of outcomes.

```math
\rho_{ij} = \alpha_i\,\alpha_j^{*} \;\to\; \alpha_i\,\alpha_j^{*}\,\langle j|i\rangle = |\alpha_i|^2\,\delta_{ij}
```

## Symmetry and correspondence

A symmetry acts on the states as the evolution does, by unitary operators with a Hermitian generator. The generators obey the algebra of the classical brackets, and this ties every quantum observable to the classical one.

### Symmetries and generators
- id: qd.sym
- kind: consequence
- tag: ← unitarity, as for H
- rests on: qd.H, qd.heis, hc.noether, gi.ten

a continuous symmetry acts on states by a unitary U(ε), and by the same argument as for H its generator G is Hermitian, an observable. G is conserved exactly when it commutes with H, that is, exactly when the symmetry leaves H unchanged: Noether's theorem in quantum form. For G = H this gives the conservation of energy. The generators of the symmetries of space and time carry the names of the classical quantities that generate the same transformations (← Ten symmetries, ten conserved quantities).

```math
U(\varepsilon) = e^{-i\varepsilon G/\hbar}, \quad G = G^{\dagger}, \qquad \frac{d\langle G\rangle}{dt} = 0 \;\Longleftrightarrow\; [G, H] = 0 \;\Longleftrightarrow\; U^{\dagger}HU = H
```

| Symmetry | Unitary | Generator |
| --- | --- | --- |
| Shift in time by t | e^(−iHt/ħ) | Energy H |
| Shift in space by a | e^(−iaP/ħ) | Momentum P |
| Rotation by α about n̂ | e^(−iα n̂·J/ħ) | Angular momentum J |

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

the same algebra makes the commutator the natural counterpart of the bracket. The factor i makes it Hermitian, and ħ fixes the dimensions.

```math
\text{classical:}\quad \frac{dL}{dt} = \{L, H\} \qquad\qquad \text{quantum:}\quad \frac{d\langle L\rangle}{dt} = -\frac{i}{\hbar}\,\langle[L, H]\rangle
```

```math
[L, H] \;\longleftrightarrow\; i\hbar\,\{L, H\}
```

Any observable G can stand in the place of H. The transformation that G generates changes an average at the rate −(i/ħ)⟨[L, G]⟩ (← Symmetries and generators), and the classical flow of G changes L at the rate {L, G}. So the correspondence holds for every pair of observables with one constant, the ħ of the Schrödinger equation, and the generator of a symmetry is the classical quantity that generates the same transformation. Linearity and the product rule extend the correspondence from a few basic observables to all functions of them, up to corrections of order ħ² that come from the order of factors.

## Rotations and spin

Rotations about different axes do not commute, and neither do their generators, the components of the angular momentum. Their algebra alone fixes the values that angular momentum can take and the smallest system that carries it: a spin, with two states.

### Angular momentum
- id: sp.rot
- kind: consequence
- tag: ← Symmetries and generators + correspondence, for rotations
- graph label: Angular momentum: the generators of rotations
- rests on: qd.sym, qd.corr, hc.angular

the generators J_x, J_y, J_z of the rotations about the three axes. Their commutators say how rotations combine, so they are the same for every system: the algebra of the classical angular momentum, {L_x, L_y} = L_z, with iħ in front.

```math
[J_x, J_y] = i\hbar\,J_z, \qquad [J_y, J_z] = i\hbar\,J_x, \qquad [J_z, J_x] = i\hbar\,J_y, \qquad [\vec J^{\,2}, J_x] = [\vec J^{\,2}, J_y] = [\vec J^{\,2}, J_z] = 0
```

No two components can be measured together, but each of them can be measured together with J² = J_x² + J_y² + J_z².

### Angular momentum is quantized
- id: pl.Lq
- kind: consequence
- tag: ← the algebra, by the ladder operators J_± = J_x ± iJ_y
- rests on: sp.rot

J_± raises or lowers the value of J_z by ħ and leaves J² unchanged. The ladder has to end at both sides, because J_z² cannot exceed J². So j is an integer or a half-integer, and a system with a given j has 2j + 1 states.

```math
\vec J^{\,2}\,|j\,m\rangle = \hbar^2\,j(j+1)\,|j\,m\rangle, \qquad J_z\,|j\,m\rangle = \hbar m\,|j\,m\rangle, \qquad m = -j, \dots, j, \qquad j = 0,\ \tfrac12,\ 1,\ \tfrac32,\ \dots
```

A rotation by α about z multiplies |j m⟩ by e^(−iαm). For a half-integer j a full turn changes the sign of the state.

### Spin ½: two states
- id: sp.two
- kind: consequence
- tag: ← Angular momentum is quantized, j = ½
- rests on: pl.Lq

the smallest state space that a rotation changes: j = ½, with m = +½ and m = −½, the states up and down. Its angular momentum is called spin and written S = (ħ/2)σ, so the component of σ along any axis has the eigenvalues +1 and −1.

```math
|A\rangle = \alpha_u|u\rangle + \alpha_d|d\rangle, \qquad \sigma_z|u\rangle = |u\rangle, \qquad \sigma_z|d\rangle = -|d\rangle
```

### Pauli matrices
- id: sp.pauli
- kind: consequence
- tag: ← the ladder operators in the basis |u⟩, |d⟩
- rests on: sp.two

S_{+} = S_x + iS_y turns |d⟩ into ħ|u⟩ and gives zero on |u⟩. With the phase of |d⟩ chosen so, this fixes σ_x and σ_y.

```math
\sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \qquad \sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}
```

### Pauli algebra
- id: sp.algebra
- kind: consequence
- tag: ← matrix multiplication
- rests on: sp.pauli

each sigma squares to I, and the product of two different ones is ±i times the third. So different sigmas anticommute, and their commutators are the angular momentum algebra for S = (ħ/2)σ.

```math
\sigma_x^2 = \sigma_y^2 = \sigma_z^2 = I, \qquad \sigma_x\sigma_y = -\sigma_y\sigma_x = i\,\sigma_z, \quad \sigma_y\sigma_z = -\sigma_z\sigma_y = i\,\sigma_x, \quad \sigma_z\sigma_x = -\sigma_x\sigma_z = i\,\sigma_y
```

Together with I they form a basis of all 2 × 2 matrices: every observable of a spin is a real combination of I, σ_x, σ_y and σ_z.

### A spin always points somewhere
- id: sp.exp
- kind: consequence
- tag: ← Pauli algebra: (σ·n̂)² = I, and σ·m̂ σ·n̂ + σ·n̂ σ·m̂ = 2 m̂·n̂
- rests on: sp.algebra, qm.avg, qm.phase

the component of σ along a unit vector n̂ is σ·n̂ = n_xσ_x + n_yσ_y + n_zσ_z, and it has the eigenvalues ±1 for every n̂. A state of a spin has two real parameters, four real numbers less the normalization and the overall phase, as many as a direction in space: every state is the state |n̂⟩ in which the spin points along some n̂. Measured along another direction m̂, it gives +1 or −1 with the average n̂·m̂.

```math
(\vec\sigma\cdot\hat n)^2 = I, \qquad \vec\sigma\cdot\hat n\,|\hat n\rangle = |\hat n\rangle, \qquad \langle\hat n|\,\vec\sigma\cdot\hat m\,|\hat n\rangle = \hat n\cdot\hat m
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

### Singlet
- id: ts.singlet
- kind: special case
- tag: the state of two spins with total spin zero
- rests on: ts.basis, qc.ent, qc.test

a maximally entangled state: each spin taken alone has the density matrix I/2 (← Entanglement test). Alone it points nowhere: a measurement along any axis gives +1 or −1 with equal probabilities.

```math
|\text{sing}\rangle = \frac{1}{\sqrt2}\big(|ud\rangle - |du\rangle\big), \qquad (\vec\sigma + \vec\tau)\,|\text{sing}\rangle = 0, \qquad \rho_\sigma = \rho_\tau = \tfrac12\,I
```

### All information is in correlations
- id: ts.corr
- kind: consequence
- tag: ← (σ + τ)|sing⟩ = 0, so σ_nτ_n|sing⟩ = −τ_n²|sing⟩ = −|sing⟩
- rests on: ts.singlet, qc.corr

the same component of the two spins is always opposite. In a product state the average of a product would be the product of averages, here 0.

```math
\langle\sigma_x\tau_x\rangle = \langle\sigma_y\tau_y\rangle = \langle\sigma_z\tau_z\rangle = -1
```

### Correlations along any axes
- id: ts.any
- kind: consequence
- tag: ← ⟨σ_iτ_j⟩ = −δ_ij in the singlet: the diagonal from above, the off-diagonal terms vanish
- rests on: ts.corr, sp.exp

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

## Position and momentum

A coordinate and its momentum become operators that do not commute. This is the quantum form of phase space.

### Position basis
- id: pl.x
- kind: postulate
- tag: postulate
- rests on: qp.basis

the states |x⟩ with a definite position form a continuous basis. Sums become integrals, and the Kronecker delta becomes the Dirac delta.

```math
\langle x|x'\rangle = \delta(x - x'), \qquad \int dx'\,\delta(x - x')\,f(x') = f(x)
```

### Wave function
- id: pl.wave
- kind: consequence
- tag: ← basis and components
- graph label: Wave function ψ(x)
- rests on: pl.x, qm.wave, qp.born

|ψ(x)|² is a probability density, and functions are vectors.

```math
\psi(x) = \langle x|\psi\rangle, \qquad |\psi\rangle = \int dx\,\psi(x)\,|x\rangle, \qquad \langle\psi|\phi\rangle = \int \psi^{*}(x)\,\phi(x)\,dx, \qquad \int |\psi|^2\,dx = 1
```

### Position
- id: pl.X
- kind: definition
- tag: definition
- graph label: Position operator
- rests on: pl.wave, qp.obs

multiplication by x. It is Hermitian because x is real. Its eigenfunctions are delta functions: a particle exactly at x₀.

```math
X\,\psi(x) = x\,\psi(x), \qquad X\,\delta(x - x_0) = x_0\,\delta(x - x_0)
```

### Momentum
- id: pl.P
- kind: consequence
- tag: ← symmetries and generators: momentum generates shifts, as in classical mechanics; the Taylor series gives the shift as an exponential
- graph label: Momentum operator
- rests on: pl.wave, qd.sym

P is Hermitian because d/dx is anti-Hermitian, by integration by parts.

```math
\psi(x - a) = e^{-a\,d/dx}\,\psi(x) = e^{-iaP/\hbar}\,\psi(x) \;\Longrightarrow\; P = -i\hbar\,\frac{d}{dx}, \qquad \int \phi^{*}\,\frac{d\psi}{dx}\,dx = -\int \frac{d\phi^{*}}{dx}\,\psi\,dx
```

### Several coordinates and particles
- id: pl.many
- kind: postulate
- tag: postulate, empirical
- rests on: pl.x, qm.compat, qp.comp

different coordinates commute, so they are measured together, and the wave function depends on all coordinates of all particles at once. It lives on configuration space, not in 3D space.

```math
[X_i, X_j] = 0, \qquad \psi = \psi(\vec x_1, \dots, \vec x_N)
```

### Canonical commutator
- id: pl.xp
- kind: consequence
- tag: ← X and P
- rests on: pl.X, pl.P, qd.corr, pl.many

the commutator of a coordinate with its momentum is iħ times their bracket. So the generator of shifts is the classical momentum, with the same ħ that ties the energy to the generator of shifts in time (← Correspondence with classical mechanics). Shifts along different axes commute, and each P_j shifts only x_j.

```math
[X, P]\,\psi = (XP - PX)\,\psi = i\hbar\,\psi \quad\Longrightarrow\quad [X_i, P_j] = i\hbar\,\delta_{ij}, \qquad [P_i, P_j] = 0 \;\longleftrightarrow\; \{x_i, p_j\} = \delta_{ij}
```

### Momentum eigenstates
- id: pl.pstates
- kind: consequence
- tag: ← P = −iħ d/dx; the delta is a sum of plane waves
- rests on: pl.P, qm.eigen

plane waves. The larger the momentum, the shorter the wave (de Broglie). A state of definite momentum is spread evenly over the whole line.

```math
\langle x|p\rangle = \frac{e^{ipx/\hbar}}{\sqrt{2\pi\hbar}}, \qquad \langle p'|p\rangle = \int \frac{dx}{2\pi\hbar}\; e^{i(p - p')x/\hbar} = \delta(p - p'), \qquad \lambda = \frac{2\pi\hbar}{p}
```

### Counting states
- id: pl.count
- kind: consequence
- tag: ← momentum eigenstates on a circle of length L, ψ(x + L) = ψ(x)
- rests on: pl.pstates, hp.phase

the momenta are discrete, one state per 2πħ of phase-space area. Classical phase-space volume becomes a number of states.

```math
p_n = \frac{2\pi\hbar\,n}{L}, \qquad N = \frac{\Delta x\,\Delta p}{2\pi\hbar}, \qquad dn \text{ coordinates:}\quad N = \frac{\text{phase-space volume}}{(2\pi\hbar)^{dn}}
```

### Momentum representation
- id: pl.prep
- kind: consequence
- tag: ← wave function in the basis |p⟩
- rests on: pl.pstates

ψ̃(p) is the Fourier transform of ψ(x), and |ψ̃(p)|² is the probability density of momentum. X acts as a derivative, with the opposite sign.

```math
\tilde\psi(p) = \langle p|\psi\rangle = \int \frac{dx}{\sqrt{2\pi\hbar}}\; e^{-ipx/\hbar}\,\psi(x), \qquad \psi(x) = \int \frac{dp}{\sqrt{2\pi\hbar}}\; e^{ipx/\hbar}\,\tilde\psi(p), \qquad X \to i\hbar\,\frac{d}{dp}
```

### Heisenberg uncertainty
- id: pl.heis
- kind: consequence
- tag: ← uncertainty principle + [X, P] = iħ
- rests on: pl.xp, qm.uncert, pl.prep

a property of any Fourier pair: the narrower ψ(x), the wider ψ̃(p). A Gaussian packet gives equality.

```math
\Delta x\,\Delta p \;\ge\; \frac{\hbar}{2}
```

### Time is not an operator
- id: pl.time
- kind: consequence
- tag: ← Stability: H is bounded below
- rests on: qd.stable, pl.heis

t is a parameter that labels states, not an observable, and no Hermitian time operator exists. Still, t and E behave as a Fourier pair: a packet with energy spread ΔE passes a given point within Δt ~ ħ/ΔE.

## Motion and the classical limit

### Free particle
- id: pl.free
- kind: consequence
- tag: ← Schrödinger equation with the classical H = P²/2m
- graph label: Free particle: the Schrödinger equation
- rests on: pl.P, qd.schr, tv.H, qd.corr

```math
i\hbar\,\frac{\partial\psi}{\partial t} = \frac{1}{2m}\left(-i\hbar\,\frac{\partial}{\partial x}\right)^{2}\psi = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2}
```

### Particle in a potential
- id: pl.V
- kind: consequence
- tag: ← classical H; V(X) multiplies by V(x)
- rests on: pl.free, pl.X, qd.eig

```math
H = \frac{P^2}{2m} + V(X), \qquad i\hbar\,\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2} + V(x)\,\psi, \qquad -\frac{\hbar^2}{2m}\,\psi'' + V\psi = E\,\psi
```

### Probability current
- id: pl.current
- kind: consequence
- tag: ← Schrödinger equation, V real
- rests on: pl.V

probability is conserved locally.

```math
\frac{\partial|\psi|^2}{\partial t} + \frac{\partial j}{\partial x} = 0, \qquad j = \frac{\hbar}{m}\,\mathrm{Im}\Big(\psi^{*}\,\frac{\partial\psi}{\partial x}\Big)
```

### Ehrenfest theorem
- id: pl.ehren
- kind: consequence
- tag: ← Heisenberg equation + [X, P] = iħ
- rests on: pl.V, qd.heis, pl.xp

exact for any wave function.

```math
[X, H] = \frac{i\hbar}{m}\,P, \quad [P, H] = -i\hbar\,V'(X) \quad\Longrightarrow\quad \frac{d\langle X\rangle}{dt} = \frac{\langle P\rangle}{m}, \qquad \frac{d\langle P\rangle}{dt} = -\big\langle V'(X)\big\rangle
```

### Classical limit
- id: pl.classical
- kind: consequence
- tag: ← Ehrenfest theorem
- rests on: pl.ehren, tv.newton, pl.heis

Newton's law needs F(⟨x⟩), but the theorem gives ⟨F(x)⟩. They agree when the packet is narrow compared with the scale on which the force changes, and exactly for V of at most second degree. Heavy particles stay narrow; sharp details of V scatter the wave.

```math
\langle F(x)\rangle \approx F(\langle x\rangle), \qquad \Delta x\,\Delta v \sim \frac{\hbar}{m}
```

### Phase is the classical action
- id: pl.phase
- kind: consequence
- tag: ← Schrödinger equation with ψ = R e^(iS/ħ), R and S real
- rests on: pl.V, hj.eq, pl.current

the real part is the Hamilton–Jacobi equation plus a correction of order ħ², so p = ∂S/∂x as in classical mechanics. The imaginary part is the probability current.

```math
\frac{\partial S}{\partial t} + \frac{1}{2m}\Big(\frac{\partial S}{\partial x}\Big)^2 + V = \frac{\hbar^2}{2m}\,\frac{R''}{R} \;\xrightarrow{\;\hbar\to0\;}\; \frac{\partial S}{\partial t} + H\Big(x, \frac{\partial S}{\partial x}\Big) = 0
```

### Sum over paths
- id: pl.paths
- kind: consequence
- tag: ← split U(t) into N short steps ε = t/N, insert Σ|x⟩⟨x| between them, and in each step insert Σ|p⟩⟨p| and do the Gaussian integral over p
- rests on: qd.U, pl.x, pl.pstates, pl.V, tv.H, lg.action

the amplitude to go from x_a to x_b is a sum over all paths, each with the phase of its classical action.

```math
\langle x_{k+1}|\,e^{-i\varepsilon H/\hbar}\,|x_k\rangle \approx \sqrt{\frac{m}{2\pi i\hbar\varepsilon}}\;\exp\Big[\frac{i\varepsilon}{\hbar}\Big(\frac{m}{2}\Big(\frac{x_{k+1} - x_k}{\varepsilon}\Big)^2 - V(x_k)\Big)\Big]
```

```math
\langle x_b|\,e^{-iHt/\hbar}\,|x_a\rangle = \int \mathcal{D}x(t)\; e^{\,iS[x]/\hbar}, \qquad S[x] = \int_0^t L(x, \dot x)\,dt'
```

### Why the action is stationary
- id: pl.why
- kind: consequence
- tag: ← sum over paths, ħ → 0
- rests on: pl.paths

the phases of neighbouring paths cancel, except near the path where δS = 0, whose neighbours have nearly the same phase. Only the classical path survives: the principle of stationary action is the classical limit of quantum interference.

## Harmonic oscillator

### Hamiltonian
- id: ho.H
- kind: consequence
- tag: ← particle in a potential, V = mω²x²/2; near any minimum V looks like this, see Small oscillations
- graph label: Oscillator Hamiltonian
- rests on: pl.V, tv.osc

```math
H = \frac{P^2}{2m} + \frac{m\omega^2 X^2}{2}
```

### Ladder operators
- id: ho.ladder
- kind: definition
- tag: definition
- rests on: ho.H, pl.xp

a lowers the energy by ħω, a† raises it.

```math
a = \sqrt{\frac{m\omega}{2\hbar}}\Big(X + \frac{i}{m\omega}\,P\Big), \qquad [a, a^{\dagger}] = 1, \qquad H = \hbar\omega\Big(a^{\dagger}a + \frac12\Big), \qquad [H, a] = -\hbar\omega\,a
```

### Energy levels
- id: ho.levels
- kind: consequence
- tag: ← ladder operators; a†a cannot be negative
- graph label: Oscillator energy levels
- rests on: ho.ladder, qd.eig, pl.heis

the ladder must stop at a ground state with a|0⟩ = 0. The levels are equally spaced, and the lowest energy is not zero: zero-point energy, required by the uncertainty principle.

```math
E_n = \hbar\omega\Big(n + \frac12\Big), \qquad |n\rangle = \frac{(a^{\dagger})^n}{\sqrt{n!}}\,|0\rangle
```

### Ground state
- id: ho.ground
- kind: consequence
- tag: ← a|0⟩ = 0
- rests on: ho.levels

a Gaussian, a packet of minimum uncertainty.

```math
\psi_0(x) \propto e^{-m\omega x^2/2\hbar}, \qquad \Delta x\,\Delta p = \frac{\hbar}{2}
```

### Quanta
- id: ho.quanta
- kind: consequence
- tag: ← the equally spaced levels of the oscillator
- rests on: ho.levels

|n⟩ holds n quanta of energy ħω each; a† creates a quantum and a destroys one. The quanta have no individuality: the state says only how many there are.
