# Part V. Quantum field theory

Particles as quanta of fields, causality and spin, interactions and renormalization, gauge theories, the Standard Model.

## Quantum fields and particles

Quantum mechanics, special relativity and locality fit together in one known way: the basic objects are quantum fields, and particles are their quanta.

### De Broglie relation
- id: qd.broglie
- kind: consequence
- tag: ← 4-momentum + the phases of the states of definite energy and momentum
- graph label: De Broglie relation: the phase is invariant
- rests on: qd.sol, pl.pstates, sr.p4, sr.simul, gi.ten

a state of definite energy and momentum is a plane wave (← General solution; Momentum eigenstates). Between two events separated by a in space and by t in time its phase differs by (p·a − Et)/ħ = k·a − ωt. Since (E/c, p) is a 4-vector, as (ct, a) is, this is a product of two 4-vectors, and all observers agree on it: E = ħω and p = ħk are the time part and the space part of one relation.

```math
\frac{\vec p\cdot\vec a - E\,t}{\hbar} = \frac{p_\mu a^\mu}{\hbar} = k_\mu a^\mu, \qquad p^\mu = \hbar\,k^\mu, \qquad k^\mu = \Big(\frac{\omega}{c},\ \vec k\Big)
```

A particle at rest has p = 0, and its phase is that of a clock: −mc²t₀/ħ. For an observer who sees it move with velocity v, t₀ = γ(t − v·a/c²) (← Lorentz transformation), so the clock becomes a wave with k = γmv/ħ. A moving particle has a wavelength, 2πħ/p, because simultaneity is relative.

```math
-\frac{mc^2}{\hbar}\,t_0 = -\frac{mc^2}{\hbar}\,\gamma\Big(t - \frac{\vec v\cdot\vec a}{c^2}\Big) = \frac{\vec p\cdot\vec a - E\,t}{\hbar}, \qquad \vec p = \gamma m\vec v, \quad E = \gamma mc^2
```

For slow particles the rest energy mc² is a constant in H and changes only the overall phase (← General solution). What it leaves behind is the phase that a boost gives to a state, proportional to the mass (← Ten symmetries, ten conserved quantities: the mass in the bracket of a boost with a shift).

### Natural units
- id: qf.units
- kind: definition
- tag: convention
- rests on: qd.broglie

in this part ħ = c = 1. Then energy is frequency, momentum is wave number and time is length (← De Broglie relation), so energy, momentum, mass, inverse length and inverse time are all measured in one unit, the GeV; 1 GeV⁻¹ ≈ 0.2 × 10⁻¹⁵ m.

### Why one relativistic particle is not enough
- id: qf.why
- kind: consequence
- tag: ← mass is rest energy + Heisenberg uncertainty
- rests on: sr.pE, pl.heis, qf.units

confining a particle of mass m within less than 1/m, its Compton wavelength, gives it momenta above m: energy enough to create new particles. The number of particles is not fixed, so the state space must hold any number of them.

### Quantum field
- id: qf.field
- kind: postulate
- tag: postulate; ← Classical field theory + correspondence with classical mechanics
- rests on: qf.why, cf.energy, qd.corr, pl.xp

the dynamical variables are the field operators φ(x) at each point of space, with their conjugate momenta π(x). Position is a label, not an operator, and the wave function of one particle is not a fundamental object.

```math
[\phi(\vec x), \pi(\vec y)] = i\,\delta^3(\vec x - \vec y), \qquad [\phi(\vec x), \phi(\vec y)] = 0
```

### Free field
- id: qf.free
- kind: consequence
- tag: ← a field is a set of oscillators + Harmonic oscillator, for ℒ = −½∂_μφ∂^μφ − ½m²φ²
- rests on: qf.field, cf.osc, ho.ladder

every plane wave is an oscillator with its own ladder operators, [a_k, a†_k′] = (2π)³δ³(k − k′). In the exponents k·x is the product of 4-vectors: the product of the spatial parts minus ω_k t.

```math
\phi(x) = \int\frac{d^3k}{(2\pi)^3\sqrt{2\omega_k}}\,\Big(a_{\vec k}\,e^{ik\cdot x} + a^{\dagger}_{\vec k}\,e^{-ik\cdot x}\Big), \qquad \omega_k = \sqrt{\vec k^{\,2} + m^2}, \qquad H = \int\frac{d^3k}{(2\pi)^3}\;\omega_k\,a^{\dagger}_{\vec k}a_{\vec k} + \text{const}
```

### Particles
- id: qf.particles
- kind: consequence
- tag: ← Quanta + De Broglie relation
- graph label: Particles as quanta
- rests on: qf.free, ho.quanta, qd.broglie, ec.dof

a state of the field is a list of numbers: how many quanta each mode holds (← Quanta). The state a†_k|0⟩ has the momentum k and the energy √(k² + m²): it is one particle of mass m. The coefficient of the quadratic term of ℒ is the mass. The same holds for the electromagnetic field: its quanta are photons, massless and with two polarizations (← Two degrees of freedom of light).

### Identical particles
- id: qp.ident
- kind: consequence
- tag: ← Particles: the operators a† commute
- rests on: qf.particles, pl.many

all particles of one kind are exactly identical, because they are quanta of one field: a state says how many of them each mode holds, and not which is which. So the wave function of several of them does not change when two are swapped. Such particles are called bosons.

```math
a^{\dagger}_{\vec k}\,a^{\dagger}_{\vec k'}\,|0\rangle = a^{\dagger}_{\vec k'}\,a^{\dagger}_{\vec k}\,|0\rangle \quad\Longrightarrow\quad \psi(\dots, \vec k_i, \dots, \vec k_j, \dots) = \psi(\dots, \vec k_j, \dots, \vec k_i, \dots)
```

### Vacuum
- id: qf.vacuum
- kind: consequence
- tag: ← the ground state of every oscillator
- rests on: qf.free, ho.ground, qc.ent

the state without particles is not empty. Every mode has its zero-point motion, and the field values at neighbouring points are entangled. The constant in H, the sum of all ½ω_k, is infinite. Only differences of energy matter here, and it is dropped.

## Causality, antiparticles and spin

No signal is faster than light. For a quantum field this is a condition on its commutators, and it has consequences that no single particle shows: antiparticles, the tie between spin and statistics, and the CPT symmetry.

### Causality
- id: qf.causal
- kind: requirement
- tag: requirement; ← no signal is faster than light + compatible observables
- rests on: qf.free, sr.signal, qm.compat, qc.nosig

observables at spacelike separation must commute, so that a measurement at one event cannot change the statistics at the other. The free field satisfies this: its commutator vanishes outside the light cone.

```math
[\phi(x), \phi(y)] = 0 \quad \text{for } (x - y)^2 > 0
```

### Antiparticles
- id: qf.anti
- kind: consequence
- tag: ← causality for a complex field with a conserved charge
- rests on: qf.causal, cf.charge

the field must contain an operator that destroys a particle together with one that creates a particle of the opposite charge and exactly the same mass. Only then do the two contributions to the commutator cancel outside the light cone. Relativity and quantum mechanics together demand antimatter. A particle without charges, like the photon, can be its own antiparticle.

```math
\phi(x) = \int\frac{d^3k}{(2\pi)^3\sqrt{2\omega_k}}\,\Big(a_{\vec k}\,e^{ik\cdot x} + b^{\dagger}_{\vec k}\,e^{-ik\cdot x}\Big)
```

### Kinds of particles
- id: qf.kinds
- kind: consequence
- tag: ← symmetries and generators, for the symmetries of spacetime
- rests on: qf.particles, qd.sym, sr.poincare, pl.Lq, ec.dof

a one-particle state is labelled by what the Poincaré group provides: momentum, mass and spin. A massive particle of spin s has 2s + 1 spin states. A massless particle with spin has only two, with the spin along or against its motion: the two polarizations of light. The fields come accordingly: scalar (spin 0), spinor (spin ½), vector (spin 1), tensor (spin 2).

### Spin ½: the Dirac field
- id: qf.dirac
- kind: consequence
- tag: ← the demand for an equation of first order whose square is the Klein–Gordon equation
- rests on: qf.kinds, cf.scalar, sp.pauli, qf.anti

this needs four anticommuting matrices γ^μ, so ψ has four components: particle and antiparticle, each with two spin states.

```math
(i\gamma^\mu\partial_\mu - m)\,\psi = 0, \qquad \{\gamma^\mu, \gamma^\nu\} = -2\,\eta^{\mu\nu}, \qquad \mathcal{L} = \bar\psi\,(i\gamma^\mu\partial_\mu - m)\,\psi
```

### Chirality
- id: qf.chiral
- kind: consequence
- tag: ← the Dirac field
- rests on: qf.dirac

ψ splits into a left-handed part ψ_L and a right-handed part ψ_R, which transform separately under rotations and boosts. For a massless particle they are the states with the spin against and along the motion, and they are independent fields. Only the mass term connects them. So L and R may carry different charges.

```math
\bar\psi\,i\gamma^\mu\partial_\mu\psi = \bar\psi_L\,i\gamma^\mu\partial_\mu\psi_L + \bar\psi_R\,i\gamma^\mu\partial_\mu\psi_R, \qquad m\,\bar\psi\psi = m\,(\bar\psi_L\psi_R + \bar\psi_R\psi_L)
```

### Spin and statistics
- id: qf.stat
- kind: consequence
- tag: ← Causality + Stability
- rests on: qf.causal, qf.dirac, qp.ident, qd.stable

fields of integer spin must be quantized with commutators, and their quanta are bosons (← Identical particles). Fields of half-integer spin must be quantized with anticommutators. Their quanta are fermions: the wave function changes its sign when two of them are swapped.

```math
\{b_{\vec k}, b^{\dagger}_{\vec k'}\} = (2\pi)^3\,\delta^3(\vec k - \vec k'), \qquad \{b^{\dagger}_{\vec k}, b^{\dagger}_{\vec k'}\} = 0
```

### Pauli exclusion
- id: qc.pauli
- kind: consequence
- tag: ← Spin and statistics: the operators b† anticommute
- rests on: qf.stat

two fermions cannot be in the same state: a mode of a fermion field holds no quantum or one.

```math
\big(b^{\dagger}_{\vec k}\big)^2 = 0
```

### C, P, T
- id: in.cpt
- kind: consequence
- tag: ← Lorentz invariance + locality
- rests on: qf.anti, cf.lorentz, cf.local

the combined reflection of charge (C), space (P) and time (T) is a symmetry of every local Lorentz-invariant field theory. This is why a particle and its antiparticle have exactly equal masses and lifetimes. C, P and CP separately need not be symmetries.

## Interactions

Terms of ℒ beyond the quadratic ones make quanta scatter, appear and disappear. Their effects are computed as a sum over histories, organized by Feynman diagrams.

### Interaction terms
- id: in.terms
- kind: consequence
- tag: ← a field is a set of oscillators: the modes are independent only for a quadratic ℒ
- rests on: qf.free, cf.scalar

products of three or more fields couple the modes. Which terms can appear is restricted by the symmetries; their coefficients are the coupling constants. The simplest example:

```math
\mathcal{L} = -\tfrac12\,\partial_\mu\phi\,\partial^\mu\phi - \tfrac12\,m^2\phi^2 - \frac{\lambda}{4!}\,\phi^4
```

### Sum over field histories
- id: in.paths
- kind: consequence
- tag: ← Sum over paths, with the values φ(x) at all points in place of x(t)
- rests on: pl.paths, qf.field, pl.why

an amplitude is a sum over all histories of the fields, each with the phase e^(iS). The classical field equations are its stationary phase (← Why the action is stationary).

```math
\langle\text{out}|\text{in}\rangle = \int\mathcal{D}\phi\;e^{\,iS[\phi]}
```

### Feynman diagrams
- id: in.feynman
- kind: consequence
- tag: ← expanding e^(iS) in powers of the coupling
- rests on: in.paths, in.terms, qf.particles

every term of the expansion is a diagram. A line is the amplitude for a quantum to travel between two points (the propagator), a vertex is one interaction term, and energy and momentum are conserved at every vertex. The amplitude of a process is the sum of all diagrams with the given incoming and outgoing particles. The expansion is useful when the coupling is small.

```math
\text{line:}\quad \frac{-i}{p^2 + m^2 - i\epsilon}, \qquad\qquad \text{vertex:}\quad -i\lambda
```

### Virtual particles
- id: in.virtual
- kind: consequence
- tag: ← Feynman diagrams
- rests on: in.feynman, sr.p4

on an internal line p² ≠ −m². It is not a particle that could be detected, but a term in the expansion of the response of the field. The lines that leave a diagram are real particles, with p² = −m².

### What is measured
- id: in.measured
- kind: consequence
- tag: ← Born rule
- graph label: What is measured: cross sections and decays
- rests on: in.feynman, qp.born

the probabilities of transitions between states of free particles long before and long after a collision: cross sections and decay rates, proportional to |amplitude|². A particle decays whenever lighter particles with the same conserved charges exist. The stable particles are the lightest carriers of some conserved charge.

### Forces come from exchange
- id: in.exchange
- kind: consequence
- tag: ← the diagram with one quantum exchanged between two slow sources
- rests on: in.feynman, ec.coulomb

the potential is the Fourier transform of the propagator. A mediator of mass m gives a force of range 1/m, its Compton wavelength; a massless one gives 1/r, Coulomb's law. The exchange of spin 1 makes like charges repel; the exchange of spin 0 or 2 makes them attract.

```math
V(r) = -g^2\int\frac{d^3k}{(2\pi)^3}\,\frac{e^{i\vec k\cdot\vec r}}{\vec k^{\,2} + m^2} = -\frac{g^2}{4\pi}\,\frac{e^{-mr}}{r}
```

### Fine-structure constant
- id: ch.alpha
- kind: definition
- tag: definition
- rests on: in.exchange, ec.coulomb

the dimensionless strength of the electromagnetic interaction: two elementary charges at the distance r have the energy α/r (← Coulomb's law). In the units of this part charge is measured so that ε₀ = 1 as well, and α = e²/4π.

```math
\alpha = \frac{e^2}{4\pi\varepsilon_0\,\hbar c} \approx \frac{1}{137}
```

### Why atoms are stable
- id: ch.atom
- kind: consequence
- tag: ← Heisenberg uncertainty + the energy −α/r of an electron near a proton
- rests on: pl.heis, ch.alpha, pl.V

an electron confined within r of a proton has a momentum of order 1/r. Its kinetic energy grows faster than its Coulomb energy falls, so the total has a minimum: the electron cannot fall into the nucleus. The minimum gives the size and the binding energy of the hydrogen atom; m is the mass of the electron.

```math
E(r) \approx \frac{1}{2mr^2} - \frac{\alpha}{r} \quad\Longrightarrow\quad r = a_0 = \frac{1}{\alpha\,m} \approx 0.53\times10^{-10}\ \text{m}, \qquad E_1 = -\frac{\alpha^2 m}{2} \approx -13.6\ \text{eV}
```

The speed of the electron is of order α. Atoms are non-relativistic, and much larger than the Compton wavelength 1/m of the electron, because α is small.

## Renormalization and scale

Loops bring arbitrarily short distances into every process. What is unknown there changes only a few measured parameters, so a field theory is a description that holds up to some scale.

### Loops
- id: in.loops
- kind: consequence
- tag: ← diagrams with closed loops, where the momentum is not fixed and is integrated over
- rests on: in.feynman

the integrals get contributions from arbitrarily high momenta, that is, from arbitrarily short distances, and many of them diverge. There the theory is used beyond the scales at which it has been tested.

### Renormalization
- id: in.renorm
- kind: consequence
- tag: ← locality: physics at very short distances looks point-like from far away
- rests on: in.loops, cf.local

the effect of the unknown short-distance physics on long-distance processes is the same as a change of the few parameters already present in ℒ, the masses and couplings. These are taken from experiment. Expressed through measured parameters, the predictions are finite and do not depend on what happens at short distances.

### Running couplings
- id: in.running
- kind: consequence
- tag: ← renormalization
- rests on: in.renorm, ch.alpha, in.virtual

the measured value of a coupling depends on the energy μ of the process, because the vacuum responds to a charge like a polarizable medium. In electrodynamics virtual pairs screen the charge: α grows from 1/137 at low energy to 1/128 at 90 GeV.

```math
\mu\,\frac{dg}{d\mu} = \beta(g), \qquad \text{electrodynamics with one charged fermion:}\quad \mu\,\frac{d\alpha}{d\mu} = \frac{2\alpha^2}{3\pi}
```

### Effective field theory
- id: in.eft
- kind: consequence
- tag: ← renormalization + dimensional analysis
- rests on: in.renorm

with ħ = c = 1 the action is a pure number, so ℒ has dimension 4 in units of mass, a scalar or vector field has dimension 1 and a spinor 3/2. A term of dimension d has a coefficient of dimension 4 − d. If it comes from physics at a high scale Λ, its effect at the energy E is suppressed by (E/Λ)^(d−4). At E ≪ Λ only the few terms with d ≤ 4 matter; they are called renormalizable.

- Every field theory is an approximation valid up to some scale. It is simple because the scale of new physics is far away: atoms can be described without knowing about quarks.
- Terms with d > 4, when they are detected, are the first sign of the next layer and give its scale.

## Gauge theories

All the forces of particle physics follow from one requirement: symmetry under transformations of the fields that are chosen independently at every point of spacetime.

### A gauge transformation is a local change of phase
- id: ch.phase
- kind: consequence
- tag: ← Gauge symmetry + Sum over paths: every path has the phase of its action
- rests on: eg.gauge, pl.paths

a gauge transformation adds e[χ(end) − χ(start)] to the action of every path between two events (← Gauge symmetry). All paths get the same factor, so the amplitude is multiplied by a phase at each of its ends, and the wave function changes by a phase that depends on the point. |ψ|² does not change.

```math
A_\mu \to A_\mu + \partial_\mu\chi: \qquad \int\mathcal{D}x\;e^{\,iS} \;\to\; e^{\,ie\chi(\text{end})}\,\Big(\int\mathcal{D}x\;e^{\,iS}\Big)\,e^{-ie\chi(\text{start})}, \qquad \psi(x) \to e^{\,ie\chi(x)}\,\psi(x)
```

### Aharonov–Bohm effect
- id: ch.ab
- kind: consequence
- tag: ← Sum over paths: the action contains e∫A·dx
- rests on: pl.paths, ch.phase, eg.F

each path gets the phase e∫A·dx from the potential. Two paths that pass on opposite sides of a region with the magnetic flux Φ differ in phase by eΦ, even when B = 0 everywhere on the paths. The interference pattern shifts, and this is observed. So the gauge-invariant content of the potential is more than the local field: it includes the phases around closed loops.

```math
\Delta\theta = e\oint\vec A\cdot d\vec x = e\,\Phi
```

### Global symmetry
- id: gt.global
- kind: consequence
- tag: ← Internal symmetry and charge
- graph label: Global phase symmetry
- rests on: qf.dirac, cf.charge

the Dirac Lagrangian does not change under ψ → e^(iqα)ψ with a constant α. The conserved current is J^μ = q ψ̄γ^μψ; its charge counts particles minus antiparticles, times q.

### Local symmetry requires a gauge field
- id: gt.local
- kind: requirement
- tag: requirement: the gauge principle
- rests on: gt.global, ch.phase

in electromagnetism a change of the phase that depends on the point goes together with a change of the potential (← A gauge transformation is a local change of phase). Read this backwards, as a requirement: the phase of ψ may be chosen independently at every point. When α depends on x, the derivative ∂_μψ picks up the term ∂_μα. A field A_μ that transforms by a gradient compensates it. The derivative is replaced by the covariant derivative D_μ, and this fixes how A_μ acts on matter: it couples to the conserved current.

```math
\psi \to e^{iq\alpha(x)}\,\psi, \qquad A_\mu \to A_\mu + \partial_\mu\alpha, \qquad D_\mu = \partial_\mu - iqA_\mu: \qquad D_\mu\psi \to e^{iq\alpha(x)}\,D_\mu\psi
```

### Quantum electrodynamics
- id: gt.qed
- kind: consequence
- tag: ← the above + Action of the field
- rests on: gt.local, eg.action, in.feynman, ch.alpha

electrons, positrons and photons. The only interaction is e ψ̄γ^μψ A_μ: an electron emits or absorbs a photon, with the strength α = e²/4π ≈ 1/137. A mass term for the photon is forbidden by the symmetry. The theory contains all of atomic physics, chemistry and optics. Its prediction for the magnetic moment of the electron agrees with experiment to about one part in a trillion.

```math
\mathcal{L} = -\tfrac14\,F_{\mu\nu}F^{\mu\nu} + \bar\psi\,(i\gamma^\mu D_\mu - m)\,\psi
```

### Non-abelian gauge symmetry
- id: gt.ym
- kind: requirement
- tag: ← the same requirement for a symmetry that mixes several fields
- rests on: gt.local, sp.algebra

ψ has N components, rotated into each other by matrices U(x) = exp(iα^a(x)T^a) of the group SU(N). There is one gauge field for each of the N² − 1 generators T^a. Because the generators do not commute, the field strength contains a term quadratic in A: the gauge fields carry the charge themselves and interact with each other, unlike photons.

```math
[T^a, T^b] = i f^{abc}\,T^c, \qquad D_\mu = \partial_\mu - ig\,A^a_\mu T^a, \qquad F^a_{\mu\nu} = \partial_\mu A^a_\nu - \partial_\nu A^a_\mu + g\,f^{abc}A^b_\mu A^c_\nu, \qquad \mathcal{L} = -\tfrac14\,F^a_{\mu\nu}F^{a\,\mu\nu}
```

### Quantum chromodynamics
- id: gt.qcd
- kind: consequence
- tag: ← non-abelian gauge theory with the group SU(3)
- rests on: gt.ym, in.running

quarks carry one of three charges called colours, and eight gluons carry the strong force. The number b₀ = 11 − (2/3) n_f is positive for the n_f = 6 kinds of quarks: the self-interaction of the gluons outweighs the screening, and the coupling decreases with energy (asymptotic freedom).

```math
\mu\,\frac{d\alpha_s}{d\mu} = -\frac{b_0}{2\pi}\,\alpha_s^2, \qquad \alpha_s(\mu) = \frac{2\pi}{b_0\,\ln(\mu/\Lambda_{\text{QCD}})}, \qquad \alpha_s(91\ \text{GeV}) \approx 0.118
```

- At high energy, that is, at short distance, quarks and gluons are nearly free, and diagrams work.
- At low energy the coupling becomes strong, near Λ_QCD ≈ 0.2–0.3 GeV, a distance of about 10⁻¹⁵ m. Quarks and gluons are confined: only colour-neutral combinations exist as particles, baryons (three quarks: the proton, the neutron) and mesons (a quark and an antiquark). The force between two quarks does not fall with distance.
- The mass of the proton, 0.938 GeV, is mostly the energy of the gluon field and of the motion of the quarks; the masses of its quarks add about 1%. Most of the mass of ordinary matter has this origin.
- The force between protons and neutrons in a nucleus is what remains of the colour force between colour-neutral objects.

### The Higgs mechanism
- id: gt.higgs
- kind: consequence
- tag: ← the gauge principle + Spontaneous symmetry breaking
- rests on: gt.local, cf.ssb, in.exchange, ec.dof

a gauge field cannot have a mass term, yet the weak force has a short range. Couple a charged scalar with a symmetry-breaking potential to the gauge field, ℒ = −|D_μφ|² − V(|φ|), and let it settle at |φ| = v/√2. Then:

```math
-\,|D_\mu\phi|^2 \;\ni\; -\tfrac12\,q^2v^2\,A_\mu A^\mu \quad\Longrightarrow\quad m_A = q\,v
```

- The gauge field becomes massive, and its force gets the range 1/m_A.
- The Goldstone mode disappears: a gauge transformation removes the phase of φ. Its degree of freedom reappears as the third polarization that a massive vector field must have: 2 + 1 = 3.
- The radial mode remains as a massive particle of spin 0, the Higgs boson.
- The symmetry is hidden, not destroyed: the equations stay gauge invariant, and this keeps the theory consistent at high energies. The same happens to the photon inside a superconductor.

## The Standard Model

The Standard Model is the gauge theory with the group SU(3) × SU(2) × U(1), three generations of spin-½ matter and one scalar doublet. Extended by neutrino masses, it accounts for every laboratory experiment so far; gravity is left out.

### Gauge group
- id: sm.group
- kind: postulate
- tag: postulate
- graph label: Gauge group of the Standard Model
- rests on: gt.ym, gt.qcd, gt.qed

three independent gauge symmetries with the couplings g_s, g and g′: colour SU(3) with 8 gluons, weak isospin SU(2) with the fields W¹, W², W³, and hypercharge U(1) with the field B.

### Matter
- id: sm.matter
- kind: postulate
- tag: postulate, found by experiment
- graph label: Matter fields
- rests on: sm.group, qf.chiral

fields of spin ½. Their left-handed and right-handed parts carry different charges (← Chirality): only the left-handed ones feel SU(2). One generation:

| Field | Content | SU(3) | SU(2) | Hypercharge Y |
| --- | --- | --- | --- | --- |
| Q_L | u_L, d_L | triplet | doublet | 1/6 |
| u_R | u_R | triplet | singlet | 2/3 |
| d_R | d_R | triplet | singlet | −1/3 |
| L_L | ν_L, e_L | singlet | doublet | −1/2 |
| e_R | e_R | singlet | singlet | −1 |

There are three generations with identical charges and increasing masses: (u, d, e, ν_e), (c, s, μ, ν_μ), (t, b, τ, ν_τ). Ordinary matter is made of the first.

### What chirality implies
- id: sm.chiral
- kind: consequence
- tag: ← the table
- rests on: sm.matter

the laws distinguish left from right, so parity is violated. And a mass term, which joins ψ_L to ψ_R, is forbidden for every fermion, because the two parts have different charges. All masses have to come from symmetry breaking.

### Higgs field
- id: sm.higgs
- kind: postulate
- tag: postulate
- rests on: sm.group, gt.higgs

a complex scalar doublet H with hypercharge ½ and the potential V = λ(H†H − v²/2)². It settles at a value that breaks SU(2) × U(1) and leaves one combination unbroken: electromagnetism, with the electric charge Q = T₃ + Y, where T₃ = ±½ for the upper and lower member of a doublet.

### Electroweak symmetry breaking
- id: sm.ewsb
- kind: consequence
- tag: ← The Higgs mechanism
- rests on: sm.higgs

three of the four gauge fields become massive: W⁺, W⁻ and Z. The fourth, the photon, stays massless. The photon and the Z are mixtures of W³ and B with the angle θ_W, where tan θ_W = g′/g and sin²θ_W ≈ 0.23.

```math
m_W = \tfrac12\,g\,v, \qquad m_Z = \frac{m_W}{\cos\theta_W}, \qquad e = g\,\sin\theta_W, \qquad A_\mu = \sin\theta_W\,W^3_\mu + \cos\theta_W\,B_\mu
```

Measured values: v ≈ 246 GeV, m_W ≈ 80.4 GeV, m_Z ≈ 91.2 GeV. The Higgs boson, found in 2012, has the mass m_h = √(2λ) v ≈ 125 GeV.

### Why the weak force is weak
- id: sm.weak
- kind: consequence
- tag: ← Forces come from exchange; Effective field theory
- rests on: sm.ewsb, in.exchange, in.eft

at energies E ≪ m_W the exchange of a W looks like a contact interaction of four fermions with the strength G_F, a term of dimension 6. Its effects are suppressed by (E/m_W)², and its range is 1/m_W ≈ 2.5 × 10⁻¹⁸ m. Above m_W the weak and the electromagnetic forces have similar strength.

```math
\frac{G_F}{\sqrt2} = \frac{g^2}{8\,m_W^2} = \frac{1}{2v^2}, \qquad G_F \approx 1.17\times10^{-5}\ \text{GeV}^{-2}
```

### Fermion masses
- id: sm.masses
- kind: consequence
- tag: ← Higgs field; the gauge-invariant terms that join ψ_L, H and ψ_R
- rests on: sm.higgs, sm.chiral

once H has its value, each such term becomes a mass term. A mass is the strength of the coupling to the Higgs field. The couplings y range from about 1 for the top quark to 3 × 10⁻⁶ for the electron, and the theory does not explain them.

```math
\mathcal{L} \ni -\,y\,\bar\psi_L H\,\psi_R + \text{h.c.} \quad\Longrightarrow\quad m = \frac{y\,v}{\sqrt2}
```

### Mixing
- id: sm.mixing
- kind: consequence
- tag: ← three generations
- graph label: Quark mixing and CP violation
- rests on: sm.masses, in.cpt

the mass terms and the interaction with the W cannot be made diagonal in the same basis. So the W turns an up-type quark into a mixture of the three down-type quarks, given by a unitary 3 × 3 matrix. One phase in it cannot be removed, and it violates CP: matter and antimatter behave slightly differently. The Z, the photon and the gluons never change the kind of quark.

### Neutrino masses
- id: sm.nu
- kind: experiment
- tag: experiment
- rests on: sm.masses, in.eft

neutrinos change their kind in flight, which requires them to have different masses, all below about 1 eV. The model as defined above gives them none. The simplest addition is a term of dimension 5 (← Effective field theory), which points to new physics at a very high scale.

### Conservation laws that are not imposed
- id: sm.accidental
- kind: consequence
- tag: ← the most general ℒ with d ≤ 4 for these fields and symmetries
- rests on: sm.matter, in.eft, in.measured

baryon number and lepton number are conserved automatically. This is why the proton is stable: its measured lifetime exceeds 10³⁴ years. Terms with d > 4 need not respect these laws.

### Consistency fixes the charges
- id: sm.anomaly
- kind: consequence
- tag: ← gauge symmetry in the quantum theory
- rests on: sm.matter, in.loops

a symmetry of ℒ can fail in loops (an anomaly), and for a gauge symmetry this would be fatal. With the charges of the table the dangerous terms cancel, but only between quarks and leptons together. The same conditions tie the charges of quarks to those of leptons, so the charges of the proton and the electron are exactly opposite.

### The four forces
- id: sm.forces
- kind: summary
- rests on: sm.ewsb, gt.qcd, gt.qed, qf.kinds

| Force | Gauge group | Carrier | Mass of the carrier | Range |
| --- | --- | --- | --- | --- |
| Strong | SU(3) | 8 gluons | 0 | 10⁻¹⁵ m (confinement) |
| Electromagnetic | U(1) | photon | 0 | infinite |
| Weak | SU(2) × U(1), broken | W⁺, W⁻, Z | 80.4 and 91.2 GeV | 10⁻¹⁸ m |
| Gravity (not in the model) | none | graviton, spin 2 | 0 | infinite |

### What the model leaves open
- id: sm.open
- kind: hypothesis
- rests on: sm.mixing, sm.nu, sm.forces, in.eft

- It has 19 parameters that are measured, not explained: 3 gauge couplings, 2 of the Higgs potential, 9 fermion masses, 4 mixing parameters and one angle of the strong interaction. Why there are three generations is unknown.
- Gravity is not included.
- It has no particle that could be the dark matter, and its CP violation is too weak to explain why the universe contains matter and almost no antimatter.
- The mass of a scalar is sensitive to physics at high scales. Why the Higgs mass is 10¹⁷ times below the Planck mass is unexplained (the hierarchy problem).
- The strong interaction could violate CP and does not, to within 10⁻¹⁰.
- Extrapolated to high energies, the three gauge couplings come close to each other near 10¹⁵–10¹⁶ GeV, which suggests a single larger gauge group.
