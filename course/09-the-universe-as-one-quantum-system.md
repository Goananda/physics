# Part IX. The universe as one quantum system

The universe has no outside. A quantum description of all of it must account for its internal observers, clocks and records, and for the relation between its law and its state.

## Records, branches and probabilities

### The universal state
- id: ev.everett
- sources: [Relative states](https://plato.stanford.edu/entries/qm-everett/)
- kind: hypothesis
- rests on: qd.unitary!, qp.comp, qc.bell, gq.metric

The universe is one closed quantum system. A single state describes all of it: geometry, observers and records. No values fixed in its parts can replace this state. Nothing outside prepares, measures or times it, and it never collapses.

### Consistency of records
- id: ev.problem
- kind: consequence
- rests on: qc.decoh, qp.meas, qc.noclone, qc.relative!

Records that can be copied are mutually orthogonal. For observers who faithfully copy the same stable record, the conditional weight of disagreement vanishes.

### Branching histories
- id: ev.branch
- kind: consequence
- rests on: ev.problem, qd.heis, en.second, pl.ehren

Stable records make histories, ordered products of projectors, nearly orthogonal, so their weights add. Localized states support classical motion within each history, with a common arrow fixed by the low-entropy past.

```math
C_\alpha=\Pi_{\alpha_n}(t_n)\cdots\Pi_{\alpha_1}(t_1),\qquad\langle\Psi\vert C_\beta^\dagger C_\alpha\vert\Psi\rangle\simeq w_\alpha\,\delta_{\alpha\beta}
```

### Typical frequencies
- id: ev.born
- kind: consequence
- rests on: ev.branch, qp.born!, qp.comp

For N independent repetitions, the total Born weight of histories whose frequency f differs from the predicted probability p by a fixed tolerance ε or more vanishes asymptotically.

```math
\sum_{\vert f-p\vert\ge\varepsilon}w(f)\le\frac{p(1-p)}{N\varepsilon^2}
```

## Constraints and internal time

### Hamiltonian of a closed universe
- id: wd.zero
- kind: consequence
- rests on: ge.null, lg.time

The Hamiltonian of general relativity is a sum of constraints and a boundary charge. A closed space has no boundary, so the generator of its evolution vanishes on every solution.

```math
H[N,N^i]=\int_\Sigma (N\mathcal H_\perp+N^i\mathcal H_i)\,d^3x\ \approx 0
```

### Wheeler–DeWitt constraint
- id: wd.eq
- kind: consequence
- rests on: wd.zero, qd.phys, ev.everett

Every gravitational constraint annihilates the state of a closed universe. The state depends on the geometry of space and on matter, and on no external time.

```math
\widehat{\mathcal H}_\perp(x)\Psi=0,\qquad \widehat{\mathcal H}_i(x)\Psi=0
```

### Relational time
- id: wd.pw
- sources: [Relational dynamics](https://arxiv.org/abs/1912.00033)
- kind: consequence
- rests on: qd.phys, lg.time, qc.relative!, qc.ent, qd.schr, pl.time

When a constraint is the sum of a clock Hamiltonian and a system Hamiltonian, the state relative to a clock reading τ obeys the Schrödinger equation, while the whole is stationary. The readings of a clock with a lowest energy overlap.

```math
(\hat H_C+\hat H_S)\vert\Psi\rangle=0,\quad\vert\tau\rangle=e^{-i\hat H_C\tau/\hbar}\vert0\rangle\quad\Longrightarrow\quad i\hbar\,\partial_\tau\langle\tau\vert\Psi\rangle=\hat H_S\langle\tau\vert\Psi\rangle
```

### Semiclassical time
- id: wd.wkb
- sources: [Quantum cosmology](https://arxiv.org/abs/0804.0672)
- kind: consequence
- rests on: wd.eq, pl.why!, ev.branch, wd.pw

On an oscillatory semiclassical branch with weak backreaction, the gravitational Hamilton–Jacobi flow defines an approximate Schrödinger time for matter.

```math
\Psi\simeq A\, e^{i S_0/\hbar}\psi,\qquad i\hbar\partial_{t_{S_0}}\psi\simeq \hat H_{\rm matter}\psi
```

### Observers and generalized entropy
- id: wd.obs
- sources: [Observables in de Sitter space](https://arxiv.org/abs/2206.10780)
- kind: consequence
- rests on: wd.pw, qd.phys, bh.gen, bh.every, qf.ent

Within a horizon the constraint admits only observables that refer to the clock of an observer. For the algebra of these observables the entropy of a state is finite, and up to a constant it is the generalized entropy of the horizon.

### Freedom of the initial state
- id: wd.free
- kind: consequence
- rests on: wd.pw, qm.spectral, qc.ent

The kernel of an additive constraint pairs every energy of the system with the opposite energy of the clock, and so leaves the initial state free. If it held one state only, that state would be a product of clock and system without evolution.

```math
\ker(\hat H_C+\hat H_S)=\bigoplus_E\mathcal H_C^{(-E)}\otimes\mathcal H_S^{(E)}
```

### No-boundary state
- id: wd.begin
- sources: [Review](https://arxiv.org/abs/2303.08802)
- kind: hypothesis
- rests on: wd.eq, gq.metric!, in.euclid

The state of a closed universe is a sum over compact Euclidean geometries whose only boundary is the given space h. The law of the metric then also determines the state.

```math
\Psi[h]=\int_{\partial M=h}\mathcal D g\;e^{-S_E[g]/\hbar}
```

### Dimension of the physical state space
- id: wd.one
- sources: [Closed universes and observers](https://arxiv.org/abs/2501.02359) · [Timekeepers](https://arxiv.org/abs/2506.21489)
- kind: hypothesis
- rests on: wd.eq, hl.islands, qc.relative

The physical state space of a closed universe is one-dimensional. Many effective states exist only relative to an observer within it.

## Histories and spectra

### One constraint for many
- id: wd.weights
- sources: [Master constraint](https://arxiv.org/abs/gr-qc/0305080)
- kind: consequence
- rests on: qd.phys, qm.spectral

A family of constraints is equivalent to a single positive one, the weighted sum of their squares. The weights change its spectrum but not its kernel.

```math
\ker\sum_rw_r\hat C_r^\dagger\hat C_r=\bigcap_r\ker\hat C_r,\qquad w_r>0
```

### History states
- id: wd.hist
- sources: [Circuit construction](https://arxiv.org/abs/1311.6101)
- kind: consequence
- rests on: wd.weights, wd.free, qd.unitary, qc.relative!

One positive constraint can impose a unitary step U_t between successive clock readings and fix the state at the first reading. Its only zero mode is the superposition of the whole history, so it contains both the law and the initial state.

```math
\hat C=\sum_tD_t^\dagger D_t+\vert0\rangle\langle0\vert\otimes\bigl(I-\vert\psi_0\rangle\langle\psi_0\vert\bigr),\quad D_t=\langle t\vert-U_t\langle t-1\vert\qquad\Longrightarrow\qquad\vert\Psi\rangle\propto\sum_t\vert t\rangle\otimes U_t\cdots U_1\vert\psi_0\rangle
```

### Spectral ambiguity of dynamics
- id: wd.iso
- sources: [Unitary equivalence of propagation operators](https://arxiv.org/abs/1609.08571) · [Clock ambiguity](https://arxiv.org/abs/0708.2743)
- kind: consequence
- rests on: wd.hist, qm.spectral

For an open chain of readings a change of basis that depends on the reading removes the dynamics from the constraint. The spectrum is therefore the same for every sequence of unitary steps.

```math
W^\dagger\hat C_UW=\hat C_{\,U=I},\qquad W=\sum_t\vert t\rangle\langle t\vert\otimes U_t\cdots U_1
```

## Subsystems and emergent space

### Unitary invariants of the state and law
- id: hs.data
- kind: consequence
- rests on: qm.spectral, qd.sol, qm.phase

In finite dimension, the energy spectrum with multiplicities and the weight of each eigenspace determine the Hamiltonian and pure state up to joint unitary equivalence. If the state is the only zero mode, the spectrum alone determines both.

```math
H=\sum_E E P_E,\qquad w_E=\langle\Psi\vert P_E\vert\Psi\rangle
```

### Ambiguity of reconstruction
- id: hs.unique
- sources: [non-uniqueness objection](https://arxiv.org/abs/2102.08620)
- kind: consequence
- rests on: hs.data, qd.wigner, qc.sub

A joint symmetry of the Hamiltonian and state can transform the algebras of observables, and with them the subsystems, while preserving every internal correlation.

### Finite state space
- id: hs.finite
- sources: [Local finiteness proposal](https://arxiv.org/abs/1704.00066)
- kind: consequence
- rests on: bh.micro, bh.every!

While the expansion stays accelerated, an observer has access to finitely many independent states.

```math
\dim\mathcal H\simeq e^{S_{\rm dS}}
```

### Reconstruction from the state and the law
- id: hs.thesis
- sources: [The proposal](https://arxiv.org/abs/1801.08132)
- kind: speculation
- rests on: ev.everett, hs.data, hs.unique, ip.suggest

The universal state and its law determine the algebras of observables, the subsystems and their arrangement in space, up to the joint symmetries of both.

### Subsystem reconstruction
- id: hs.parts
- sources: [reconstructing locality from a spectrum](https://arxiv.org/abs/1702.06142) · [a single eigenstate](https://arxiv.org/abs/1712.01850)
- kind: speculation
- rests on: hs.thesis, hs.finite, qp.comp, cf.local, gq.hard

The subsystems are the factors that the Hamiltonian couples only a few at a time. Where such a decomposition exists, the spectrum generically fixes it, and constraints tie neighbouring factors together at their boundaries.

```math
\hat H=\sum_A\hat h_A+\sum_{A<B}\hat h_{AB}+\cdots
```

### Space from mutual information
- id: hs.space
- sources: [Geometry from entanglement](https://arxiv.org/abs/1606.08444)
- kind: speculation
- rests on: hs.parts, bh.state, hl.law, qc.mutual!

The mutual information of subsystems defines their distance in space. Where the entropy across every surface is proportional to its area, local equilibrium gives this geometry the dynamics of general relativity.

## Spectral reconstruction

### Conditions on a universal quantum theory
- id: wd.tasks
- kind: requirement
- rests on: wd.wkb, ev.born, if.arrow, sm.lagrangian!, cc.must

A universal quantum theory must recover local observables, semiclassical spacetime, effective interactions, the low-entropy past and the Born weights of internal records.

### Spectral monism
- id: wd.monism
- kind: speculation
- rests on: ev.everett, hs.data!, hs.space, wd.hist, wd.one, wd.tasks

A single self-adjoint constraint is both the law and the state of the universe. Its spectrum determines the law, and its unique normalizable zero mode is the state.

```math
\hat C\Psi=0,\qquad \dim\ker\hat C=1
```

### Spectral data and physical observables
- id: wd.law
- kind: consequence
- rests on: wd.monism, hs.unique!, wd.iso, wd.weights

Equal spectra can carry different histories, and a reweighted constraint has another spectrum but the same internal records. The spectrum therefore determines physical observables only relative to a decomposition into clock, systems and observers.
