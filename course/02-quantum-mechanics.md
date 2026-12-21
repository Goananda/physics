# Part II. Quantum mechanics

A state assigns weights to the alternatives in a Hilbert space. Reversible evolution is unitary, and it correlates subsystems. The generators of symmetries obey the classical algebra in units of ħ.

## Alternatives and weights

### Quantum alternatives
- id: qp.alt
- kind: postulate

The alternatives open to a quantum system are the closed subspaces of a complex Hilbert space, each given by its projector. Mutually exclusive alternatives are orthogonal.

```math
\Pi=\Pi^\dagger=\Pi^2,\qquad \Pi_j\Pi_k=0\quad(j\ne k)
```

### Observables
- id: qp.obs
- kind: definition
- rests on: qp.alt, sl.obs

An observable gives, for every range R of real values, the alternative that its value lies in R. Disjoint ranges give mutually exclusive alternatives, which add up to that of their union. All values together give the whole space.

```math
P_A\Big(\bigcup_kR_k\Big)=\sum_kP_A(R_k)\quad(R_j\cap R_k=\varnothing),\qquad P_A(\mathbb R)=I
```

### Spectral theorem
- id: qm.spectral
- kind: consequence
- rests on: qp.obs

Observables are the self-adjoint operators. The spectrum of an operator is the set of possible values, and its spectral measure gives the alternative for every range of values.

```math
A=\int_{\mathbb R}\lambda\,dP_A(\lambda),\qquad A_{\rm discrete}=\sum_\lambda\lambda\,\Pi_\lambda,\qquad \sum_\lambda\Pi_\lambda=I
```

### Additive weights
- id: qp.weight
- kind: postulate
- rests on: qp.alt, sl.state

A state assigns to each alternative a weight, the probability of finding it. The weight depends on the projector alone, adds over mutually exclusive alternatives and is one for the whole space.

```math
w(\Pi)\ge0,\qquad w\Big(\sum_k\Pi_k\Big)=\sum_k w(\Pi_k),\qquad w(I)=1
```

### Density operators
- id: qc.mixed
- sources: [Gleason’s theorem](https://mathweb.ucsd.edu/~nwallach/gleasonq.pdf)
- kind: consequence
- rests on: qp.weight

By Gleason’s theorem, in three or more dimensions every such assignment of weights is given by a unique density operator, positive and of unit trace. A two-dimensional space inherits this rule as a subspace of a larger one.

```math
w(\Pi)=\operatorname{Tr}(\rho\,\Pi),\qquad \rho\ge0,\qquad \operatorname{Tr}\rho=1
```

### Pure states
- id: qp.state
- kind: consequence
- rests on: qc.mixed

A state that is not a mixture of others is pure. It is given by a unit vector, the state vector, unique up to a phase.

```math
\rho=\sum_jp_j\,\vert\psi_j\rangle\langle\psi_j\vert,\qquad \rho_{\rm pure}=\vert\psi\rangle\langle\psi\vert
```

### The Born rule
- id: qp.born
- kind: consequence
- rests on: qp.state

In a pure state the weight of an alternative is the squared norm of the state vector projected onto its subspace.

```math
w(\Pi)=\langle\psi\vert\Pi\vert\psi\rangle=\Vert\Pi\vert\psi\rangle\Vert^2
```

## Superposition and uncertainty

### Superposition
- id: qp.basis
- kind: consequence
- rests on: qp.state

Every normalized linear combination of state vectors is a state vector. Every state vector is such a combination of the members of any complete orthonormal basis.

```math
\vert\psi\rangle=\sum_i \langle i\vert\psi\rangle\,\vert i\rangle,\qquad \sum_i\vert\langle i\vert\psi\rangle\vert^2=1
```

### Phase and interference
- id: qm.phase
- kind: consequence
- rests on: qp.born, qp.basis

State vectors that differ by an overall phase define the same state. Relative phases in a superposition change its weights, so its terms interfere.

```math
\psi=\psi_1+\psi_2:\qquad w(\Pi)=\langle\psi_1\vert\Pi\vert\psi_1\rangle+\langle\psi_2\vert\Pi\vert\psi_2\rangle+2\operatorname{Re}\langle\psi_1\vert\Pi\vert\psi_2\rangle
```

### Perfect distinguishability
- id: qm.orth
- kind: consequence
- rests on: qp.born

Two pure states are perfectly distinguishable in a single measurement exactly when they are orthogonal.

### Expectation value
- id: qm.avg
- kind: consequence
- rests on: qp.born, qm.spectral

An observable’s expectation is its spectral average with the weights of the state.

```math
\langle A\rangle=\operatorname{Tr}(\rho A),\qquad \langle A\rangle_{\rm pure}=\langle\psi\vert A\vert\psi\rangle
```

### Compatible observables
- id: qm.compat
- kind: consequence
- rests on: qm.spectral

Two observables are compatible, that is, have a joint spectral measure, exactly when their spectral projectors commute.

### Robertson uncertainty relation
- id: qm.uncert
- kind: consequence
- rests on: qm.avg

On the common domain of AB and BA, the commutator bounds the product of standard deviations from below.

```math
\Delta A = \sqrt{\langle A^2\rangle - \langle A\rangle^2}, \qquad \Delta A\,\Delta B \;\ge\; \tfrac12\,\big|\langle[A, B]\rangle\big|
```

## Symmetries and generators

### Quantum symmetries
- id: qd.wigner
- kind: consequence
- rests on: qp.born

A symmetry is a bijection of the states that takes every mixture to the mixture of the images with the same probabilities, and so preserves the Born weight of every pure state in every other. By Wigner’s theorem it is given by a unitary or an antiunitary operator, unique up to a phase. A symmetry connected to the identity is unitary.

```math
\rho'=U\rho\,U^\dagger,\qquad \vert\langle\varphi'\vert\psi'\rangle\vert=\vert\langle\varphi\vert\psi\rangle\vert
```

### Quantum generators
- id: qd.stone
- kind: consequence
- rests on: qd.wigner, qm.spectral

Every observable generates a continuous one-parameter group of unitary operators. Conversely, every continuous one-parameter group of symmetries has a self-adjoint generator, unique up to an additive constant.

```math
U(s)=e^{-isK},\qquad K=K^\dagger
```

### Continuous symmetries
- id: qd.sym
- kind: consequence
- rests on: qd.stone

The unitary operators of a continuous group of symmetries multiply like the group up to phases. Their generators close under the commutator up to constants.

```math
U(g)U(h)=e^{i\theta(g,h)}U(gh)
```

### Classical correspondence
- id: qd.corr
- kind: requirement
- rests on: qd.sym, hc.poisson

Written as G/ħ, the generators of a group of symmetries obey the algebra of their classical counterparts, central charges included. The commutator divided by iħ takes the place of the Poisson bracket. The constant ħ has units of action and is the same for all systems.

```math
\{G_a,G_b\}=\sum_c f_{ab}{}^{c}\,G_c+z_{ab}\quad\Longrightarrow\quad\frac{[\widehat G_a,\widehat G_b]}{i\hbar}=\sum_c f_{ab}{}^{c}\,\widehat G_c+z_{ab}I
```

### Quantum constraints
- id: qd.phys
- kind: requirement
- rests on: qd.corr, lg.phys

A classical constraint that generates gauge directions becomes an operator that annihilates every physical state. Physical observables commute with it on those states.

```math
\widehat C\,\vert\Psi\rangle=0,\qquad [\widehat O,\widehat C]\,\vert\Psi\rangle=0
```

## Unitary dynamics

### Unitary evolution
- id: qd.unitary
- kind: consequence
- rests on: qd.wigner, sl.info!, gi.homog

Reversible evolution of a closed system is a bijection of the states. A state fixes all later weights, so a mixture evolves into the mixture of the evolved states with the same probabilities, and the evolution is a symmetry. Continuity in time makes it unitary, and homogeneity of time makes it a one-parameter group.

```math
\rho(t)=U(t)\rho(0)U(t)^\dagger,\qquad U(t+s)=U(t)U(s),\qquad U(t)^\dagger=U(t)^{-1}=U(-t)
```

### Hamiltonian
- id: qd.H
- kind: consequence
- rests on: qd.unitary, qd.corr

The Hamiltonian is the generator of time translations.

```math
U(t)=e^{-itH/\hbar}
```

### Schrödinger equation
- id: qd.schr
- kind: consequence
- rests on: qd.H

On the domain of the Hamiltonian, unitary evolution satisfies the Schrödinger equation. External conditions that change with time make the Hamiltonian depend on time.

```math
i\hbar\,\frac{d}{dt}\vert\psi(t)\rangle=H(t)\vert\psi(t)\rangle
```

### Heisenberg equation
- id: qd.heis
- kind: consequence
- rests on: qd.schr, qm.avg

Unitary conjugation transfers evolution to observables while preserving all expectation values. An observable without explicit time dependence is conserved exactly when it commutes with the Hamiltonian, that is, when the group it generates preserves the Hamiltonian.

```math
L_H(t)=U^\dagger L(t)U,\qquad \frac{dL_H}{dt}=U^\dagger\left(\frac i\hbar[H,L]+\frac{\partial L}{\partial t}\right)U
```

### Stability
- id: qd.stable
- kind: requirement
- rests on: qd.H, qm.spectral

The energy spectrum of a closed system is bounded below. A state of lowest energy, if there is one, is a ground state.

### Energy and phase
- id: qd.sol
- kind: consequence
- rests on: qd.H, qm.spectral, qm.phase

An energy eigenstate acquires only a phase. Energy differences determine the relative phase frequencies.

```math
H\vert E\rangle=E\vert E\rangle,\qquad U(t)\vert E\rangle=e^{-iEt/\hbar}\vert E\rangle
```

## Subsystems and entanglement

### Subsystems
- id: qc.sub
- kind: definition
- rests on: qm.compat

A subsystem is given by the algebra of its observables. Subsystems are independent when every observable of one is compatible with every observable of the other. They compose a system when together they generate all its observables.

### Composition
- id: qp.comp
- kind: consequence
- rests on: qc.sub

If each of two independent subsystems has all the observables of a Hilbert space of its own, the system they compose has the tensor product as its Hilbert space.

```math
\mathcal H_{AB}=\mathcal H_A\otimes\mathcal H_B,\qquad L_A\mapsto L_A\otimes I_B,\qquad M_B\mapsto I_A\otimes M_B
```

### Entanglement
- id: qc.ent
- kind: definition
- rests on: qp.comp, qp.state

A pure state is entangled across a partition precisely when it cannot be written as a product of subsystem states.

### Bell correlations
- id: qc.bell
- sources: [Loophole-free test](https://arxiv.org/abs/1511.03189)
- kind: experiment
- rests on: qc.ent, qc.sub, qm.avg

Correlations of entangled systems violate the bound obeyed by all outcomes ±1 that are fixed in advance and do not depend on distant settings.

```math
\mathcal B=A_1B_1+A_1B_2+A_2B_1-A_2B_2,\qquad \vert\langle\mathcal B\rangle\vert_{\rm local}\le2,\qquad \vert\langle\mathcal B\rangle\vert_{\rm quantum}\le2\sqrt2
```

### Reduced state
- id: qc.rho
- kind: consequence
- rests on: qp.comp, qm.avg

Tracing the joint density operator over the complement gives the unique state reproducing all local expectations.

```math
\rho_A=\operatorname{Tr}_B\rho_{AB},\qquad \langle L_A\rangle=\operatorname{Tr}_A(\rho_A L_A)
```

### Schmidt decomposition
- id: qc.test
- kind: consequence
- rests on: qc.rho, qm.spectral

A pure bipartite state has paired orthonormal Schmidt vectors. Its reduced states share the same nonzero spectrum.

```math
\vert\Psi\rangle=\sum_i\sqrt{p_i}\,\vert a_i\rangle\otimes\vert b_i\rangle,\qquad p_i>0,\quad\sum_i p_i=1
```

### Connected correlations
- id: qc.corr
- kind: definition
- rests on: qc.rho

The connected correlation of two local observables is the part of their joint expectation that the reduced states do not fix. All of them vanish exactly when the joint state is the product of its reduced states.

```math
C(L_A,M_B)=\langle L_A M_B\rangle-\langle L_A\rangle\langle M_B\rangle
```

### Monogamy for a pure pair
- id: qc.mono
- kind: consequence
- rests on: qc.corr

A subsystem in a pure state is uncorrelated with everything else. If two subsystems are in a pure joint state, neither of them is correlated with anything outside the pair.

### No cloning
- id: qc.noclone
- kind: consequence
- rests on: qd.unitary, qp.comp

Unitarity permits exact copying of a set of distinct pure states only if they are mutually orthogonal.

## Entropy and information

### Von Neumann entropy
- id: qc.S
- kind: definition
- rests on: qc.test, qc.ent

The von Neumann entropy measures how mixed a state is and vanishes exactly for pure states. The two parts of a pure bipartite state have equal entropy, their entanglement entropy.

```math
S(\rho)=-\operatorname{Tr}(\rho\ln\rho),\qquad S(A)=S(B)=-\sum_i p_i\ln p_i
```

### Relative entropy
- id: qc.relent
- kind: definition
- rests on: qc.S, qc.rho

Relative entropy measures how well a state ρ can be told apart from a state σ. It is nonnegative, vanishes only for equal states and cannot grow when a subsystem is discarded.

```math
S(\rho\Vert\sigma)=\operatorname{Tr}\rho(\ln\rho-\ln\sigma)\ge0,\qquad S(\rho_A\Vert\sigma_A)\le S(\rho_{AB}\Vert\sigma_{AB})
```

### Mutual information
- id: qc.mutual
- kind: definition
- rests on: qc.relent, qc.corr

Mutual information is the relative entropy between a joint state and the product of its reduced states. It measures all their correlations and vanishes only without them.

```math
I(A\mathbin{:}B)=S(\rho_{AB}\Vert\rho_A\otimes\rho_B)=S(A)+S(B)-S(AB)
```

### First law of entanglement
- id: qc.first
- kind: consequence
- rests on: qc.relent

When a state ρ changes to ρ′, the expectation value of its modular Hamiltonian K grows by the change of the entropy plus the relative entropy of ρ′ to ρ. To first order the relative entropy vanishes, so the two changes are equal.

```math
K=-\ln\rho,\qquad \Delta\langle K\rangle=\Delta S+S(\rho'\Vert\rho),\qquad \delta\langle K\rangle=\delta S
```

## Records and decoherence

### Unitary measurement
- id: qc.meas
- kind: consequence
- rests on: qd.unitary, qp.comp, qm.spectral, qm.orth, qp.basis

An interaction records an observable when it leaves the eigenstates unchanged and gives a second system a state for each eigenvalue, the record, perfectly distinguishable from the other records. By linearity a superposition becomes a state that correlates eigenvalues with orthogonal records.

```math
|\psi\rangle|r_0\rangle\longmapsto|\Psi\rangle=\sum_k(\Pi_k|\psi\rangle)|r_k\rangle,\qquad \langle r_j|r_k\rangle=\delta_{jk}
```

### Relative states
- id: qc.relative
- kind: definition
- rests on: qp.comp, qp.born

The partial inner product of a joint state with a state vector |r_k⟩ of one subsystem gives, once normalized, the relative state of the other subsystem S. Its squared norm before normalization is the Born weight of |r_k⟩.

```math
|\widetilde\psi_k\rangle=(I_S\otimes\langle r_k|)|\Psi\rangle,\qquad w_k=\|\widetilde\psi_k\|^2,\qquad |\psi_k\rangle=\frac{|\widetilde\psi_k\rangle}{\sqrt{w_k}}
```

### Conditional state
- id: qp.meas
- kind: consequence
- rests on: qc.meas, qc.relative

The state conditioned on an ideal measurement record of nonzero weight obeys the Lüders rule.

```math
\rho_k=\frac{\Pi_k\rho\Pi_k}{\operatorname{Tr}(\rho\Pi_k)}
```

### Decoherence
- id: qc.decoh
- kind: consequence
- rests on: qc.meas, qc.rho, qm.phase

Environmental records suppress local interference in the basis selected by the interaction. Global coherence persists.

```math
\vert\Psi\rangle=\sum_j c_j\vert j\rangle\vert E_j\rangle,\qquad \rho_{jk}=c_j c_k^*\langle E_k\vert E_j\rangle
```

### No signalling
- id: qc.nosig
- kind: consequence
- rests on: qp.meas, qc.sub, qm.avg

Recording an observable and ignoring the record leaves the expectation of another observable B unchanged in every state exactly when the two commute. Every operation on one of two independent subsystems acts through operators that commute with the observables of the other, so their correlations carry no signal.

```math
\sum_k\Pi_kB\,\Pi_k=B\quad\Longleftrightarrow\quad[\Pi_k,B]=0\ \text{ for all }k
```

## Rotations and spin

### Rotation generators
- id: sp.rot
- kind: consequence
- rests on: qd.corr, hc.angular

Angular momentum generates rotations. Its components realize the rotation algebra, with total squared angular momentum as a Casimir operator.

```math
[J_i,J_j]=i\hbar\sum_k\varepsilon_{ijk}J_k,\qquad [\mathbf J^2,J_i]=0
```

### Angular momentum spectrum
- id: pl.Lq
- kind: consequence
- rests on: sp.rot, qd.sym

Representations of the rotation group up to phases are representations of its double cover SU(2). The irreducible ones have integer or half-integer angular momentum.

```math
\mathbf J^2=\hbar^2 j(j+1)I,\qquad J_z\vert j,m\rangle=\hbar m\vert j,m\rangle,\quad m=-j,\ldots,j
```

### Spin ½ and Pauli algebra
- id: sp.algebra
- kind: consequence
- rests on: pl.Lq

The fundamental representation of SU(2) carries spin ½. The Pauli matrices encode its generators and their products.

```math
S_i=\frac{\hbar}{2}\sigma_i,\qquad \sigma_i\sigma_j=\delta_{ij}I+i\sum_k\varepsilon_{ijk}\sigma_k
```

## Canonical pairs

### Canonical commutation relations
- id: pl.xp
- kind: consequence
- rests on: qd.corr, hc.props

A coordinate X and its conjugate momentum P generate shifts of each other. Their classical bracket is a central charge, which the correspondence carries over to the commutator on a common invariant domain.

```math
[X_i,P_j]=i\hbar\delta_{ij} I,\qquad [X_i,X_j]=[P_i,P_j]=0
```

### Weyl relations
- id: pl.loop
- sources: [Phase-space displacements](https://arxiv.org/abs/2111.08894)
- kind: consequence
- rests on: pl.xp, hc.area!, qm.phase

Displacements of phase space act by unitary operators. Exchanging two of them produces a phase, the symplectic area they span in units of ħ.

```math
W(u)=\exp\Big[\frac i\hbar\sum_i\big(u_{p_i}X_i-u_{q_i}P_i\big)\Big],\qquad W(u)W(v)=e^{-i\omega(u,v)/\hbar}\,W(v)W(u)
```

### Position representation
- id: pl.wave
- kind: consequence
- rests on: pl.loop, qp.born

For finitely many canonical pairs, the Weyl relations have a single irreducible representation up to unitary equivalence: the square-integrable functions on configuration space. The squared modulus of the amplitude ψ, the function that represents a state, is the probability density of the coordinates.

```math
\psi(x)=\langle x\vert\psi\rangle,\qquad (X_i\psi)(x)=x_i\psi(x),\qquad \int\vert\psi(x)\vert^2 dx=1
```

### Momentum
- id: pl.P
- kind: consequence
- rests on: pl.wave

In the position representation momentum translates the amplitude and acts by differentiation.

```math
\left(e^{-iaP/\hbar}\psi\right)(x)=\psi(x-a),\qquad P=-i\hbar\frac{d}{dx}
```

### Momentum representation
- id: pl.pstates
- kind: consequence
- rests on: pl.P, qm.spectral

Momentum eigenfunctions are plane waves. The Fourier transform relates position and momentum amplitudes.

```math
\langle x\vert p\rangle=\frac{e^{ipx/\hbar}}{\sqrt{2\pi\hbar}},\qquad \widetilde\psi(p)=\int\langle p\vert x\rangle\psi(x)\,dx
```

### Semiclassical state count
- id: pl.count
- kind: consequence
- rests on: pl.pstates, hc.liouville

For n canonical pairs, the leading semiclassical state count is phase volume divided by the quantum cell volume, before internal degeneracies.

```math
N(R)\simeq\frac{1}{(2\pi\hbar)^n}\int_R d\Gamma
```

### Heisenberg uncertainty
- id: pl.heis
- kind: consequence
- rests on: pl.xp, qm.uncert

Each canonical pair has a state-independent lower bound on its uncertainty product.

```math
\Delta x\,\Delta p \;\ge\; \frac{\hbar}{2}
```

### Spectral limit on clocks
- id: pl.time
- kind: consequence
- rests on: qd.stable, pl.loop

If the energy is bounded below, no self-adjoint time operator is conjugate to it, because such an operator would generate arbitrary shifts of the energy spectrum.

## Histories and the classical limit

### Path integral
- id: pl.paths
- kind: consequence
- rests on: qd.H, pl.pstates, hp.action, lg.action

Dividing the evolution into short steps turns the transition amplitude into a sum over histories in phase space. Each history contributes a phase equal to its action in units of ħ. For a Hamiltonian quadratic in the momenta, the integral over the momenta leaves the action on configuration space.

```math
\langle x_b\vert U(t_b-t_a)\vert x_a\rangle=\int\mathcal D x\,\mathcal D p\,e^{\frac i\hbar\int(p\,dx-H\,dt)}=\int_{x_a}^{x_b}\mathcal D x\,e^{iS[x]/\hbar}
```

### Stationary phase
- id: pl.why
- kind: consequence
- rests on: pl.paths, hj.eq

Where the action differs between the histories by many units of ħ, those of stationary action dominate the path integral and can interfere. The phase of each branch is its classical action in units of ħ, and this action obeys the Hamilton–Jacobi equation.

```math
\psi\simeq\sum_jR_j\,e^{iS_j/\hbar},\qquad \partial_tS_j+H(x,\nabla S_j)=0
```

### Ehrenfest theorem and classical motion
- id: pl.ehren
- kind: consequence
- rests on: pl.xp, qd.heis, hc.eqs!

Expectation values of the canonical variables obey Hamilton’s equations when the derivatives of the Hamiltonian vary negligibly over the spread of the state.

```math
\frac{d\langle X_i\rangle}{dt}=\left\langle\frac{\partial H}{\partial P_i}\right\rangle\simeq\frac{\partial H}{\partial p_i}\bigg\vert_{\langle X\rangle,\langle P\rangle},\qquad \frac{d\langle P_i\rangle}{dt}=-\left\langle\frac{\partial H}{\partial X_i}\right\rangle\simeq-\frac{\partial H}{\partial q_i}\bigg\vert_{\langle X\rangle,\langle P\rangle}
```

## Quantized normal modes

### Raising and lowering operators
- id: ho.ladder
- kind: consequence
- rests on: tv.osc, pl.xp, qd.H

The canonical commutator fixes the algebra of the operators that raise and lower the energy of a mode by one quantum.

```math
a=\sqrt{\frac{\omega}{2\hbar}}\left(Q+\frac{iP}{\omega}\right),\qquad [a,a^\dagger]=I,\qquad H=\frac{P^2+\omega^2Q^2}{2}=\hbar\omega\left(a^\dagger a+\tfrac12\right)
```

### Oscillator spectrum
- id: ho.levels
- kind: consequence
- rests on: ho.ladder, tv.osc!, pl.count!

Positivity of a†a ends the descending ladder at a state of lowest energy, the ground state. Adjacent levels differ by one quantum of energy and one phase-space cell.

```math
E_n=\hbar\omega\left(n+\tfrac12\right),\qquad n=0,1,\ldots,\qquad \Delta\mathcal A=\frac{2\pi}{\omega}\Delta E=2\pi\hbar
```

### Ground-state fluctuations
- id: ho.ground
- kind: consequence
- rests on: ho.levels, pl.heis

The ground state of a mode fluctuates in both canonical variables and saturates the uncertainty relation.

```math
a\vert0\rangle=0,\qquad \langle Q^2\rangle_0=\frac{\hbar}{2\omega},\qquad \Delta Q\,\Delta P=\frac{\hbar}{2}
```
