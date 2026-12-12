# Part V. Quantum field theory

Locality, unitarity and relativistic symmetry constrain the quantum fields and their interactions. Units are ħ = c = 1 unless displayed.

## Relativistic quantum principles

### Relativistic translation phase
- id: qd.broglie
- kind: consequence
- rests on: qd.sol, pl.pstates, sr.p4

The phase of a spacetime translation pairs its displacement with the four-momentum.

```math
\Delta\varphi=\frac{p_\mu a^\mu}{\hbar},\qquad p^\mu=\hbar k^\mu
```

### One-particle representations
- id: qf.kinds
- kind: consequence
- rests on: qd.sym, sr.poincare, pl.Lq

Irreducible positive-energy Poincaré representations classify massive particles by mass and spin, and finite-helicity massless particles by helicity.

### Compton scale
- id: qf.why
- kind: consequence
- rests on: sr.p4, pl.heis

Localization near the reduced Compton wavelength entails relativistic momentum uncertainty. Interactions can change particle number when conservation laws allow.

```math
\bar\lambda_C=\frac{\hbar}{mc}
```

### Canonical field algebra
- id: qf.field
- kind: postulate
- rests on: cf.symp, pl.xp

Canonical quantization represents the scalar field and its momentum as operator-valued distributions. The symplectic form fixes their equal-time commutators.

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

### Microcausality
- id: qf.causal
- kind: requirement
- rests on: sr.signal, qm.compat, qc.nosig, cf.local

Local observables commute at spacelike separation. Nonselective operations in either region preserve the statistics of the other.

## Free fields and vacuum correlations

### Free scalar field
- id: qf.free
- kind: consequence
- rests on: qf.field, cf.osc, ho.ladder, sr.p4

The free real scalar field decomposes into independent quantum oscillators with frequencies fixed by the relativistic mass shell.

```math
\omega_{\mathbf k}=\sqrt{\mathbf k^2+m^2},\qquad [a_{\mathbf k},a^\dagger_{\mathbf q}]=(2\pi)^3\delta^3(\mathbf k-\mathbf q)
```

### Particle content of a field
- id: qf.particles
- kind: consequence
- rests on: qf.free, ho.levels, qd.broglie, qf.kinds, pl.many

Creation operators add indistinguishable field quanta with definite four-momentum. Occupation numbers label a basis of Fock space.

### Vacuum
- id: qf.vacuum
- kind: consequence
- rests on: qf.free, ho.ground

The positive-frequency subspace determines the free vacuum. Each mode retains its ground-state fluctuations.

```math
a_{\mathbf k}\vert0\rangle=0
```

### Vacuum correlations
- id: qf.two
- kind: consequence
- rests on: qf.free, qf.vacuum, qc.corr

The vacuum two-point function encodes field fluctuations and correlations, including correlations at spacelike separation.

```math
W(x,y)=\langle 0\vert\phi(x)\phi(y)\vert0\rangle
```

### Causal response
- id: qf.check
- kind: consequence
- rests on: qf.two, qf.causal

The antisymmetric part of the free scalar two-point function determines the field commutator and hence the causal response.

```math
[\phi(x),\phi(y)]=\big(W(x,y)-W(y,x)\big)I=0\quad\text{for }(x-y)^2>0
```

### Antiparticles
- id: qf.anti
- kind: consequence
- rests on: qf.check, cf.charge

Locality requires both frequency sectors of a free charged scalar field. The field annihilates particles and creates antiparticles of opposite charge.

## Spin, chirality and statistics

### Dirac field
- id: qf.dirac
- kind: consequence
- rests on: qf.kinds, cf.scalar, sp.algebra, qf.anti

The Dirac equation factors the Klein–Gordon operator through the Clifford algebra and describes relativistic spin-½ particles and antiparticles.

```math
(i\gamma^\mu\partial_\mu-m)\psi=0,\qquad \{\gamma^\mu,\gamma^\nu\}=-2\eta^{\mu\nu}I
```

### Chirality
- id: qf.chiral
- kind: consequence
- rests on: qf.dirac

Left- and right-handed spinors transform independently under proper orthochronous Lorentz transformations. A Dirac mass couples opposite chiralities.

```math
m\bar\psi\psi=m(\bar\psi_L\psi_R+\bar\psi_R\psi_L)
```

### Spin–statistics theorem
- id: qf.stat
- kind: consequence
- rests on: qf.causal, qf.dirac, qf.particles, qd.stable, cf.lorentz

Local relativistic quantum fields in four dimensions obey Bose statistics for integer spin and Fermi statistics for half-integer spin, assuming positivity and an invariant vacuum.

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
- rests on: qf.anti, cf.lorentz, qf.causal, qd.unitary, qd.stable

Local, unitary, Lorentz-covariant QFT with positive energy preserves combined CPT symmetry. Particles and antiparticles have equal masses and total decay widths.

## Interactions and scattering

### Interaction terms
- id: in.terms
- kind: consequence
- rests on: qf.free, cf.local, cf.charge

Local interaction operators couple field modes subject to spacetime and internal symmetries.

### Field path integral
- id: in.paths
- kind: consequence
- rests on: pl.paths, qf.field, pl.why

The field path integral weights histories by the phase of the action. Its stationary configurations satisfy the classical field equations.

```math
\mathcal A[\phi_f,\phi_i]=\int_{\phi_i}^{\phi_f}\mathcal D\phi\,e^{iS[\phi]}
```

### Perturbative amplitudes
- id: in.feynman
- kind: consequence
- rests on: in.paths, in.terms, qf.particles, qf.two, sr.p4

Perturbation theory combines interaction vertices with time-ordered propagators. Translation invariance conserves four-momentum at each vertex while internal momenta may lie off shell.

### Cross sections and decay rates
- id: in.measured
- kind: consequence
- rests on: in.feynman, qp.born

Squared transition amplitudes, integrated over final-state phase space with the initial flux or state normalization, determine cross sections and decay rates.

## Effective theories and renormalization

### Effective field theory
- id: in.eft
- kind: consequence
- rests on: cf.local, cf.scalar, qf.dirac, in.terms

Below a heavy scale Λ, effects of heavy modes admit an expansion in symmetry-allowed local operators of the light fields.

```math
\mathcal L_{\mathrm{eff}}=\sum_{d,i} c_{di}\,\Lambda^{4-d}\,\mathcal O_{di}
```

### Quantum loops
- id: in.loops
- kind: consequence
- rests on: in.feynman

Loop integrals sample arbitrarily short distances and can introduce ultraviolet divergences.

### Renormalization
- id: in.renorm
- kind: consequence
- rests on: in.eft, in.loops, cf.local

Local counterterms absorb ultraviolet divergences. Physical renormalization conditions fix the coefficients needed for regulator-independent predictions at a given order.

### Renormalization group
- id: in.running
- kind: consequence
- rests on: in.renorm

Independence of physical observables from the renormalization scale requires compensating scale dependence of the couplings.

```math
\mu\frac{dg_i}{d\mu}=\beta_i(\{g_j\})
```

## Gauge symmetry and physical degrees of freedom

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
- rests on: pl.paths, ch.phase, eg.F

A closed path carries a gauge-invariant phase. Nontrivial holonomy can persist where the field strength vanishes along the path.

```math
U(C)=\exp\!\left(iq\oint_C A_\mu\,dx^\mu\right)
```

### Global phase symmetry
- id: gt.global
- kind: consequence
- rests on: qf.dirac, cf.charge

A global phase symmetry of a Dirac field conserves the net charge of particles and antiparticles.

```math
J^\mu=q\bar\psi\gamma^\mu\psi,\qquad \partial_\mu J^\mu=0
```

### Gauge connection
- id: gt.local
- kind: requirement
- rests on: gt.global, ch.phase

Local phase covariance requires a connection. The covariant derivative transforms in the same representation as the field.

```math
D_\mu=\partial_\mu-iqA_\mu,\qquad D_\mu\psi\mapsto e^{iq\chi}D_\mu\psi
```

### Yang–Mills dynamics
- id: gt.ym
- kind: requirement
- rests on: gt.local

The commutator of covariant derivatives gives the curvature. For a non-Abelian group the quadratic curvature term generates gauge-field self-interactions.

```math
[D_\mu,D_\nu]=-igF_{\mu\nu},\qquad F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu-ig[A_\mu,A_\nu],\qquad \mathcal L_{\mathrm{YM}}=-\tfrac14F^a_{\mu\nu}F^{a\mu\nu}
```

### Gauss’s law and subsystems
- id: gt.flux
- kind: consequence
- rests on: eg.src, ec.dof, qp.comp, qc.sub, gt.local

Gauss’s law ties regional charge to boundary flux. Flux matching across a shared boundary obstructs spatial tensor factorization of the physical Hilbert space.

### Higgs mechanism
- id: gt.higgs
- kind: consequence
- rests on: gt.local, cf.ssb, ec.dof

A scalar condensate gives masses to gauge bosons along broken directions. Scalar degrees of freedom supply the longitudinal polarizations while gauge redundancy persists.

## Standard Model field content

### Standard Model gauge group
- id: sm.group
- kind: postulate
- rests on: gt.ym, gt.local, sp.algebra!

The Standard Model assigns independent couplings to the colour, weak isospin and hypercharge factors of its local gauge group.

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

### Gauge anomaly cancellation
- id: sm.anomaly
- sources: [Derivation](https://arxiv.org/abs/0802.0634)
- kind: consequence
- rests on: sm.matter, in.loops, gt.ym

Quantum consistency requires cancellation of gauge anomalies. Each generation satisfies these conditions, including the mixed weak-isospin and hypercharge constraint.

```math
3Y_Q+Y_L=0
```

### Chiral weak interactions
- id: sm.chiral
- kind: consequence
- rests on: sm.matter

Weak isospin couples only to left-handed fermion fields. Left and right representations differ, forbidding direct Dirac masses before electroweak symmetry breaking.

### Higgs field
- id: sm.higgs
- kind: postulate
- rests on: sm.group, gt.higgs

The Higgs field is a colour-singlet complex weak doublet of hypercharge ½ with a symmetry-breaking potential.

```math
V(H)=\lambda(H^\dagger H-v^2/2)^2,\qquad \lambda>0
```

## Interactions, masses and mixing

### Electroweak symmetry breaking
- id: sm.ewsb
- kind: consequence
- rests on: sm.higgs, sm.group, gt.higgs

The Higgs vacuum preserves the electromagnetic generator Q and a massless photon. The weak vector bosons acquire tree-level masses.

```math
Q=T_3+Y,\qquad m_W=\tfrac12gv,\qquad m_Z=\tfrac12v\sqrt{g^2+g'^2}
```

### Fermion masses
- id: sm.masses
- kind: consequence
- rests on: sm.higgs, sm.chiral

Gauge-invariant Yukawa interactions generate masses for quarks and charged leptons. Each mass is proportional to a singular value of the corresponding Yukawa matrix.

```math
m_f=\frac{y_fv}{\sqrt2}
```

### Quark mixing and CP violation
- id: sm.mixing
- kind: consequence
- rests on: sm.masses, sm.ewsb, in.cpt

The mismatch of left-handed quark mass bases determines charged-current mixing. Three generations admit a physical CP-violating phase.

```math
V_{\mathrm{CKM}}=U_{uL}^\dagger U_{dL}
```

### Quantum electrodynamics
- id: gt.qed
- kind: consequence
- rests on: gt.local, eg.action, sm.ewsb, sm.masses

The unbroken electromagnetic symmetry couples the photon to the conserved electric current with equal charges for both chiralities of each massive fermion.

```math
\mathcal L_{\rm QED}=-\tfrac14 F_{\mu\nu}F^{\mu\nu}+\sum_f\bar\psi_f(i\gamma^\mu D_\mu-m_f)\psi_f,\qquad \alpha=\frac{e^2}{4\pi}
```

### Quantum chromodynamics
- id: gt.qcd
- kind: consequence
- rests on: gt.ym, in.running, sm.matter

The strong interaction is asymptotically free. Low-energy colour dynamics confines quarks and gluons and generates most of the nucleon mass.

```math
\mu\frac{d\alpha_s}{d\mu}=-\frac{11-2n_f/3}{2\pi}\alpha_s^2+O(\alpha_s^3)
```

### Charge neutrality and atomic binding
- id: ch.atom
- kind: consequence
- rests on: pl.heis, pl.V, ec.coulomb, gt.qed, gt.qcd, sm.anomaly

Mixed anomaly cancellation enforces opposite proton and electron charges for the observed matter content. Electromagnetic attraction permits neutral bound states.

```math
q_p+q_e=3Y_Q+Y_L=0,\qquad E_{\rm bind}\sim\alpha^2 m_e
```

### Low-energy weak interactions
- id: sm.weak
- kind: consequence
- rests on: sm.ewsb, in.feynman, in.eft

At energies far below the W mass, charged-current exchange reduces to a local four-fermion interaction with tree-level coupling fixed by the Higgs scale.

```math
\frac{G_F}{\sqrt2}=\frac{g^2}{8m_W^2}=\frac{1}{2v^2}
```

### Accidental symmetries
- id: sm.accidental
- kind: consequence
- rests on: sm.matter, sm.anomaly, in.eft

Renormalizable classical interactions conserve baryon and lepton number automatically. The electroweak anomaly permits changes in B + L while preserving B − L.

### Neutrino masses
- id: sm.nu
- kind: experiment
- rests on: sm.masses, in.eft

Neutrino oscillations establish two independent mass-squared differences. At least two neutrinos have nonzero masses.

### Limits of the Standard Model
- id: sm.open
- kind: consequence
- rests on: sm.mixing, sm.nu, in.eft, sm.matter

Gauge representations, generation count and Yukawa matrices are independent inputs. Neutrino masses require an extension of the minimal Standard Model.
