# Part II. Quantum mechanics

Unitary evolution correlates subsystems. The Born rule assigns weights to their records.

## States and observables

### Pure states
- id: qp.state
- kind: postulate
- rests on: sl.state

A unit vector in a complex Hilbert space represents a pure quantum state.

### Superposition
- id: qp.basis
- kind: definition
- rests on: qp.state

Every pure state admits a coherent expansion in any complete orthonormal basis.

```math
\vert\psi\rangle=\sum_i \langle i\vert\psi\rangle\,\vert i\rangle,\qquad \sum_i\vert\langle i\vert\psi\rangle\vert^2=1
```

### Observables
- id: qp.obs
- kind: postulate
- rests on: qp.state

Self-adjoint linear operators represent observables. Their spectra give the possible values.

```math
A=A^\dagger
```

### Spectral theorem
- id: qm.spectral
- kind: consequence
- rests on: qp.obs

Each observable has a projection-valued spectral measure. For a discrete spectrum its orthogonal eigenspaces resolve the identity.

```math
A=\int_{\mathbb R}\lambda\,dP_A(\lambda),\qquad A_{\rm discrete}=\sum_\lambda\lambda\,\Pi_\lambda,\qquad \sum_\lambda\Pi_\lambda=I
```

## Born weights and uncertainty

### The Born rule
- id: qp.born
- kind: postulate
- rests on: qm.spectral

The weight of an alternative is the squared norm of the state projected onto its subspace. Orthogonal alternatives have additive weights.

```math
w(\Pi)=\langle\psi\vert\Pi\vert\psi\rangle=\Vert\Pi\vert\psi\rangle\Vert^2
```

### Quantum rays
- id: qm.phase
- kind: consequence
- rests on: qp.born

Vectors differing by an overall phase define the same pure state. Relative phases affect interference.

### Perfect distinguishability
- id: qm.orth
- kind: consequence
- rests on: qm.spectral, qp.born

Two pure states are perfectly distinguishable in a single measurement exactly when they are orthogonal.

### Expectation value
- id: qm.avg
- kind: consequence
- rests on: qp.born, qm.spectral

An observable’s expectation is its spectral average with Born weights.

```math
\langle A\rangle=\langle\psi\vert A\vert\psi\rangle
```

### Compatible observables
- id: qm.compat
- kind: consequence
- rests on: qm.spectral

Two sharp observables admit a joint spectral measure exactly when their spectral projectors commute.

### Robertson uncertainty relation
- id: qm.uncert
- kind: consequence
- rests on: qm.avg, qp.obs

On the common domain of AB and BA, the commutator bounds the product of standard deviations from below.

```math
\Delta A = \sqrt{\langle A^2\rangle - \langle A\rangle^2}, \qquad \Delta A\,\Delta B \;\ge\; \tfrac12\,\big|\langle[A, B]\rangle\big|
```

## Unitary dynamics

### Autonomous evolution
- id: qp.evol
- kind: postulate
- rests on: qp.state, sl.law, sl.info

A closed autonomous system evolves by a strongly continuous one-parameter group of norm-preserving linear maps.

```math
U(0)=I,\qquad U(t+s)=U(t)U(s),\qquad \Vert U(t)\psi\Vert=\Vert\psi\Vert
```

### Unitarity
- id: qd.unitary
- kind: consequence
- rests on: qp.evol

Linear norm preservation implies inner-product preservation. Reversibility makes the resulting isometry unitary.

```math
U(t)^\dagger=U(t)^{-1}=U(-t)
```

### Hamiltonian
- id: qd.H
- kind: consequence
- rests on: qd.unitary, qp.obs

A strongly continuous one-parameter unitary group has a unique self-adjoint generator. For time translations the generator is H/ħ.

```math
U(t)=e^{-itH/\hbar}
```

### Schrödinger equation
- id: qd.schr
- kind: consequence
- rests on: qd.H

On the domain of the Hamiltonian, unitary time evolution satisfies the Schrödinger equation.

```math
i\hbar\,\frac{d}{dt}\vert\psi(t)\rangle=H\vert\psi(t)\rangle
```

### Stability
- id: qd.stable
- kind: requirement
- rests on: qd.H, qm.spectral

Stability requires an energy spectrum bounded below. A ground state exists if the lower bound is an eigenvalue.

### Energy and phase
- id: qd.sol
- kind: consequence
- rests on: qd.H, qm.spectral, qm.phase

An energy eigenstate acquires only a phase. Energy differences determine the relative phase frequencies.

```math
H\vert E\rangle=E\vert E\rangle,\qquad U(t)\vert E\rangle=e^{-iEt/\hbar}\vert E\rangle
```

### Heisenberg equation
- id: qd.heis
- kind: consequence
- rests on: qd.schr, qm.avg

Unitary conjugation transfers evolution to observables while preserving all expectation values.

```math
L_H(t)=U^\dagger L(t) U,\qquad \frac{dL_H}{dt}=\frac{i}{\hbar}[H,L_H]+U^\dagger\frac{\partial L}{\partial t}U
```

## Generators and correspondence

### Continuous symmetries
- id: qd.sym
- kind: requirement
- rests on: qd.H, qd.heis, hc.noether, qm.phase

Continuous symmetries connected to the identity act projectively by unitaries. A time-independent generator is conserved when its group preserves the Hamiltonian.

```math
U(s)=e^{-isG/\hbar},\qquad U(s)^\dagger H U(s)=H\ \Longrightarrow\ G_H(t)=G
```

### Classical correspondence
- id: qd.corr
- kind: requirement
- rests on: qd.heis, hc.props, hp.motion

The commutator divided by iħ and the Poisson bracket obey the same Lie and product identities. Their dynamics must agree semiclassically.

```math
\frac{[\widehat F,\widehat G]}{i\hbar}\ \longleftrightarrow\ \{F,G\}
```

## Subsystems and entanglement

### Composition
- id: qp.comp
- kind: postulate
- rests on: qp.state

The Hilbert space of independently specified subsystems is the tensor product of their Hilbert spaces.

```math
\mathcal H_{AB}=\mathcal H_A\otimes\mathcal H_B
```

### Local observables
- id: qc.sub
- kind: consequence
- rests on: qp.comp, qm.compat, qp.born

Observables acting on different tensor factors commute and admit joint probabilities.

```math
[L_A\otimes I_B,I_A\otimes M_B]=0
```

### Entanglement
- id: qc.ent
- kind: definition
- rests on: qp.comp

A pure state is entangled across a partition precisely when it cannot be written as a product of subsystem states.

### Density operators
- id: qc.mixed
- kind: definition
- rests on: qm.avg, qd.unitary

A density operator is positive with unit trace. Pure states have rank one. Unitary evolution preserves the spectrum.

```math
\rho=\sum_j p_j\vert\psi_j\rangle\langle\psi_j\vert,\qquad \rho(t)=U(t)\rho(0)U(t)^\dagger
```

### Reduced state
- id: qc.rho
- kind: consequence
- rests on: qc.sub, qm.avg, qc.mixed

Tracing the joint density operator over the complement gives the unique state reproducing all local expectations.

```math
\rho_A=\operatorname{Tr}_B\rho_{AB},\qquad \langle L_A\rangle=\operatorname{Tr}_A(\rho_A L_A)
```

### Connected correlations
- id: qc.corr
- kind: definition
- rests on: qc.ent, qm.avg, qc.sub, qc.mixed

A bipartite state factorizes exactly when all connected correlations between bounded local observables vanish.

```math
C(L_A,M_B)=\langle L_A M_B\rangle-\langle L_A\rangle\langle M_B\rangle
```

### Schmidt decomposition
- id: qc.test
- kind: consequence
- rests on: qc.rho, qc.ent, qm.spectral

A pure bipartite state has paired orthonormal Schmidt vectors. Its reduced states share the same nonzero spectrum.

```math
\vert\Psi\rangle=\sum_i\sqrt{p_i}\,\vert a_i\rangle\otimes\vert b_i\rangle,\qquad p_i>0,\quad\sum_i p_i=1
```

### Von Neumann entropy
- id: qc.S
- kind: definition
- rests on: qc.mixed, qc.test

For a pure bipartite state, either subsystem’s von Neumann entropy equals the entanglement entropy across the partition.

```math
S(\rho)=-\operatorname{Tr}(\rho\ln\rho),\qquad S(A)=S(B)=-\sum_i p_i\ln p_i
```

### Mutual information
- id: qc.mutual
- kind: definition
- rests on: qc.S, qc.corr

Quantum mutual information measures total correlations. It vanishes exactly for product states.

```math
I(A\mathbin{:}B)=S(A)+S(B)-S(AB)
```

### Monogamy for a pure pair
- id: qc.mono
- kind: consequence
- rests on: qc.test, qc.mixed

A subsystem in a pure state factorizes from every extension. Neither member of a pure pair can share entanglement with its complement.

### No cloning
- id: qc.noclone
- kind: consequence
- rests on: qd.unitary, qp.comp

Unitarity permits exact copying of a set of distinct pure states only if they are mutually orthogonal.

### No signalling
- id: qc.nosig
- kind: consequence
- rests on: qc.rho, qd.unitary, qp.comp, qp.born

A trace-preserving quantum operation on one subsystem leaves the reduced state of its complement unchanged.

## Relative states and decoherence

### Everett’s relative-state formulation
- id: ev.everett
- sources: [Relative states](https://plato.stanford.edu/entries/qm-everett/)
- kind: postulate
- rests on: qp.comp, qd.unitary

The state of a closed system completely describes its subsystems, observers and records. The whole evolves unitarily without physical collapse.

### Unitary measurement
- id: qc.meas
- kind: consequence
- rests on: ev.everett, qc.ent, qm.spectral, qm.orth

An ideal unitary measurement correlates distinct eigenvalues with orthogonal records while preserving states within each eigenspace.

```math
|\psi\rangle|r\rangle\longmapsto|\Psi\rangle=\sum_k(\Pi_k|\psi\rangle)|A_k\rangle,\qquad \langle A_j|A_k\rangle=\delta_{jk}
```

### Relative states
- id: qc.relative
- kind: definition
- rests on: qp.comp, qp.born, qc.sub

For a record of nonzero Born weight, the normalized partial inner product with its record vector defines the relative state.

```math
|\widetilde\psi_k\rangle=(I_S\otimes\langle r_k|)|\Psi\rangle,\qquad w_k=\|\widetilde\psi_k\|^2,\qquad |\psi_k\rangle=\frac{|\widetilde\psi_k\rangle}{\sqrt{w_k}}
```

### Conditional state
- id: qp.meas
- kind: consequence
- rests on: qc.meas, qc.relative, qc.mixed

The state conditioned on an ideal measurement record of nonzero weight obeys the Lüders rule.

```math
\rho_k=\frac{\Pi_k\rho\Pi_k}{\operatorname{Tr}(\rho\Pi_k)}
```

### Decoherence
- id: qc.decoh
- kind: consequence
- rests on: qc.meas, qc.rho

Environmental records suppress local interference in the basis selected by the interaction. Global coherence persists.

```math
\vert\Psi\rangle=\sum_j c_j\vert j\rangle\vert E_j\rangle,\qquad \rho_{jk}=c_j c_k^*\langle E_k\vert E_j\rangle
```

## Rotations and spin

### Rotation generators
- id: sp.rot
- kind: consequence
- rests on: qd.sym, hc.angular

Angular momentum generates rotations. Its components realize the rotation algebra, with total squared angular momentum as a Casimir operator.

```math
[J_i,J_j]=i\hbar\epsilon_{ijk}J_k,\qquad [\mathbf J^2,J_i]=0
```

### Angular momentum spectrum
- id: pl.Lq
- kind: consequence
- rests on: sp.rot

Irreducible unitary representations of SU(2), the double cover of the rotation group, have integer or half-integer angular momentum.

```math
\mathbf J^2=\hbar^2 j(j+1)I,\qquad J_z\vert j,m\rangle=\hbar m\vert j,m\rangle,\quad m=-j,\ldots,j
```

### Spin ½ and Pauli algebra
- id: sp.algebra
- kind: consequence
- rests on: pl.Lq

The fundamental representation of SU(2) carries spin ½. The Pauli matrices encode its generators and their products.

```math
S_i=\frac{\hbar}{2}\sigma_i,\qquad \sigma_i\sigma_j=\delta_{ij}I+i\epsilon_{ijk}\sigma_k
```

## Translations and canonical commutators

### Position representation
- id: pl.wave
- kind: postulate
- rests on: qp.basis, qp.born, qp.obs

A spinless particle in Euclidean space has a square-integrable position amplitude whose squared modulus gives the probability density.

```math
\psi(x)=\langle x\vert\psi\rangle,\qquad (X\psi)(x)=x\psi(x),\qquad \int\vert\psi(x)\vert^2 dx=1
```

### Configuration space
- id: pl.many
- kind: postulate
- rests on: pl.wave, qm.compat, qp.comp

The joint spectrum of the commuting particle positions is the configuration space of the many-particle wave function.

### Momentum
- id: pl.P
- kind: consequence
- rests on: pl.wave, qd.sym

Momentum generates spatial translations. In the position representation it acts by differentiation.

```math
\left(e^{-iaP/\hbar}\psi\right)(x)=\psi(x-a),\qquad P=-i\hbar\frac{d}{dx}
```

### Canonical commutation relations
- id: pl.xp
- kind: consequence
- rests on: pl.P, pl.many

Translation covariance fixes the canonical commutation relations on a common invariant domain.

```math
[X_i,P_j]=i\hbar\delta_{ij} I,\qquad [X_i,X_j]=[P_i,P_j]=0
```

### Weyl relations
- id: pl.loop
- sources: [Phase-space displacements](https://arxiv.org/abs/2111.08894)
- kind: consequence
- rests on: pl.xp, hc.area!, hc.commute, qm.phase

Exchanging the order of two phase-space translations produces a phase set by their oriented symplectic area.

```math
T(a)=e^{-iaP/\hbar},\quad B(b)=e^{ibX/\hbar},\qquad B(b)T(a)=e^{iab/\hbar}T(a)B(b)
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

For f canonical pairs, the leading semiclassical state count is phase volume divided by the quantum cell volume, before internal degeneracies.

```math
N(R)\simeq\frac{1}{(2\pi\hbar)^f}\int_R d\Gamma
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
- rests on: qd.stable, qd.sym, pl.loop

A Hamiltonian bounded below admits no self-adjoint conjugate time operator generating arbitrary unitary translations of its energy spectrum.

## Dynamics and the classical limit

### Nonrelativistic Hamiltonian
- id: pl.V
- kind: consequence
- rests on: pl.P, pl.wave, gi.free, qd.corr, tv.H

Galilean symmetry fixes the free kinetic term up to an additive constant. A local scalar potential acts by multiplication.

```math
H=\frac{\mathbf P^2}{2m}+V(\mathbf X)
```

### Ehrenfest theorem and classical motion
- id: pl.ehren
- kind: consequence
- rests on: pl.V, qd.heis, pl.xp

Mean motion obeys the classical force law when the force varies negligibly across the wave packet.

```math
m\frac{d^2\langle\mathbf X\rangle}{dt^2}=-\langle\nabla V(\mathbf X)\rangle\simeq-\nabla V(\langle\mathbf X\rangle)
```

### Semiclassical phase
- id: pl.phase
- kind: consequence
- rests on: pl.V, hj.eq, qd.schr

For a smooth semiclassical branch with slowly varying amplitude, the leading phase satisfies the Hamilton–Jacobi equation.

```math
\psi=R e^{iS/\hbar},\qquad \partial_t S+H(x,\nabla S)=0
```

### Path integral
- id: pl.paths
- kind: consequence
- rests on: qd.H, pl.wave, pl.pstates, pl.V, lg.action

The time-sliced propagator sums amplitudes over histories. Each history contributes a phase equal to its action in units of ħ.

```math
\langle x_b\vert U(t_b-t_a)\vert x_a\rangle=\int_{x_a}^{x_b}\mathcal D x\,e^{iS[x]/\hbar}
```

### Stationary phase
- id: pl.why
- kind: consequence
- rests on: pl.paths, hp.action

In the semiclassical regime, stationary action selects the leading contributions to the path integral. Distinct stationary paths can interfere.

## Quantized normal modes

### Quantum normal modes
- id: ho.H
- kind: consequence
- rests on: pl.V, tv.osc

A stable quadratic normal mode has the Hamiltonian of a harmonic oscillator.

```math
H = \frac{P^2}{2m} + \frac{m\omega^2 X^2}{2}
```

### Creation and annihilation
- id: ho.ladder
- kind: definition
- rests on: ho.H, pl.xp

The canonical commutator fixes the algebra of the operators that raise and lower the occupation number.

```math
a=\sqrt{\frac{m\omega}{2\hbar}}\left(X+\frac{iP}{m\omega}\right),\qquad [a,a^\dagger]=I,\qquad H=\hbar\omega\left(a^\dagger a+\tfrac12\right)
```

### Occupation spectrum
- id: ho.levels
- kind: consequence
- rests on: ho.ladder, qd.H, tv.osc!, pl.count!

Positivity of the number operator terminates the descending ladder. Adjacent levels differ by one quantum of energy and one phase-space cell.

```math
E_n=\hbar\omega\left(n+\tfrac12\right),\qquad n=0,1,\ldots,\qquad \Delta\mathcal A=\frac{2\pi}{\omega}\Delta E=2\pi\hbar
```

### Vacuum fluctuations
- id: ho.ground
- kind: consequence
- rests on: ho.levels, pl.heis

The mode vacuum has zero occupation and nonzero fluctuations in both canonical variables.

```math
a\vert0\rangle=0,\qquad \langle X^2\rangle_0=\frac{\hbar}{2m\omega},\qquad \Delta X\,\Delta P=\frac{\hbar}{2}
```
