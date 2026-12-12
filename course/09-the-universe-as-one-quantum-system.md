# Part IX. The universe as one quantum system

A quantum description of the entire universe must account for its internal observers, clocks and records.

## Records, branches and probabilities

### Consistency of records
- id: ev.problem
- kind: consequence
- rests on: qc.decoh, qp.meas, qc.relative!, ev.everett!

For observers who faithfully copy the same stable record, the conditional weight of disagreement vanishes.

### Branching histories
- id: ev.branch
- kind: consequence
- rests on: ev.problem, en.second, pl.ehren

Decohered records define approximately autonomous histories. Stable localized states support classical motion within branches, with a common arrow fixed by the low-entropy past.

### Typical frequencies
- id: ev.born
- kind: consequence
- rests on: ev.branch, qp.born!, qp.comp

For independent repetitions, the total Born weight of histories whose frequencies differ from the predicted probabilities by a fixed tolerance or more vanishes asymptotically.

### Gleason’s theorem
- id: ev.measure
- sources: [Gleason’s theorem](https://mathweb.ucsd.edu/~nwallach/gleasonq.pdf)
- kind: consequence
- rests on: qm.spectral, qc.mixed

In finite complex dimension ≥ 3, a normalized noncontextual probability measure additive on orthogonal projectors has the Born form for a unique density operator.

```math
w(P)=\mathrm{Tr}(\rho P)
```

## Subsystems and emergent space

### Reconstruction from a state and a Hamiltonian
- id: hs.thesis
- sources: [The proposal](https://arxiv.org/abs/1801.08132)
- kind: speculation
- rests on: ev.branch, ip.suggest

A universal state and Hamiltonian might determine the observable algebras, subsystem structure and spatial locality.

### Finite state space
- id: hs.finite
- sources: [Local finiteness proposal](https://arxiv.org/abs/1704.00066)
- kind: hypothesis
- rests on: bh.every, qc.S

A horizon entropy bound may limit the dimension of the accessible Hilbert space if it applies to arbitrary mixtures of its orthogonal states.

### Unitary invariants of the state and law
- id: hs.data
- kind: consequence
- rests on: qm.spectral, qd.sol, qm.phase

In finite dimension, the energy spectrum with multiplicities and the weight of each eigenspace determine the Hamiltonian and pure state up to joint unitary equivalence.

```math
H=\sum_E E P_E,\qquad w_E=\langle\Psi\vert P_E\vert\Psi\rangle
```

### Subsystem reconstruction
- id: hs.parts
- sources: [reconstructing locality from a spectrum](https://arxiv.org/abs/1702.06142) · [a single eigenstate](https://arxiv.org/abs/1712.01850)
- kind: speculation
- rests on: hs.thesis, hs.finite, hs.data, qp.comp, cf.local, gt.flux

Locality restricts admissible subsystem decompositions through the support of interaction terms and the gauge constraints at boundaries.

### Geometry from correlations
- id: hs.space
- sources: [Geometry from entanglement](https://arxiv.org/abs/1606.08444) · [Entanglement and gravitational equations](https://arxiv.org/abs/1312.7856)
- kind: speculation
- rests on: hs.parts, bh.state, qc.mutual!

Patterns of mutual information may constrain spatial adjacency. A causal metric and its dynamics require further structure.

### Ambiguity of reconstruction
- id: hs.unique
- sources: [non-uniqueness objection](https://arxiv.org/abs/2102.08620)
- kind: consequence
- rests on: hs.data, hs.parts, hs.space

A joint symmetry of the Hamiltonian and state can transform observable algebras while preserving every internal correlation.

## Internal clocks and gravitational constraints

### Parametrized quantum dynamics
- id: wd.clock
- kind: consequence
- rests on: lg.time, lg.null, pl.P, qd.schr

A constraint linear in the momentum of an ideal clock yields Schrödinger evolution with respect to its reading.

```math
(\hat p_t+\hat H)\Psi=0,\qquad \hat p_t=-i\hbar\partial_t\quad\Longrightarrow\quad i\hbar\partial_t\Psi(t)=\hat H\Psi(t)
```

### Relational time
- id: wd.pw
- sources: [Relational dynamics](https://arxiv.org/abs/1912.00033)
- kind: consequence
- rests on: wd.clock, pl.time, qc.relative!, qc.ent

For an ideal noninteracting clock with an additive constraint, the state relative to a clock reading evolves within a stationary global state.

```math
\bigl(\hat p_\tau+\hat H_S\bigr)\vert\Psi\rangle=0,\qquad \vert\psi(\tau)\rangle\propto{}_C\langle \tau\vert\Psi\rangle
```

### Hamiltonian of a closed universe
- id: wd.zero
- kind: consequence
- rests on: ge.null!, gg.cov, lg.null

On a compact spatial slice without boundary, the generator of coordinate evolution is a sum of Hamiltonian and momentum constraints.

```math
H[N,N^i]=\int_\Sigma (N\mathcal H_\perp+N^i\mathcal H_i)\,d^3x\ \approx 0
```

### Wheeler–DeWitt constraint
- id: wd.eq
- kind: hypothesis
- rests on: wd.zero, pl.P

Canonical quantum gravity requires a consistent constraint algebra and a physical inner product on states satisfying the quantum constraints.

```math
\widehat{\mathcal H}_\perp(x)\Psi=0,\qquad \widehat{\mathcal H}_i(x)\Psi=0
```

### Semiclassical time
- id: wd.wkb
- sources: [Quantum cosmology](https://arxiv.org/abs/0804.0672)
- kind: consequence
- rests on: wd.eq, hj.eq, pl.phase, wd.pw

On an oscillatory semiclassical branch with weak backreaction, the gravitational Hamilton–Jacobi flow defines an approximate Schrödinger time for matter.

```math
\Psi\simeq A\, e^{i S_0/\hbar}\psi,\qquad i\hbar\partial_{t_{S_0}}\psi\simeq \hat H_{\rm matter}\psi
```

## Histories and spectra

### History states
- id: wd.hist
- sources: [Circuit construction](https://arxiv.org/abs/1311.6101)
- kind: consequence
- rests on: qd.H, qc.ent, qc.relative!

A positive semidefinite constraint encoding unitary propagation and a unique initial ray can determine the complete history up to normalization and phase.

### Spectral ambiguity of dynamics
- id: wd.iso
- sources: [Unitary equivalence of propagation operators](https://arxiv.org/abs/1609.08571)
- kind: consequence
- rests on: wd.hist, qm.spectral

Open-chain unitary propagation constraints with fixed input and unrestricted output are unitarily equivalent under clock-dependent basis changes, independently of the dynamics.

### Nonuniqueness of the constraint
- id: wd.weights
- kind: consequence
- rests on: wd.hist, qm.spectral

Positive reweighting of positive semidefinite constraints preserves their common kernel while allowing different excitation spectra.

```math
\ker\!\left(\sum_r w_r C_r\right)=\bigcap_r\ker C_r,\qquad C_r\geq0,\quad w_r>0
```

### Dimension of the physical state space
- id: wd.one
- sources: [Closed universes and observers](https://arxiv.org/abs/2501.02359) · [Timekeepers](https://arxiv.org/abs/2506.21489)
- kind: hypothesis
- rests on: wd.eq, hl.islands, qc.S

The physical state space of a closed universe may be one-dimensional even if observer-relative descriptions admit many effective states.

## Spectral reconstruction

### Conditions on a universal quantum theory
- id: wd.tasks
- kind: requirement
- rests on: wd.wkb, ev.measure, ev.born, if.arrow, cc.must

A universal quantum theory must recover local observables, semiclassical spacetime, effective interactions, the low-entropy past and the Born weights of internal records.

### Spectral monism
- id: wd.monism
- kind: speculation
- rests on: ev.everett, hs.parts, wd.pw, wd.hist, wd.one, wd.tasks

A single self-adjoint constraint might determine the law through its spectrum and the state through its unique normalizable zero mode.

```math
\hat C\Psi=0,\qquad \dim\ker\hat C=1
```

### Spectral data and physical observables
- id: wd.law
- kind: consequence
- rests on: wd.monism, hs.unique, wd.iso, wd.weights

Spectral reconstruction must identify physical observables up to equivalence and distinguish measurable spectral data from changes that leave all internal records invariant.
