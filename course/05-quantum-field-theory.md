# Part V. Quantum field theory

Relativity, stability and causality turn quantum mechanics into a theory of local fields. Units are ħ = c = 1 unless displayed.

## Relativistic quantum principles

### Poincaré symmetry of states
- id: qd.broglie
- kind: consequence
- rests on: qd.sym, qd.corr, qd.sol, sr.poincare

Unitary operators represent the Poincaré group on the Hilbert space, up to a sign. Four-momentum generates the translations, so a state of definite four-momentum changes under them only by a phase.

```math
U(a)\vert p\rangle=e^{-ip_\mu a^\mu/\hbar}\vert p\rangle,\qquad U(\Lambda)^{-1}P^\mu U(\Lambda)=\Lambda^\mu{}_\nu P^\nu
```

### Positive energy
- id: qf.spectrum
- kind: consequence
- rests on: qd.broglie, qd.stable

Stability in every inertial frame confines the spectrum of the four-momentum to the closed future light cone.

```math
P^0\ge\vert\mathbf P\vert
```

### Vacuum
- id: qf.vacuum
- kind: postulate
- rests on: qf.spectrum

A unique state, the vacuum, is invariant under all Poincaré transformations. It has the lowest energy.

```math
U(\Lambda,a)\vert0\rangle=\vert0\rangle
```

### One-particle representations
- id: qf.kinds
- kind: consequence
- rests on: qf.spectrum, pl.Lq

The states of an elementary particle form an irreducible representation of the Poincaré group with positive energy. Mass and spin classify the massive particles, helicity the massless particles of finite helicity.

```math
P_\mu P^\mu=-m^2,\qquad \mathbf J^2\big\vert_{\mathbf P=0}=s(s+1),\qquad h=\frac{\mathbf J\cdot\mathbf P}{\vert\mathbf P\vert}\quad(m=0)
```

### Compton scale
- id: qf.why
- kind: consequence
- rests on: sr.p4, pl.heis

Confining a particle within its reduced Compton wavelength takes an energy at which further particles can be created. A relativistic quantum theory therefore has no fixed number of particles.

```math
\bar\lambda_C=\frac{\hbar}{mc}
```

### Microcausality
- id: qf.causal
- kind: consequence
- rests on: sr.signal, qc.nosig

No operation in one region changes the statistics of observations at spacelike separation from it. Observables of spacelike separated regions therefore commute.

```math
[A(x),B(y)]=0\quad\text{for }(x-y)^2>0
```

### Quantum fields
- id: qf.local
- kind: postulate
- rests on: cf.field, qd.broglie, qf.causal, qf.why

Operator-valued distributions on spacetime, the quantum fields, generate all local observables. Each transforms under a finite-dimensional representation S of the Lorentz group.

```math
U(\Lambda,a)\,\phi(x)\,U(\Lambda,a)^{-1}=S(\Lambda)^{-1}\phi(\Lambda x+a)
```

## Quantized fields

### Canonical field algebra
- id: qf.field
- kind: consequence
- rests on: qf.local, cf.symp, pl.xp!

A field has a canonical pair at every point of space, quantized like any other. The symplectic form fixes the equal-time commutators.

```math
[\phi(\mathbf x),\pi(\mathbf y)]=i\delta^3(\mathbf x-\mathbf y)I,\qquad [\phi(\mathbf x),\phi(\mathbf y)]=[\pi(\mathbf x),\pi(\mathbf y)]=0
```

### Weyl relations for fields
- id: qf.weyl
- kind: consequence
- rests on: qf.field, pl.loop!

Exchanging two field displacements changes their product by a phase fixed by their classical symplectic pairing.

```math
W(u)W(v)=e^{-i\Omega(u,v)}W(v)W(u)
```

### Inequivalent representations
- id: qf.reps
- kind: consequence
- rests on: qf.weyl, pl.wave, qf.vacuum, cf.ssb

For infinitely many canonical pairs the Weyl relations have inequivalent irreducible representations. A vacuum selects one of them. Vacua related by a spontaneously broken symmetry belong to different ones.

### Free scalar field
- id: qf.free
- kind: consequence
- rests on: qf.field, qf.vacuum, cf.osc, ho.ladder, sr.p4

The free real scalar field decomposes into independent quantum oscillators with frequencies fixed by the relativistic mass shell. Its positive-frequency part annihilates the vacuum.

```math
\phi(x)=\int\frac{d^3k}{(2\pi)^3\sqrt{2\omega_{\mathbf k}}}\left(a_{\mathbf k}e^{ik_\mu x^\mu}+a^\dagger_{\mathbf k}e^{-ik_\mu x^\mu}\right),\qquad \omega_{\mathbf k}=\sqrt{\mathbf k^2+m^2},\qquad [a_{\mathbf k},a^\dagger_{\mathbf q}]=(2\pi)^3\delta^3(\mathbf k-\mathbf q)
```

### Particle content of a field
- id: qf.particles
- kind: consequence
- rests on: qf.free, ho.levels, qd.broglie, qf.kinds

Creation operators add indistinguishable field quanta with definite four-momentum. Occupation numbers label a basis of Fock space.

## Vacuum correlations and causality

### Vacuum correlations
- id: qf.two
- kind: consequence
- rests on: qf.free, ho.ground, qc.corr

The vacuum two-point function is Lorentz invariant. It encodes field fluctuations and correlations, including correlations at spacelike separation.

```math
W(x,y)=\langle 0\vert\phi(x)\phi(y)\vert0\rangle=\int\frac{d^3k}{(2\pi)^32\omega_{\mathbf k}}\,e^{ik_\mu(x-y)^\mu}
```

### Vacuum entanglement
- id: qf.ent
- sources: [Entropy and area](https://arxiv.org/abs/hep-th/9303048) · [Entanglement in quantum field theory](https://arxiv.org/abs/1803.04993)
- kind: consequence
- rests on: qf.two, qc.S

The vacuum entangles the field inside a region with the field outside. Correlations across the boundary down to the shortest distance ε dominate the entropy of the region, which grows with the area of the boundary.

```math
S(A)\simeq c\,\frac{\mathrm{Area}(\partial A)}{\varepsilon^2}
```

### Causal response
- id: qf.check
- kind: consequence
- rests on: qf.two, cf.cauchy

The commutator of the free field is a number, the antisymmetric part of its two-point function. Lorentz invariance makes it vanish at spacelike separation.

```math
[\phi(x),\phi(y)]=\big(W(x,y)-W(y,x)\big)I=0\quad\text{for }(x-y)^2>0
```

### Antiparticles
- id: qf.anti
- kind: consequence
- rests on: qf.check, qf.causal!, cf.charge

Microcausality requires both frequency parts of a free charged scalar field, with equal masses. The field annihilates particles and creates antiparticles of opposite charge.

```math
\phi(x)=\int\frac{d^3k}{(2\pi)^3\sqrt{2\omega_{\mathbf k}}}\left(a_{\mathbf k}e^{ik_\mu x^\mu}+b^\dagger_{\mathbf k}e^{-ik_\mu x^\mu}\right)
```

## Spin, chirality and statistics

### Chirality
- id: qf.chiral
- kind: consequence
- rests on: qf.local, sr.poincare, sp.algebra

The Lorentz algebra splits into two commuting spin algebras. A left-handed spinor carries spin ½ of one, a right-handed spinor spin ½ of the other. Proper orthochronous Lorentz transformations never mix them.

```math
\mathbf J_\pm=\tfrac12(\mathbf J\pm i\mathbf K),\qquad [J_+^i,J_-^j]=0
```

### Dirac field
- id: qf.dirac
- kind: consequence
- rests on: qf.chiral, qf.kinds, qf.anti, cf.scalar

A mass couples a left-handed spinor to a right-handed one. Together they form the Dirac field of spin-½ particles and antiparticles, whose equation factors the wave operator through the Clifford algebra.

```math
(i\gamma^\mu\partial_\mu-m)\psi=0,\qquad \{\gamma^\mu,\gamma^\nu\}=-2\eta^{\mu\nu}I,\qquad \bar\psi\psi=\bar\psi_L\psi_R+\bar\psi_R\psi_L
```

### Spin–statistics theorem
- id: qf.stat
- kind: consequence
- rests on: qf.causal!, qf.dirac, qf.particles

Microcausality and positive energy require fields of integer spin to commute and fields of half-integer spin to anticommute at spacelike separation. Their quanta are bosons and fermions, respectively.

```math
[\phi(x),\phi(y)]=0,\qquad \{\psi(x),\psi(y)\}=0\quad\text{for }(x-y)^2>0
```

### Pauli exclusion
- id: qc.pauli
- kind: consequence
- rests on: qf.stat

Anticommuting creation operators restrict the occupation of each fermionic mode to zero or one.

```math
(b^\dagger_i)^2=0
```

### CPT symmetry
- id: in.cpt
- kind: consequence
- rests on: qf.stat, qf.anti, qd.wigner

The antiunitary product of charge conjugation C, parity P and time reversal T is a symmetry of every local relativistic quantum field theory. Particles and antiparticles have equal masses and total decay widths.

## Interactions and scattering

### Interaction terms
- id: in.terms
- kind: consequence
- rests on: qf.causal, qf.free, cf.local, cf.charge

Fields interact at a common event. The interaction density is a product of fields that is invariant under Lorentz and internal symmetries, and microcausality makes its time ordering the same in every frame.

```math
\mathcal L=\mathcal L_{\rm free}+\mathcal L_{\rm int},\qquad [\mathcal L_{\rm int}(x),\mathcal L_{\rm int}(y)]=0\quad\text{for }(x-y)^2>0
```

### Field path integral
- id: in.paths
- kind: consequence
- rests on: pl.paths, qf.field, qf.stat, pl.why

The field path integral weights histories by the phase of the action, with anticommuting variables for fermions and with gauge-equivalent histories counted once. Its stationary configurations satisfy the classical field equations.

```math
\mathcal A[\phi_f,\phi_i]=\int_{\phi_i}^{\phi_f}\mathcal D\phi\,e^{iS[\phi]}
```

### Euclidean continuation
- id: in.euclid
- kind: consequence
- rests on: in.paths, qf.spectrum

Positive energy allows vacuum correlations to be continued to imaginary time. There the metric is Euclidean and each history carries the weight e^(−S_E).

```math
t=-i\tau,\qquad -dt^2+d\mathbf x^2=d\tau^2+d\mathbf x^2,\qquad e^{iS}=e^{-S_E}
```

### Scattering matrix
- id: in.smatrix
- kind: consequence
- rests on: qf.particles, qf.causal, qd.unitary

If the mass shell of each particle is isolated, the states long before and long after a collision are those of free particles. The S matrix connects the two descriptions. It commutes with the Poincaré group and is unitary when both are complete.

```math
S_{fi}=\delta_{fi}+i(2\pi)^4\delta^4(p_f-p_i)\mathcal M_{fi},\qquad S^\dagger S=I
```

### Perturbative amplitudes
- id: in.feynman
- kind: consequence
- rests on: in.paths, in.terms, in.smatrix, qf.two

Perturbation theory combines interaction vertices with time-ordered propagators. Translation invariance conserves four-momentum at each vertex while internal momenta may lie off shell.

```math
\langle0\vert T\phi(x)\phi(y)\vert0\rangle=\int\frac{d^4k}{(2\pi)^4}\,\frac{-i\,e^{ik_\mu(x-y)^\mu}}{k_\mu k^\mu+m^2-i\epsilon}
```

### Cross sections and decay rates
- id: in.measured
- kind: consequence
- rests on: in.feynman, qp.born

Squared transition amplitudes, integrated over final-state phase space with the initial flux or state normalization, determine cross sections and decay rates.

## Scale dependence and renormalization

### Effective field theory
- id: in.eft
- kind: consequence
- rests on: in.euclid, in.terms, qf.why

Modes above a scale Λ propagate only over distances of order 1/Λ. Integrating them out leaves a local action for the remaining modes, with every operator that the symmetries allow. An operator of mass dimension d enters with the power 4 − d of Λ, so at low energy the terms of lowest order in derivatives dominate.

```math
e^{-S_\Lambda[\phi]}=\int\mathcal D\chi\,e^{-S_E[\phi,\chi]},\qquad \mathcal L_\Lambda=\sum_{d,i}c_{di}\,\Lambda^{4-d}\,\mathcal O_{di}
```

### Renormalization group
- id: in.running
- kind: consequence
- rests on: in.eft

Lowering the scale integrates out further modes. Physical predictions stay the same because the couplings change with the scale.

```math
\mu\frac{dg_i}{d\mu}=\beta_i(\{g_j\})
```

### Fixed points
- id: in.fixed
- sources: [Scale and conformal invariance](https://arxiv.org/abs/1302.0884)
- kind: consequence
- rests on: in.running

Where every β function vanishes the theory is scale invariant and, under broad conditions, conformally invariant. Near such a fixed point a coupling is relevant, marginal or irrelevant when the scaling dimension Δ of its operator is below, equal to or above four.

```math
\beta_i(g^*)=0,\qquad \mu\frac{d\,\delta g_i}{d\mu}=(\Delta_i-4)\,\delta g_i
```

### Renormalization
- id: in.renorm
- kind: consequence
- rests on: in.fixed, in.feynman

Toward low energies irrelevant couplings die out as powers of E/Λ. Loop integrals over arbitrarily short distances then affect predictions only through the finitely many relevant and marginal couplings, which measurement fixes.

### Sensitivity to heavy scales
- id: in.tune
- kind: consequence
- rests on: in.renorm

Every heavier scale shifts the relevant couplings by its own size unless a symmetry forbids it. Scalar masses and the vacuum energy are of this kind.

```math
\delta m^2\sim\frac{g^2}{16\pi^2}\Lambda^2,\qquad \delta\rho_{\rm vac}\sim\frac{\Lambda^4}{16\pi^2}
```

### Unitarity bound
- id: in.unit
- kind: consequence
- rests on: in.eft, in.smatrix

Unitarity bounds the amplitude of every partial wave. An operator of dimension d above four gives amplitudes that grow with energy, so its effective theory must be completed before they reach the bound.

```math
a_\ell\sim\left(\frac E\Lambda\right)^{d-4},\qquad \vert a_\ell\vert\le1
```

## Gauge fields

### Quanta of gauge fields
- id: gt.quanta
- kind: consequence
- rests on: ec.dof, qf.particles

Each free gauge field is quantized as the oscillators of its two transverse polarizations. Its quanta are massless and have helicity ±1.

### Gauge symmetry from massless vectors
- id: gt.vector
- sources: [Photons and gravitons](https://doi.org/10.1103/PhysRev.135.B1049) · [Interacting massless particles](https://arxiv.org/abs/0705.4305)
- kind: consequence
- rests on: gt.quanta, qf.kinds, qf.local, in.smatrix, gt.ym

Conversely, massless quanta of helicity ±1 admit no covariant vector field: a Lorentz transformation also shifts their potential by a gradient. Their interactions are Lorentz invariant only if they are gauge invariant, and several that interact with one another form the connection of a compact Lie group.

```math
U(\Lambda)A_\mu(x)U(\Lambda)^{-1}=\Lambda^\nu{}_\mu A_\nu(\Lambda x)+\partial_\mu\chi_\Lambda(x)
```

### Local phase freedom
- id: ch.phase
- kind: consequence
- rests on: eg.gauge, pl.paths

A gauge transformation shifts the action of a charged particle by an endpoint term and rotates the local phase of its state.

```math
A_\mu\mapsto A_\mu+\partial_\mu\chi,\qquad \psi\mapsto e^{iq\chi}\psi
```

### Gauge holonomy
- id: ch.ab
- kind: consequence
- rests on: ch.phase, eg.F

Transport around a closed path multiplies a charged state by the ordered exponential of the connection. Its trace is gauge invariant and can be nontrivial where the field strength vanishes along the path.

```math
W(C)=\operatorname{Tr}\,\mathcal P\exp\!\left(ig\oint_C A_\mu\,dx^\mu\right)
```

### Gauss’s law and subsystems
- id: gt.flux
- kind: consequence
- rests on: gt.gauss, qd.phys, qf.field, qp.comp

Physical states obey Gauss’s law, which ties the charge of a region to the flux through its boundary. Flux matching across a shared boundary obstructs spatial tensor factorization of the physical Hilbert space.

```math
\left(D_iF^{a\,0i}-J^{a\,0}\right)\vert{\rm phys}\rangle=0
```

### Higgs mechanism
- id: gt.higgs
- kind: consequence
- rests on: gt.ym, cf.ssb, ec.dof

A scalar condensate gives masses to gauge bosons along broken directions. Scalar degrees of freedom supply the longitudinal polarizations while gauge redundancy persists.

```math
(m^2)_{ab}=g^2\langle\phi\rangle^\dagger\{T_a,T_b\}\langle\phi\rangle
```

### Chiral anomaly
- id: gt.anomaly
- sources: [Derivation](https://arxiv.org/abs/0802.0634)
- kind: consequence
- rests on: qf.chiral!, in.paths, gt.local

The path-integral measure of massless fermions cannot be invariant under independent phase rotations of both chiralities. A current that the classical action conserves then acquires a divergence in a gauge field.

```math
\partial_\mu(\bar\psi_R\gamma^\mu\psi_R-\bar\psi_L\gamma^\mu\psi_L)=\frac{q^2}{2\pi^2}\,\mathbf E\cdot\mathbf B
```

## Standard Model fields and Lagrangian

### Standard Model gauge group
- id: sm.group
- kind: postulate
- rests on: gt.vector

The Standard Model assigns independent couplings g_s, g and g′ to the colour, weak isospin and hypercharge factors of its local gauge group.

```math
G_{\rm local}\simeq SU(3)_c\times SU(2)_L\times U(1)_Y
```

### Fermion representations
- id: sm.matter
- kind: postulate
- rests on: sm.group, qf.chiral

Three generations share the same chiral representations, specified by colour, weak isospin and hypercharge.

```math
Q_L:(3,2)_{1/6},\quad u_R:(3,1)_{2/3},\quad d_R:(3,1)_{-1/3},\quad L_L:(1,2)_{-1/2},\quad e_R:(1,1)_{-1}
```

### Chiral weak interactions
- id: sm.chiral
- kind: consequence
- rests on: sm.matter

Left- and right-handed fermions belong to different representations. Gauge invariance therefore forbids every fermion mass term.

### Higgs field
- id: sm.higgs
- kind: postulate
- rests on: sm.group, gt.higgs

The Higgs field is a colour-singlet complex weak doublet of hypercharge ½ with a symmetry-breaking potential.

```math
V(H)=\lambda(H^\dagger H-v^2/2)^2,\qquad \lambda>0
```

### Standard Model Lagrangian
- id: sm.lagrangian
- kind: consequence
- rests on: sm.chiral, sm.higgs, in.renorm

Far below any heavier scale only gauge-invariant operators of dimension four or less remain. For these fields they are the kinetic terms, the Higgs potential, the Yukawa couplings and the angle θ of the strong interaction.

```math
\mathcal L_{\rm Yukawa}=-\bar Q_LY_d\,d_RH-\bar Q_LY_u\,u_R\widetilde H-\bar L_LY_e\,e_RH+\text{h.c.},\qquad \widetilde H=i\sigma_2H^*
```

### Gauge anomaly cancellation
- id: sm.anomaly
- sources: [Derivation](https://arxiv.org/abs/0802.0634)
- kind: consequence
- rests on: gt.anomaly, gt.vector, sm.lagrangian

An anomaly of a gauge current would destroy the gauge invariance that massless vectors require. Its absence, together with the Yukawa couplings, fixes all hypercharges of a generation up to a common factor.

```math
3Y_Q+Y_L=0,\qquad Y_H=3Y_Q,\qquad (Y_u,Y_d,Y_e)=(4,-2,-6)\,Y_Q
```

## Symmetry breaking, masses and mixing

### Electroweak symmetry breaking
- id: sm.ewsb
- kind: consequence
- rests on: sm.higgs

The Higgs vacuum preserves the electromagnetic generator Q and a massless photon. The weak vector bosons acquire tree-level masses.

```math
Q=T_3+Y,\qquad e=\frac{gg'}{\sqrt{g^2+g'^2}},\qquad m_W=\tfrac12gv,\qquad m_Z=\tfrac12v\sqrt{g^2+g'^2}
```

### Fermion masses
- id: sm.masses
- kind: consequence
- rests on: sm.lagrangian, sm.ewsb

The Yukawa couplings to the Higgs vacuum give masses to quarks and charged leptons. Each mass is proportional to a singular value of the corresponding Yukawa matrix.

```math
m_f=\frac{y_fv}{\sqrt2}
```

### Quark mixing and CP violation
- id: sm.mixing
- kind: consequence
- rests on: sm.masses, in.cpt

The mismatch of left-handed quark mass bases determines charged-current mixing. Three generations admit a physical CP-violating phase.

```math
V_{\mathrm{CKM}}=U_{uL}^\dagger U_{dL}
```

## Forces at low energies

### Low-energy weak interactions
- id: sm.weak
- kind: consequence
- rests on: sm.ewsb, sm.chiral, in.feynman, in.eft

At energies far below the W mass, charged-current exchange reduces to a local interaction of four left-handed fermions with tree-level coupling fixed by the Higgs scale.

```math
\frac{G_F}{\sqrt2}=\frac{g^2}{8m_W^2}=\frac{1}{2v^2}
```

### Quantum electrodynamics
- id: gt.qed
- kind: consequence
- rests on: eg.src, eg.cons, sm.masses

The unbroken electromagnetic symmetry couples the photon to the conserved electric current with equal charges for both chiralities of each massive fermion.

```math
\mathcal L_{\rm QED}=-\tfrac14 F_{\mu\nu}F^{\mu\nu}+\sum_f\bar\psi_f(i\gamma^\mu D_\mu-m_f)\psi_f,\qquad \alpha=\frac{e^2}{4\pi}
```

### Quantum chromodynamics
- id: gt.qcd
- kind: consequence
- rests on: gt.ym!, in.fixed, sm.matter

Gluon self-interaction makes the strong coupling weak at short distances. With n_f active quark flavours the coupling grows toward low energies and defines the scale at which it becomes strong.

```math
\mu\frac{d\alpha_s}{d\mu}=-\frac{11-2n_f/3}{2\pi}\alpha_s^2+O(\alpha_s^3),\qquad \Lambda_{\rm QCD}\simeq\mu\,\exp\!\left[-\frac{2\pi}{(11-2n_f/3)\,\alpha_s(\mu)}\right]
```

### Confinement
- id: gt.confine
- sources: [Lattice calculation of hadron masses](https://arxiv.org/abs/0906.3599)
- kind: experiment
- rests on: gt.qcd

Quarks and gluons appear only in colour-neutral hadrons. The energy of the confined fields gives nucleons most of their mass.

### Charge neutrality and atomic binding
- id: ch.atom
- kind: consequence
- rests on: pl.heis, tv.H, ec.coulomb, gt.qed, gt.confine, sm.anomaly

Proton and electron charges are opposite because the hypercharges of a generation are fixed relative to one another. Electromagnetic attraction permits neutral bound states.

```math
q_p+q_e=3Y_Q+Y_L=0,\qquad E_{\rm bind}\sim\alpha^2 m_e
```

## The Standard Model as an effective theory

### Accidental symmetries
- id: sm.accidental
- kind: consequence
- rests on: sm.lagrangian, gt.anomaly

The Standard Model Lagrangian conserves baryon and lepton number automatically. The electroweak anomaly permits changes in B + L while preserving B − L.

### Neutrino masses
- id: sm.nu
- sources: [Global analysis of oscillation data](https://arxiv.org/abs/2410.05380)
- kind: experiment
- rests on: sm.mixing, qd.broglie

Neutrino oscillations establish two independent mass-squared differences. At least two neutrinos have nonzero masses.

### Limits of the Standard Model
- id: sm.open
- kind: consequence
- rests on: sm.mixing, sm.nu, sm.accidental, in.tune

The multiplets, the number of generations and the couplings are independent inputs. Neutrino masses require an extension of the minimal Standard Model, in the simplest case the only gauge-invariant operator of dimension five. The Higgs mass is sensitive to every heavier scale.

```math
m_\nu\sim\frac{v^2}{\Lambda}
```
