# Part VIII. Quantum gravity

Where gravity meets quantum mechanics: what experiment shows, the Planck scale, black hole thermodynamics, the fate of information, holography, and the candidates for a complete theory.

## Gravity meets quantum mechanics

General relativity and quantum field theory are each confirmed in their own domain, and they combine consistently only as an approximation at low energies. The complete theory is not known.

### Gravity shifts the quantum phase
- id: gq.phase
- kind: experiment
- tag: experiment (Colella, Overhauser, Werner, 1975); ← De Broglie relation + Clocks run slower lower down
- rests on: qd.broglie, gg.clocks, pl.phase

a beam of neutrons is split in two, the parts travel for a time T at heights that differ by h, and are brought together again. When the device is tilted, the interference pattern shifts: the two paths differ in phase by

```math
\Delta\varphi = \frac{m\,g\,h\,T}{\hbar} = \frac{mc^2}{\hbar}\,\Delta\tau, \qquad \Delta\tau = \frac{g\,h}{c^2}\,T
```

This is the potential energy mgh in the phase of each path (← Phase is the classical action). It is also the rest clock of the particle, whose phase is −mc²τ/ħ (← De Broglie relation): proper time runs faster on the upper path by the fraction gh/c² (← Clocks run slower lower down). Atom interferometers use the same effect to measure g to a few parts in a billion. In all these experiments gravity is a classical field that acts on quantum matter. They do not show whether the field itself is quantum.

### Why gravity must be quantum
- id: gq.need
- kind: consequence
- tag: ← Einstein's equations + superposition
- rests on: ge.eq, qp.state

the source of the metric is the energy and momentum of matter, which are quantum operators. Matter can be in a superposition of two places, and then so must be its gravitational field. A classical metric that responds to the average energy of quantum matter is at best an approximation.

### Entanglement through gravity
- id: gq.gie
- kind: hypothesis
- tag: hypothesis: a prediction not yet tested; ← Product and entangled states
- graph label: Entanglement through gravity: a test
- rests on: gq.need, gq.phase, qc.ent

hold two small masses side by side, each in a superposition of two positions. Each of the four combinations of positions has its own Newtonian energy and gains its own phase (← Gravity shifts the quantum phase):

```math
\varphi_{ij} = \frac{G\,m_1 m_2\,t}{\hbar\,d_{ij}}
```

When the phases differ enough, the state of the two masses no longer factorizes: gravity has entangled them. A classical field cannot do this, because a channel that carries only classical information never creates entanglement (a theorem of quantum information). So the entanglement, if observed, would show that the gravitational field can be in a superposition, as ‘Why gravity must be quantum’ argues. The test was proposed in 2017. It needs masses of about 10⁻¹⁴ kg kept in superposition for seconds, and it has not been done ([source](https://arxiv.org/abs/2508.03052)). The other consistent possibility, a classical metric that fluctuates at random, predicts no entanglement and an extra noise in the motion of masses instead ([source](https://arxiv.org/abs/1811.03116)).

### Planck scale
- id: gq.planck
- kind: consequence
- tag: ← dimensional analysis
- rests on: gq.need, ge.schw, qf.why, ch.alpha

from ħ, c and G one can form exactly one length, one time and one mass.

```math
l_P = \sqrt{\frac{\hbar G}{c^3}} \approx 1.6\times10^{-35}\ \text{m}, \qquad t_P = \frac{l_P}{c} \approx 5.4\times10^{-44}\ \text{s}, \qquad m_P = \sqrt{\frac{\hbar c}{G}} \approx 2.2\times10^{-8}\ \text{kg} \approx 1.2\times10^{19}\ \text{GeV}/c^2
```

For a particle of the Planck mass the Compton wavelength ħ/mc is about equal to the Schwarzschild radius: quantum mechanics and gravity matter equally. For ordinary particles gravity is negligible: for two protons Gm²/ħc ≈ 6 × 10⁻³⁹, against α ≈ 1/137 for their electric force. This is why no experiment so far needs quantum gravity.

### Lorentz invariance holds at the Planck scale
- id: gq.liv
- kind: experiment
- tag: experiment: a gamma-ray burst, 2022
- rests on: gq.planck, sr.c

if spacetime had a grain of the Planck size that singled out a state of rest, light of high energy E would travel slightly slower or faster than c, by the fraction E/E_QG, with E_QG of the order of the Planck energy m_P c². Over two billion light-years the delay adds up to seconds for photons of 10¹² eV. The photons of the burst GRB 221009A showed no such delay ([source](https://arxiv.org/abs/2402.06009)): for an effect proportional to E the scale E_QG lies above 10 Planck energies. For an effect proportional to E² the limit is far weaker, 6 × 10⁻⁸ of the Planck energy. So the invariant speed (← Invariant speed) is tested, in this one respect, beyond the Planck scale. Whatever replaces spacetime there does not single out a state of rest the way a crystal does.

### Gravity as an effective field theory
- id: gq.eft
- kind: consequence
- tag: ← Gravitational waves + Effective field theory
- rests on: ge.waves, in.eft, gq.planck, qf.particles

quantizing the small perturbation h_μν gives gravitons, massless quanta of spin 2. With ħ = c = 1 the coupling is G = 1/m_P², of dimension −2, so the strength of gravity grows with energy as (E/m_P)². At E ≪ m_P the quantum corrections are small and can be calculated. At E ~ m_P all the infinitely many terms with d > 4 matter, and the theory predicts nothing. General relativity is the low-energy form of something else.

The first quantum correction to Newton's law shows what this means. It follows from the low-energy theory alone, whatever the complete theory is ([source](https://arxiv.org/abs/hep-th/0211072)):

```math
V(r) = -\frac{G\,m_1 m_2}{r}\,\Big[1 + \frac{3\,G\,(m_1 + m_2)}{r c^2} + \frac{41}{10\pi}\,\frac{l_P^2}{r^2}\Big]
```

The second term is classical general relativity. The third is quantum, and at a distance of one metre it equals 3 × 10⁻⁷⁰.

### Gravity is nearly unavoidable
- id: gq.unavoid
- kind: consequence
- tag: ← Kinds of particles + consistency
- rests on: gq.eft, qf.kinds, ge.T

a massless particle of spin 2 can interact consistently only by coupling to the total energy and momentum, its own included, and its low-energy theory is then general relativity. Any quantum theory that contains such a particle contains gravity.

### No graviton from ordinary fields
- id: gq.ww
- kind: consequence
- tag: ← Energy–momentum tensor + Gravity is nearly unavoidable; the Weinberg–Witten theorem, 1980
- rests on: gq.unavoid, cf.T, gg.equiv

a relativistic quantum field theory in which energy and momentum have a density at every point, a conserved tensor T^μν (← Energy–momentum tensor), cannot contain a massless particle of spin 2. General relativity escapes, because the energy of the gravitational field has no such density: in a freely falling frame the field vanishes at any chosen point (← Equivalence principle). The consequence: the graviton is not a bound state of ordinary particles in the same spacetime, as a proton is a bound state of quarks. If gravity emerges from something without gravity, that something does not live in the spacetime that gravity curves.

### Why this is harder than for the other forces
- id: gq.hard
- kind: summary
- rests on: gq.eft, qf.causal, gg.cov, ge.horizon, ex.bang

- No fixed background. Fields were quantized on a given spacetime, whose light cones decide which operators commute. Here spacetime itself fluctuates.
- No local observables. Coordinates have no meaning of their own (← General covariance), so nothing can be measured at a point x. Well-defined observables live at infinity, as in scattering.
- No arbitrarily short distances. A collision at an energy far above m_P makes a black hole, and the hole is larger the higher the energy. More energy no longer probes shorter distances.
- Singularities. Inside black holes and at the beginning of the universe the classical theory predicts infinite curvature and fails.

### Vacuum energy
- id: gq.vacuum
- kind: consequence
- tag: ← Vacuum + Cosmological constant
- graph label: Vacuum energy and gravity
- rests on: qf.vacuum, ge.lambda, he.de, gq.planck

the zero-point energy of the fields should gravitate. The sum of ½ħω over the modes up to a cutoff gives an energy density of the order of (cutoff)⁴. With the cutoff at the energies tested at accelerators it exceeds the observed dark energy by about 55 orders of magnitude, and with the cutoff at the Planck scale by about 120. There is no accepted explanation.

## Black hole thermodynamics

A black hole has an entropy proportional to the area of its horizon and a temperature inversely proportional to its mass. These two results combine G, ħ and c, and they are the firmest knowledge about quantum gravity so far.

### The puzzle
- id: bh.puzzle
- kind: consequence
- tag: ← Black holes have no hair + the second law
- graph label: The entropy puzzle of black holes
- rests on: ge.nohair, en.second

matter with entropy that falls into a black hole disappears from view, and the hole is described by three numbers. If a black hole had no entropy, the entropy of the world outside could be made to decrease.

### Area theorem
- id: bh.area
- kind: consequence
- tag: ← Einstein's equations with matter of positive energy
- rests on: ge.horizon, ge.eq, te.work, bh.puzzle

in any classical process the total area of horizons never decreases. For the Schwarzschild solution A = 4πr_s² = 16πG²M²/c⁴. The area behaves like an entropy, and the change of mass obeys a law of the same form as dE = T dS, with the surface gravity κ = c⁴/4GM in the place of the temperature.

```math
dA \ge 0, \qquad d(Mc^2) = \frac{\kappa\,c^2}{8\pi G}\,dA
```

### Observed in mergers
- id: bh.seen
- kind: experiment
- tag: experiment: gravitational waves, 2025
- graph label: The area theorem observed
- rests on: bh.area, ge.waves

when two black holes merge, the horizon of the final hole must be larger than the two initial horizons together, although part of the mass is carried away by gravitational waves:

```math
A_f \ge A_1 + A_2 \quad\Longrightarrow\quad M_f^2 \ge M_1^2 + M_2^2 \quad \text{(no rotation)}
```

In the signal GW250114 the masses and spins before the merger, and those of the final hole, read from the tones with which it rings, were measured separately. The area grew, with high confidence ([source](https://arxiv.org/abs/2509.08054)).

### Acceleration turns the vacuum into heat
- id: bh.unruh
- kind: consequence
- tag: ← Vacuum + Density matrix; the Unruh effect
- rests on: qf.vacuum, qc.rho, te.quantum, sr.causal

in the vacuum of flat spacetime the field on one side of any plane is entangled with the field on the other side. An observer with constant acceleration a has a horizon: the region behind it can never send him a signal. For him the field is described by a density matrix with the hidden side summed over, and this density matrix is exactly thermal. What counts as particles depends on the observer.

```math
T_{\text{Unruh}} = \frac{\hbar\,a}{2\pi c}
```

### Hawking radiation
- id: bh.hawking
- kind: consequence
- tag: ← the above + equivalence principle
- rests on: bh.unruh, gg.equiv, ge.horizon, bh.area, qg.planck

an observer who stays at a fixed height above the horizon of a black hole is accelerating, and the state that a falling observer sees as vacuum is for him a hot gas. Part of this radiation escapes to infinity. A black hole radiates as a black body with the temperature

```math
T_H = \frac{\hbar\,\kappa}{2\pi c} = \frac{\hbar c^3}{8\pi G M} \approx 6\times10^{-8}\ \text{K} \times \frac{M_\odot}{M}
```

The same temperature follows from the requirement that the geometry be smooth at the horizon in imaginary time, which makes it periodic with the period ħ/T (← Thermal state in quantum mechanics).

### Entropy of a black hole
- id: bh.S
- kind: consequence
- tag: ← dE = T dS with E = Mc² and T = T_H; the Bekenstein–Hawking entropy
- rests on: bh.hawking, bh.area, te.work, gq.planck

integrating dS = c² dM/T_H gives one quarter of the area of the horizon in Planck units. In conventional units S = k_B c³A/4Għ.

```math
S_{BH} = \frac{4\pi G M^2}{\hbar c} = \frac{A}{4\,l_P^2}
```

- A black hole of one solar mass has S ≈ 10⁷⁷; the Sun itself has about 10⁵⁸.
- Generalized second law: the sum of the ordinary entropy outside and A/4l_P² never decreases.
- Entropy counts states: a black hole must have e^S quantum states that look the same from outside. General relativity does not show them. In string theory they have been counted for certain black holes, with exactly this result.

### Why area
- id: bh.why
- kind: consequence
- tag: ← Acceleration turns the vacuum into heat + Entanglement entropy
- graph label: Why area: the entanglement of the vacuum
- rests on: bh.S, bh.unruh, qc.S

in the vacuum the field just inside any closed surface is entangled with the field just outside (← Acceleration turns the vacuum into heat). So the entanglement entropy of a region of empty space (← Entanglement entropy) is proportional to the area of its boundary and not to its volume: about one unit for each patch of the size ε², where ε is the shortest wavelength taken into account. In a field theory ε can be as small as one likes, and the entropy is infinite. The entropy of a black hole has the same form with ε near the Planck length:

```math
S_{\text{entanglement}} \sim \frac{A}{\varepsilon^2}, \qquad S_{BH} = \frac{A}{4\,l_P^2}
```

This suggests that the entropy of a black hole is, at least in part, entanglement across its horizon, and that gravity makes the entanglement of the vacuum finite. It is a suggestion: the coefficient ¼ does not follow from field theory.

### The sum over geometries gives the entropy
- id: bh.sum
- kind: consequence
- tag: ← Partition function + Sum over field histories; Gibbons and Hawking, 1977
- rests on: bh.S, te.Z, in.paths

the partition function of a quantum system is a sum over its histories in imaginary time, periodic with the period ħ/T (← Thermal state in quantum mechanics; Sum over field histories). Take the metric itself as the variable. The sum is dominated by the classical solution, the black hole continued to imaginary time, which is smooth only for T = T_H (← Hawking radiation). Its action I gives ln Z, and ln Z gives the entropy (← Partition function):

```math
\ln Z \approx -\frac{I}{\hbar} = -\frac{Mc^2}{2\,T}, \qquad S = \ln Z + \frac{Mc^2}{T} = \frac{Mc^2}{2\,T_H} = \frac{A}{4\,l_P^2}
```

The classical action already knows the number of quantum states, though the calculation never shows one of them. Why a sum over smooth geometries can count states is not understood. The same sum returns in the section Holography.

### Evaporation
- id: bh.evap
- kind: consequence
- tag: ← Hawking radiation + energy conservation + Totals for radiation
- rests on: bh.hawking, qg.totals

the hole loses mass at a rate proportional to A T⁴, that is, to 1/M². It gets hotter as it shrinks, and disappears in a finite time. Real black holes are colder than the microwave background and at present absorb more than they emit; Hawking radiation has never been observed.

```math
t_{\text{evap}} \approx \frac{5120\,\pi\,G^2M^3}{\hbar c^4} \approx 2\times10^{67}\ \text{years} \times \Big(\frac{M}{M_\odot}\Big)^3
```

### Entropy bound and holography
- id: bh.bound
- kind: consequence
- tag: ← entropy of a black hole + generalized second law
- rests on: bh.S, cf.field

the entropy inside a surface of area A cannot exceed A/4l_P². If it did, adding matter would turn the region into a black hole of that area and lower the entropy. So a region has at most e^(A/4l_P²) quantum states: their number grows with the area of the boundary, not with the volume. In a field theory, with a degree of freedom at every point, it would grow with the volume. Holographic principle (a conjecture drawn from this bound): a region with gravity is described by degrees of freedom on its boundary, of the order of one bit per Planck area.

### Every horizon has entropy
- id: bh.every
- kind: consequence
- tag: ← Age and horizons
- rests on: bh.S, ex.age, bh.unruh, if.arrow

the event horizon of an accelerating universe has a temperature and an entropy A/4l_P² as well, about 10¹²² for ours. The black holes of the observable universe hold about 10¹⁰⁴ and its radiation about 10⁹⁰ (← Entropy and the arrow of time): the universe is still far from the largest entropy it can have.

### Einstein's equations as an equation of state
- id: bh.state
- kind: hypothesis
- tag: interpretation (Jacobson, 1995); ← Every horizon has entropy + Heat and work
- rests on: bh.every

run the argument backwards. Through every point of spacetime pass horizons: the boundaries of what a uniformly accelerated observer there can see. Suppose that each has the entropy A/4l_P² and the temperature of ‘Acceleration turns the vacuum into heat’, and that the energy δQ that crosses it is heat, δQ = T δS (← Heat and work). The energy that crosses bends the rays of light that form the horizon and so changes its area, by an amount set by the curvature. The relation holds for all horizons through all points if and only if the metric obeys Einstein's equations, with G fixed by the entropy per unit area and Λ left free ([source](https://arxiv.org/abs/gr-qc/9504004)).

```math
\delta Q = T\,\delta S, \quad S = \frac{A}{4\,l_P^2}, \quad T = \frac{\hbar a}{2\pi c} \quad \text{for every local horizon} \quad\Longrightarrow\quad R_{\mu\nu} - \tfrac12\,R\,g_{\mu\nu} + \Lambda\,g_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu}
```

Read this way, Einstein's equations are like the equations of a gas: true for any microscopic constituents with the right entropy, with the metric as a collective variable like pressure. Quantizing the metric would then be like quantizing sound, and the real question is what the entropy counts. The derivation holds; that gravity is thermodynamics is an interpretation.

## The black hole information paradox

The evaporation of a black hole, as Hawking calculated it, turns a pure state into a mixed one and so destroys information. This contradicts unitarity, the principle these notes started from. The conflict and its partial resolution are the sharpest guide to quantum gravity.

### The paradox
- id: ip.paradox
- kind: consequence
- tag: ← Hawking radiation + Unitarity
- graph label: The information paradox
- rests on: bh.evap, qd.unitary!, qc.mixed, en.exact, bh.unruh

let matter in a pure state collapse into a black hole, and let the hole evaporate completely. Each emitted quantum is entangled with a partner that stays behind the horizon. The radiation taken alone is in a mixed, thermal state that depends only on the mass, angular momentum and charge of the hole. When the hole is gone, nothing is left for the radiation to be entangled with: a pure state has become a mixed one.

```math
|\Psi\rangle\langle\Psi| \;\to\; \rho_{\text{thermal}}, \qquad S = 0 \;\to\; S > 0
```

No unitary evolution does this (← Exact evolution conserves entropy). A burning book is different: its radiation only looks thermal, and the information is in the correlations between the emitted quanta.

### What collides
- id: ip.collide
- kind: summary
- graph label: Three principles in conflict
- rests on: ip.paradox, gg.equiv, cf.local

three principles, each well tested, cannot all hold.

\1. Unitarity: information is conserved (quantum mechanics).

\2. The equivalence principle: a falling observer finds nothing special at the horizon, so the field there is in its vacuum state, entangled across the horizon (general relativity).

\3. Locality: outside the horizon ordinary field theory on a fixed geometry is valid, and nothing comes out from inside (quantum field theory).

### The Page curve
- id: ip.page
- kind: consequence
- tag: ← Unitarity + Entropy of a black hole
- rests on: ip.paradox, bh.S, qc.S

if the evolution is unitary, the entanglement entropy of the radiation first grows, as in Hawking's calculation. But it can never exceed the entropy of the remaining hole, which has only e^(S_BH) states to be entangled with, and S_BH decreases. So the entropy of the radiation has to turn around when the two are equal, after about half of the entropy has been radiated (the Page time), and return to zero at the end. From then on information comes out, encoded in subtle correlations. Hawking's calculation gives a curve that only rises. The two disagree while the hole is still large and its horizon only gently curved, where no surprise was expected.

```math
S_{\text{radiation}}(t) \le \min\big(S_{\text{Hawking}}(t),\; S_{BH}(t)\big)
```

For a typical state the bound is almost reached (Page's theorem, 1993). In a random state of a large system, a part with d_A states, less than half of the whole, is almost exactly in its state of maximal entropy; d_B is the number of states of the rest:

```math
S_A \approx \ln d_A - \frac{d_A}{2\,d_B} \qquad (d_A \le d_B)
```

So before the Page time the radiation alone tells nothing about what formed the hole, and after it every further quantum carries information.

### Fast scrambling
- id: ip.scramble
- kind: consequence
- tag: ← Chaos + The Page curve; Hayden and Preskill, 2007; the bound on chaos, 2015
- graph label: Black holes scramble information as fast as possible
- rests on: ip.page, sl.chaos

information that falls into a black hole is not kept in one place. Like a small change in a chaotic system (← Chaos), which grows as e^(λt), it spreads over all the degrees of freedom of the hole. In a quantum system at the temperature T the rate λ cannot exceed 2πT/ħ, and black holes reach this limit: nothing scrambles faster ([source](https://arxiv.org/abs/1503.01409)). The time it takes is only logarithmic in the entropy:

```math
\lambda \le \frac{2\pi T}{\hbar}, \qquad t_* \approx \frac{\hbar}{2\pi T_H}\,\ln S_{BH} \sim \frac{r_s}{c}\,\ln\frac{r_s}{l_P}
```

a few milliseconds for a hole of the solar mass. The consequence, if the evolution is unitary: after the Page time a black hole gives information back almost at once. What falls in comes out with the radiation after the scrambling time ([source](https://arxiv.org/abs/0708.4025)), though in a form that takes an enormous computation to read.

### The firewall argument
- id: ip.firewall
- kind: consequence
- tag: ← Entanglement is monogamous; Almheiri, Marolf, Polchinski, Sully, 2012
- rests on: ip.page, qc.mono, ip.collide

after the Page time unitarity requires each new quantum to be entangled with the earlier radiation. A smooth horizon requires it to be entangled with its partner inside. It cannot be both. Either the horizon is not smooth (a "firewall"), or the interior is not independent of the distant radiation and locality fails in a subtle way.

### Complementarity
- id: ip.compl
- kind: hypothesis
- tag: hypothesis (’t Hooft; Susskind, Thorlacius, Uglum, 1993); ← No cloning
- rests on: ip.firewall, ip.scramble, qc.noclone

both dilemmas have one form: the information seems to be in two places. It leaves with the radiation, and it falls in with the matter, for which the horizon is empty space; the partner of a late quantum is inside, and it is in the early radiation. Two copies would contradict unitarity (← No cloning). The proposal: they are not two systems. The interior and the radiation far away are the same degrees of freedom in two descriptions. One belongs to the observer who stays outside, for whom the horizon is a hot layer that absorbs, scrambles and re-emits everything; the other to the observer who falls in. No one can hold both copies: an observer who collects the information outside and then jumps in arrives too late, by a margin set by the scrambling time, and reading the partner out of the radiation takes far longer than the hole lives. The price is locality, the third of the ‘Three principles in conflict’: degrees of freedom a great distance apart are not independent. How this could work was not known before the calculations of the next section.

## Holography

The sharpest form of the holographic principle is an exact equivalence between a theory with gravity and a theory without it. Where it applies it settles the paradox: information is conserved, and locality gives way.

### Gauge/gravity duality
- id: hl.duality
- kind: hypothesis
- tag: hypothesis (Maldacena, 1997): confirmed by many calculations, not proven; ← Entropy bound and holography
- graph label: Gauge/gravity duality (AdS/CFT)
- rests on: bh.bound, gq.ww, gt.ym, ge.lambda

quantum gravity in a spacetime with a negative cosmological constant (← Cosmological constant) is the same quantum system as an ordinary field theory without gravity that lives on the boundary of that spacetime, in one dimension less. Such a spacetime, anti-de Sitter space (AdS), acts as a box: light reaches its boundary and returns in a finite time. The boundary theory has no preferred scale of length; a field theory of this kind is called conformal (CFT), and the duality is usually called AdS/CFT. The two descriptions have the same states and the same Hamiltonian; only the variables differ. In the best-studied case the boundary theory is a Yang–Mills theory with the group SU(N) in four dimensions (← Non-abelian gauge symmetry), with further fields chosen so that its coupling does not run, and the interior has five large dimensions with the radius of curvature L ([source](https://arxiv.org/abs/hep-th/9711200)):

```math
\Big(\frac{L}{l_P}\Big)^{3} \sim N^2
```

The N² fields of the boundary theory are the degrees of freedom of the interior, as many as the entropy bound allows: the area of the boundary in Planck units. The interior looks like classical general relativity when N is large and the boundary theory is strongly coupled, so each side is easy where the other is hard. That makes the duality hard to prove and useful. The boundary theory is defined exactly, and through it so is quantum gravity in such a spacetime. It also shows how gravity can emerge in spite of ‘No graviton from ordinary fields’: the graviton does not live in the spacetime of the fields it is made of.

### The extra dimension is scale
- id: hl.scale
- kind: consequence
- tag: ← Gauge/gravity duality + Running couplings
- rests on: hl.duality, in.running

how the two descriptions match. An object near the boundary corresponds to a small excitation of the boundary theory, an object deep inside to a large one, spread over a distance proportional to its depth z. Moving inward is the same as following the boundary theory to lower energies (← Running couplings): the extra dimension is the scale.

```math
ds^2 = \frac{L^2}{z^2}\,\big(-c^2dt^2 + d\vec x^{\,2} + dz^2\big): \qquad (t, \vec x, z) \to (\lambda t, \lambda\vec x, \lambda z) \ \ \text{changes nothing}
```

This rescaling is the symmetry of a conformal theory, seen from inside as a symmetry of the geometry. Every field inside corresponds to a quantity of the boundary theory: the metric to its energy–momentum tensor, a gauge field inside to the current of a global symmetry. Locality along the boundary is built in. Locality in the direction z, and that dimension itself, are not: they emerge from the way the boundary theory is organized by scale.

### A black hole is a hot state of the boundary theory
- id: hl.hot
- kind: consequence
- tag: ← The extra dimension is scale + Entropy of a black hole
- graph label: A black hole is a hot state
- rests on: hl.scale, ip.page

a black hole inside corresponds to the boundary theory at the temperature T_H, and S_BH is its ordinary thermal entropy: the states of the hole are states of ordinary quanta, of the order of N² fields in each cell of the boundary. The formation and evaporation of a black hole is, on the boundary, the heating and cooling of ordinary matter, which is unitary. So in such a spacetime information is conserved, the radiation follows the Page curve (← The Page curve), and Hawking's calculation leaves something out. What it leaves out the duality does not say directly, because the easy regime of one side is the hard regime of the other.

A use outside gravity: a horizon absorbs what falls on it, and this fixes the viscosity η of the hot boundary fluid in terms of its entropy density s,

```math
\frac{\eta}{s} = \frac{\hbar}{4\pi}
```

the same for every theory with such a dual ([source](https://arxiv.org/abs/hep-th/0405231)). No known fluid lies below this value, and the quark–gluon plasma made in collisions of heavy nuclei comes closest to it.

### Entanglement is area
- id: hl.rt
- kind: consequence
- tag: ← A black hole is a hot state + Why area; the Ryu–Takayanagi formula, 2006
- rests on: hl.hot, bh.why, bh.sum

divide the boundary into a region B and the rest. The entanglement entropy of B in the boundary theory equals the area of the smallest surface γ in the interior that ends on the edge of B, in Planck units, plus the entanglement of the fields inside across that surface ([source](https://arxiv.org/abs/hep-th/0603001)):

```math
S(B) = \min_{\gamma}\Big[\frac{\text{Area}(\gamma)}{4\,l_P^2} + S_{\text{fields}}\Big]
```

The entropy of a black hole is the case in which the surface is the horizon, and the formula follows from the sum over geometries in the same way (← The sum over geometries gives the entropy). It turns ‘Why area’ around. There the geometry was given and the entanglement followed; here the entanglement of the boundary theory is given and fixes the areas, that is, the geometry of the interior. Less entanglement between two parts of the boundary means less area between the corresponding parts of space.

### The Page curve from gravity
- id: hl.islands
- kind: consequence
- tag: ← Entanglement is area, applied to the radiation; the island formula, 2019
- rests on: hl.rt

let a black hole evaporate into a region without gravity where the radiation is collected, and apply the same formula to the radiation. Two surfaces compete. With no surface at all the entropy is the one Hawking calculated, and it grows. With a surface just inside the horizon, the region I behind it, an ‘island’, counts as part of the radiation, and the entropy is close to the area term, S_BH, which decreases. The smaller of the two is the entropy:

```math
S_{\text{radiation}} = \min_I\,\Big[\frac{\text{Area}(\partial I)}{4\,l_P^2} + S_{\text{fields}}(\text{radiation} \cup I)\Big]
```

This is the Page curve. The formula does not need the duality: it follows from the sum over geometries, which in the calculation of the entropy has further stationary points, wormholes that connect copies of the system ([source](https://arxiv.org/abs/2006.06872)). So gravity at low energies knows that the evolution is unitary, although Hawking's calculation of the state does not show it. Status: a calculation, done for black holes in anti-de Sitter space joined to a reservoir and for models in two dimensions. It gives the entropy of the radiation, not its state.

### The interior as a code
- id: hl.code
- kind: consequence
- tag: ← The Page curve from gravity + Complementarity; 2014–2019
- rests on: hl.islands, ip.compl

the surface of ‘Entanglement is area’ also bounds what the region B describes: everything between B and its surface can be written in the variables of B alone. A point deep inside lies in such a region for many different B, so the same quantity inside has many different expressions on the boundary, none preferred. This is how an error-correcting code stores information: in the entanglement between the parts, so that it survives the loss of any small part, and no part alone holds a copy ([source](https://arxiv.org/abs/1411.7041)). Locality in the interior is a property of the code. It holds for states with few quanta on a given geometry; with enough energy the geometry changes, and the code with it.

After the Page time the island belongs to what the radiation describes. A quantity inside an old black hole is then a quantity, of enormous complexity, of the radiation far away: the partner of ‘The firewall argument’ and the early radiation are the same degrees of freedom, as complementarity proposed (← Complementarity). What the observer who falls in experiences is still not derived.

### ER = EPR
- id: hl.erepr
- kind: hypothesis
- tag: hypothesis (Maldacena and Susskind, 2013): shown for two black holes within the duality, conjectured in general; ← Entanglement is area
- graph label: ER = EPR: entanglement as a bridge
- rests on: hl.code

the complete solution for a black hole has a second outside region, joined to the first through the interior: an Einstein–Rosen bridge (ER, 1935). Nothing can cross it, since the two outsides meet only in the region from which nothing escapes. In the duality this geometry is a state of two copies of the boundary theory that do not interact and are entangled, as the two sides of a horizon are in ‘Acceleration turns the vacuum into heat’. The entropy of each copy is the area of the narrowest section of the bridge (← Entanglement is area). So two black holes far apart, entangled in this way, share one interior. As the entanglement is reduced the bridge thins, and without entanglement space comes apart into two pieces ([source](https://arxiv.org/abs/1005.3035)).

Correlations between distant systems that cannot be used to send a signal are what Einstein, Podolsky and Rosen pointed out in 1935 (EPR). The conjecture is that the two things are one: every entanglement is a bridge of some kind, smooth for a pair of black holes, entirely quantum for a pair of particles ([source](https://arxiv.org/abs/1306.0533)). For the paradox it gives the picture behind ‘The interior as a code’: the interior of an old black hole is joined by such a bridge to its radiation. Neither the bridge nor the entanglement carries a signal.

### What it suggests
- id: ip.suggest
- kind: hypothesis
- tag: interpretation, from 2010
- graph label: Spacetime from entanglement?
- rests on: hl.erepr

in these results geometry follows entanglement. Area is the amount of entanglement (← Entanglement is area), a connection between two regions is their entanglement (← ER = EPR), and locality inside is a property of the way the boundary theory stores information (← The interior as a code). The suggestion: space is the pattern of entanglement of degrees of freedom that are themselves nowhere, and locality, a starting requirement of field theory (← Locality), holds only approximately. The duality shows this for a negative cosmological constant; that it is the general nature of spacetime is a conjecture.

## Constraints and candidates

No experiment reaches the Planck scale. Proposals for the complete theory are judged by consistency: with what is known at low energies and with what black holes have taught.

### What a theory of quantum gravity must do
- id: cc.must
- kind: summary
- rests on: gq.liv, gq.hard, hl.islands, gq.vacuum

- Give general relativity and quantum field theory at low energies (← Gravity as an effective field theory), with Lorentz invariance to the accuracy observed (← Lorentz invariance holds at the Planck scale).
- Stay predictive at the Planck energy, and say what replaces the singularities (← Why this is harder than for the other forces).
- Count the states of a black hole: e^(A/4l_P²) of them (← Entropy of a black hole).
- Say what happens to information when a black hole evaporates. The evidence above points to the Page curve (← The Page curve from gravity).
- Describe a universe like ours: expanding, with a small positive vacuum energy (← Vacuum energy and gravity).

### No exact global symmetries
- id: cc.nosym
- kind: hypothesis
- tag: hypothesis: argued from black holes, proven within the duality; ← Evaporation
- rests on: bh.evap, sm.accidental, he.baryo, hl.scale

a charge with a field around it, like electric charge, can be read from outside a black hole. A charge without a field, like baryon number (← Conservation laws that are not imposed), cannot. Throw protons into a black hole and let it evaporate (← Evaporation): the radiation is thermal and on average carries no baryon number, so the number is not conserved. In quantum gravity, then, every exact symmetry is a gauge symmetry. The duality shows it directly: a global symmetry of the boundary theory appears inside as a gauge field (← The extra dimension is scale), and a global symmetry inside would be inconsistent ([source](https://arxiv.org/abs/1810.05338)). Consequence: baryon and lepton numbers are only approximate, and the proton should decay at some rate, as the origin of matter also requires (← Matter and antimatter).

A sharper conjecture of the same kind (the weak gravity conjecture, 2006): for every gauge force there is a particle that the force repels more strongly than gravity attracts it, so that charged black holes can decay. For two electrons the ratio of the two forces is 4 × 10⁴².

### Asymptotic safety
- id: cc.safe
- kind: hypothesis
- tag: hypothesis (Weinberg, 1979); ← Running couplings
- rests on: cc.must

the most economical possibility: nothing new. The strength of gravity at the energy E is the number g = GE²/ħc⁵, which grows with E (← Gravity as an effective field theory). If the growth stops at a finite value (← Running couplings), together with the couplings of the infinitely many other terms, the quantum field theory of the metric makes sense at all energies with only a few free parameters. Approximate calculations find such a fixed point; whether it exists exactly is not known. An objection: a field theory with a fixed point has, at high energies, an entropy that grows with the volume of a region, while black holes say that it grows with the area (← Entropy bound and holography). The reply is disputed.

### Loop quantum gravity
- id: cc.loops
- kind: hypothesis
- tag: hypothesis, from 1986; ← Angular momentum is quantized
- rests on: cc.must

the direct possibility: quantize the geometry of space itself, with no background and no new ingredients. The states are networks of lines that carry spins j, and the area of a surface is set by the lines that cross it, with a spectrum like that of angular momentum (← Angular momentum is quantized):

```math
A = 8\pi\gamma\,l_P^2\,\sum_i \sqrt{j_i\,(j_i + 1)}
```

where γ is a free constant. Space is then discrete at the Planck scale, the entropy of a horizon is proportional to its area, and in simple models of the universe a bounce replaces the initial singularity. Not shown: that smooth spacetime and Einstein's equations come out at large scales, and that the discreteness agrees with the observed Lorentz invariance.

### Supersymmetry
- id: cc.susy
- kind: hypothesis
- tag: hypothesis, 1971–1975: allowed by theory, not observed; ← Spin and statistics
- graph label: Supersymmetry: the last possible symmetry
- rests on: sm.open, qf.stat, gq.vacuum

the symmetries of spacetime (shifts, rotations and boosts) and the internal symmetries, which give the charges, cannot be joined into anything larger: in a relativistic quantum theory with interactions they stay side by side (the Coleman–Mandula theorem, 1967). There is one exception, and only one (1975): symmetries whose generators Q are spinors and obey anticommutation relations, as fermion fields do (← Spin and statistics). Q turns a boson into a fermion and a fermion into a boson, and two such transformations in a row make a shift in spacetime:

```math
\{Q_\alpha, Q_\beta^{\dagger}\} = 2\,\big(E\,\delta_{\alpha\beta} - c\,\vec p\cdot\vec\sigma_{\alpha\beta}\big) \quad\Longrightarrow\quad E = \tfrac14\sum_\alpha \{Q_\alpha, Q_\alpha^{\dagger}\} \ge 0
```

- **Partners.** Q commutes with the energy, the momentum and the charges, so every particle has a partner of the same mass and charges whose spin differs by ½. No such pairs exist among the known particles. If the symmetry is there, it is broken, as the electroweak symmetry is, and the partners are heavy.
- **Energy.** It is never negative, and a state that the symmetry leaves unchanged has exactly zero energy: the zero-point energies of bosons and fermions cancel. With the symmetry broken above the energies explored so far, the vacuum energy that remains is still almost 60 orders of magnitude too large (← Vacuum energy and gravity).
- **Why it is taken seriously.** It is the only extension of the symmetries of spacetime that the theorems allow. With partners near 10³ GeV it would shield the mass of the Higgs boson from high scales and make the three gauge couplings meet at one point, 2 × 10¹⁶ GeV (← What the model leaves open). The lightest partner could be the dark matter.
- **Status.** No partner has been found. Searches at the Large Hadron Collider exclude partners of quarks and gluons up to about 2 × 10³ GeV in the simplest cases ([source](https://arxiv.org/abs/2507.00296)), which strains the versions that would shield the Higgs mass without fine adjustment.

### Supergravity
- id: cc.sugra
- kind: consequence
- tag: ← Supersymmetry + General covariance; 1976
- graph label: Local supersymmetry is gravity
- rests on: cc.susy

make supersymmetry local, with a different transformation at each point, as was done with the phase (← Local symmetry requires a gauge field). Two supersymmetry transformations make a shift (← Supersymmetry), so the shifts become local as well, and a theory unchanged by shifts that differ from point to point has general covariance (← General covariance): it contains gravity. The gauge field of supersymmetry is the partner of the graviton, a particle of spin 3/2. Gravity is thus not added to supersymmetry: it is what local supersymmetry is. The supersymmetry transformation is a square root of a move in spacetime, as the Dirac operator is a square root of the Klein–Gordon operator (← Spin ½: the Dirac field).

Supersymmetry also cancels infinities. In the supergravity with the most supersymmetry none has appeared in the orders of ‘Loops’ calculated so far, and whether one appears later is not known ([source](https://arxiv.org/abs/1804.09311)). The same symmetry limits the dimension of spacetime to eleven.

### String theory
- id: cc.string
- kind: hypothesis
- tag: hypothesis, from 1974; ← Gravity is nearly unavoidable
- rests on: cc.must, cc.sugra

the indirect possibility: gravity is not put in. Replace point particles by strings of a tiny length. The different vibrations of a string are the different kinds of particles, and one of them is always a massless particle of spin 2, so the theory contains gravity whether one wants it or not (← Gravity is nearly unavoidable). Strings join and split smoothly, with no point at which the interaction happens, and the infinities of ‘Loops’ do not arise. At low energies the theory becomes a supergravity (← Supergravity).

- Achieved: a finite quantum theory of gravitons with no adjustable dimensionless constant; a count of the states of certain black holes that gives exactly A/4l_P² (Strominger and Vafa, 1996); the gauge/gravity duality, whose gravity side is a string theory.
- Not achieved: the theory needs ten dimensions of spacetime and supersymmetry (← Supersymmetry), and neither has been observed; it makes no definite prediction at energies within reach.

### Extra dimensions
- id: cc.kk
- kind: hypothesis
- tag: hypothesis (Kaluza, 1921; Klein, 1926); ← General covariance + Gauge symmetry
- graph label: Extra dimensions: gauge symmetry as geometry
- rests on: cc.string

if one more dimension of space is a circle of a small radius R, the metric of five dimensions looks from afar like the metric of four together with a vector field A_μ, made of the components g_{μ5}. A shift along the circle by an amount that depends on x^μ is a change of coordinates in five dimensions (← General covariance) and a gauge transformation of A_μ in four (← Gauge symmetry). Momentum along the circle is quantized, as angular momentum is, and acts as charge:

```math
p_5 = \frac{n\hbar}{R}, \qquad \alpha = \frac{4\,l_P^2}{R^2} \quad\Longrightarrow\quad R \approx 23\,l_P
```

So charge comes in whole units, and gauge symmetry is a part of general covariance. In this simplest form every charged particle would weigh about ħ/Rc, near the Planck mass, so the idea survives as a mechanism and not as this model. The six extra dimensions of string theory are hidden in the same way, and their shape decides which particles and forces appear at low energies.

### Many vacua
- id: cc.land
- kind: speculation
- tag: speculation; ← Vacuum energy and gravity + Growth of structure
- graph label: Many vacua and the cosmological constant
- rests on: cc.kk, if.growth

the extra dimensions seem to admit an enormous number of stable shapes, each a possible vacuum with its own particles, constants and vacuum energy (the ‘landscape’). If different regions of a far larger universe realize different vacua, some of what we call laws would be local accidents, and the question why the vacuum energy is so small (← Vacuum energy and gravity) would have an answer of another kind, called anthropic: structure, and with it observers, can form only where it is small (← Growth of structure). In 1987 this reasoning gave an upper limit for the vacuum energy, a few hundred times the present density of matter; the value measured in 1998 lies about two orders of magnitude below the limit. Status: neither the set of vacua nor a mechanism that populates it is established, and it is disputed whether such an explanation can be tested. It is also conjectured that string theory has no vacuum with a constant positive vacuum energy at all.

### What remains open
- id: ip.open
- kind: hypothesis
- graph label: Quantum gravity: open questions
- rests on: ip.suggest, cc.safe, cc.loops, cc.land, gq.gie

- The calculation of the Page curve gives the entropy of the radiation, not its state. How the information is encoded, and what an observer who falls in experiences, is not derived.
- The duality and what is built on it hold for a negative cosmological constant. Ours is positive, and no equivalent description of an expanding universe is known.
- What replaces the singularities inside black holes and at the beginning of the universe.
- What the fundamental degrees of freedom are. None of the candidates has experimental support, and they disagree on whether spacetime is fundamental.
- Why the vacuum energy is so small.
- Experiment. The Planck energy is 15 orders of magnitude above the energy of accelerators. The tests within reach are indirect: entanglement through gravity, Lorentz invariance, mergers of black holes, traces of the earliest universe.
