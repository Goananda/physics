# Part VII. Cosmology

The expanding universe, fields at a temperature, the hot early history, dark matter and dark energy, inflation and the origin of structure.

## The expanding universe

On the largest scales the universe looks the same everywhere and in every direction. With this symmetry Einstein's equations reduce to two equations for one function, the scale factor a(t), and their solutions are not static: space expands.

### Cosmological principle
- id: ex.principle
- kind: postulate
- tag: postulate, supported by observation
- rests on: gg.metric

averaged over scales above a few hundred million light-years, the universe is homogeneous and isotropic. The microwave radiation that fills it is the same in all directions to one part in 10⁵.

### Metric of a uniform universe
- id: ex.metric
- kind: consequence
- tag: ← the symmetry
- rests on: ex.principle, sr.proper

the only freedom left is a scale factor a(t) and the curvature of space, k = +1 (a 3-sphere), 0 (flat) or −1 (hyperbolic). Galaxies sit at fixed coordinates, and the distance between any two of them grows in proportion to a(t). The coordinate t is the proper time of observers who move with the matter.

```math
ds^2 = -c^2dt^2 + a^2(t)\Big[\frac{dr^2}{1 - kr^2} + r^2\big(d\theta^2 + \sin^2\theta\,d\varphi^2\big)\Big]
```

### Hubble's law
- id: ex.hubble
- kind: consequence
- tag: ← the metric: every distance is d = a(t) × const
- rests on: ex.metric

each observer sees the others receding with a velocity proportional to the distance. H is the Hubble parameter; today H₀ ≈ 70 km/s per megaparsec, and 1/H₀ ≈ 14 billion years. It is space that grows, not a motion through space: at large d the rate exceeds c, and still no signal overtakes light.

```math
\dot d = H\,d, \qquad H = \frac{\dot a}{a}
```

### Redshift
- id: ex.redshift
- kind: consequence
- tag: ← light follows ds² = 0 in this metric
- rests on: ex.metric, gg.geodesic

the wavelength of light grows in proportion to a. Light emitted when the universe was 1 + z times smaller arrives with a wavelength 1 + z times longer. The momentum of any free particle falls as 1/a in the same way.

```math
1 + z = \frac{\lambda_{\text{observed}}}{\lambda_{\text{emitted}}} = \frac{a(t_0)}{a(t)}
```

### Friedmann equations
- id: ex.friedmann
- kind: consequence
- tag: ← Einstein's equations with this metric; matter is a uniform fluid with mass density ρ and pressure p
- rests on: ex.metric, ge.eq, ge.lambda

the first gives the rate of expansion, the second its acceleration. Pressure gravitates together with energy: the source is ρ + 3p/c². The cosmological constant is included in ρ and p as the energy of the vacuum (← Cosmological constant).

```math
H^2 = \frac{8\pi G}{3}\,\rho - \frac{kc^2}{a^2}, \qquad \frac{\ddot a}{a} = -\frac{4\pi G}{3}\Big(\rho + \frac{3p}{c^2}\Big)
```

The first equation has a Newtonian reading: it is the conservation of energy, ½ȧ² − GM/a = const, for a shell around a ball of mass M = (4π/3)ρa³.

### Energy conservation
- id: ex.energy
- kind: consequence
- tag: ← ∇_μT^μν = 0; it also follows from the two equations
- graph label: Energy conservation in an expanding universe
- rests on: ex.friedmann, ge.cons

the energy in a volume that expands with the matter changes by the work of the pressure, dE = −p dV. For p = wρc² with a constant w:

```math
\dot\rho = -3H\Big(\rho + \frac{p}{c^2}\Big) \quad\Longrightarrow\quad \rho \propto a^{-3(1 + w)}
```

### Three kinds of content
- id: ex.kinds
- kind: consequence
- tag: ← energy conservation + the first Friedmann equation with k = 0
- rests on: ex.energy, ex.redshift, ge.lambda

| Content | w | Density | Expansion while it dominates |
| --- | --- | --- | --- |
| Matter (slow particles) | 0 | ρ ∝ a⁻³ | a ∝ t^(2/3), slowing down |
| Radiation (photons, fast particles) | 1/3 | ρ ∝ a⁻⁴ | a ∝ t^(1/2), slowing down |
| Vacuum energy | −1 | constant | a ∝ e^(Ht), speeding up |

Radiation loses one more factor of a because each photon is redshifted. So radiation dominated first, then matter, and at last vacuum energy, whose density does not fall. The expansion speeds up whenever p < −ρc²/3.

### Critical density
- id: ex.critical
- kind: consequence
- tag: ← the first Friedmann equation
- rests on: ex.friedmann

space is flat exactly when the density equals ρ_c. Ω is the density in units of ρ_c, and its deviation from 1 measures the curvature.

```math
\rho_c = \frac{3H^2}{8\pi G}, \qquad \Omega = \frac{\rho}{\rho_c}, \qquad \Omega - 1 = \frac{kc^2}{a^2H^2}
```

Today ρ_c ≈ 9 × 10⁻²⁷ kg/m³, about five proton masses per cubic metre. Measured: Ω = 1 to within half a percent, so space is flat. The content today is about 69% vacuum energy (dark energy), 26% dark matter, 5% ordinary matter and 0.01% radiation.

### Age and horizons
- id: ex.age
- kind: consequence
- tag: ← integrating dt = da/(aH)
- rests on: ex.kinds, ex.critical, sr.causal

the age of the universe is 13.8 billion years. Light has had a finite time to travel, so we see a finite region, the observable universe. Its present radius is about 46 billion light-years, more than 13.8, because space expanded while the light was on its way. In an accelerating universe there is also an event horizon: light emitted today from beyond about 17 billion light-years will never reach us.

### The beginning
- id: ex.bang
- kind: consequence
- tag: ← the solutions: a → 0 at a finite time in the past
- graph label: The beginning: the Big Bang
- rests on: ex.kinds, ex.age

density and temperature grow without limit, and the theory predicts its own failure. The "Big Bang" is this hot, dense early state. It happened everywhere, not at one point of space.

## Fields at a temperature

At a temperature T every mode of a field holds a thermal number of quanta. This gives the spectrum of thermal radiation and the energy density of any hot gas of fast particles. A field whose potential breaks a symmetry regains the symmetry when it is hot enough.

### Bose–Einstein and Fermi–Dirac distributions
- id: qg.dist
- kind: consequence
- tag: ← Exchange of particles, applied to one mode of energy ε
- rests on: qg.mu, te.equi, qc.pauli

the average number of quanta in the mode. A mode of a boson field holds any number of them, as an oscillator does (← Oscillator at a temperature); a mode of a fermion field holds none or one (← Pauli exclusion). The upper sign is for bosons, the lower for fermions. μ can differ from zero only when the number of particles, or a charge that they carry, is conserved.

```math
\langle n\rangle = \frac{1}{e^{(\varepsilon - \mu)/T} \mp 1}
```

When ⟨n⟩ ≪ 1 both become the Boltzmann factor e^(−(ε − μ)/T).

### Thermal radiation
- id: qg.planck
- kind: consequence
- tag: ← Bose–Einstein distribution for photons; Counting states
- rests on: qg.dist, pl.count, ec.dof

photons are freely created and absorbed, so μ = 0. A volume V has V d³k/(2π)³ modes for each of the two polarizations, with ε = ħω = ħc|k|. The energy per unit volume and unit frequency is the Planck spectrum; its maximum is at ħω ≈ 2.8 T.

```math
u(\omega)\,d\omega = \frac{\hbar\,\omega^3}{\pi^2c^3}\,\frac{d\omega}{e^{\hbar\omega/T} - 1}
```

### Totals for radiation
- id: qg.totals
- kind: consequence
- tag: ← integrating the Planck spectrum
- rests on: qg.planck

the energy density u, the pressure P, the entropy density s and the number density n of photons depend only on the temperature. A black surface emits the energy flux uc/4.

```math
u = \frac{\pi^2}{15}\,\frac{T^4}{(\hbar c)^3}, \qquad P = \frac{u}{3}, \qquad s = \frac{4u}{3T}, \qquad n = \frac{2\,\zeta(3)}{\pi^2}\,\frac{T^3}{(\hbar c)^3} \approx 0.24\,\frac{T^3}{(\hbar c)^3}
```

### Any relativistic gas
- id: qg.rel
- kind: consequence
- tag: ← the same counting for particles with T ≫ mc²
- rests on: qg.totals, sr.p4

each bosonic state has half the energy density of photons, which have two polarizations, and each fermionic state has 7/8 of that. With g = (number of boson states) + 7/8 (number of fermion states):

```math
u = g\,\frac{\pi^2}{30}\,\frac{T^4}{(\hbar c)^3}
```

### Order and symmetry breaking
- id: te.order
- kind: consequence
- tag: ← F = E − TS
- rests on: te.Z, cf.ssb

equilibrium at a fixed temperature minimizes F. At high T entropy wins, and the state is disordered and symmetric. At low T energy wins, and a field with a symmetry-breaking potential settles at one point of its valley (← Spontaneous symmetry breaking). The change between the two is a phase transition.

## The hot early universe

Run backward, the expansion heats the universe. Its early history is that of a hot gas in equilibrium that cools as space grows, and what we observe today are the relics left behind as one reaction after another stopped.

### Temperature falls as 1/a
- id: he.T
- kind: consequence
- tag: ← Redshift + Thermal radiation
- rests on: ex.redshift, qg.planck, qg.rel, ex.friedmann, ex.kinds

thermal radiation stays thermal as it is redshifted, with T ∝ 1/a. So the early universe was filled with radiation in equilibrium and is described by one number, T. In the radiation era the first Friedmann equation, with the energy density of a relativistic gas, gives the clock, to within a factor of a few:

```math
t \approx 1\ \text{s} \times \Big(\frac{1\ \text{MeV}}{T}\Big)^2
```

### Freeze-out
- id: he.freeze
- kind: consequence
- tag: ← expansion against the rate of reactions
- rests on: he.T, ex.hubble, en.equil, te.eq, in.measured

a kind of particle stays in equilibrium while its reactions are faster than the expansion. When their rate falls below H, the reactions stop and the abundance of the particle is frozen. Each relic we observe marks such a moment.

### History
- id: he.history
- kind: summary
- tag: ← the above + the Standard Model + nuclear and atomic physics
- graph label: Thermal history
- rests on: he.freeze, sm.ewsb, gt.qcd, ch.atom, ex.kinds, te.order, sm.weak

| Time | Temperature | Event |
| --- | --- | --- |
| 10⁻¹¹ s | 100 GeV | the Higgs field takes its value; particles get their masses |
| 10⁻⁵ s | 150 MeV | quarks and gluons are confined into protons and neutrons |
| 1 s | 1 MeV | neutrinos stop interacting; the ratio of neutrons to protons freezes |
| 3 minutes | 0.1 MeV | light nuclei form |
| 50 000 years | 0.8 eV | matter begins to dominate over radiation (z ≈ 3400) |
| 380 000 years | 0.26 eV = 3000 K | atoms form and the universe becomes transparent (z ≈ 1090) |
| 10⁸ years |  | the first stars and galaxies |
| 8 billion years |  | vacuum energy takes over and the expansion begins to speed up |
| 13.8 billion years | 2.725 K | today |

### Cosmic microwave background
- id: he.cmb
- kind: experiment
- tag: experiment; ← atoms form at 3000 K
- rests on: he.history, qg.planck, ex.critical

before that moment light was scattered by free electrons; since then it travels freely. We see it today redshifted 1090 times, as thermal radiation at 2.725 K with 411 photons per cm³. Its spectrum is the most exact thermal spectrum ever measured, and it is uniform to one part in 10⁵. The small variations are a picture of the universe at 380 000 years, the seeds of all later structure. Their pattern, sound waves of the hot gas frozen at that moment, measures the geometry of space and the amounts of ordinary and dark matter.

### Light elements
- id: he.bbn
- kind: experiment
- tag: experiment; ← nuclear reactions in an expanding gas
- rests on: he.history, he.freeze

when the reactions freeze there is about one neutron for seven protons, and almost all neutrons end up in helium. So ordinary matter started as about 75% hydrogen and 25% helium by mass, with traces of deuterium and lithium, as observed in the oldest gas. The amount of deuterium fixes the density of ordinary matter, in agreement with the microwave background. This tests the theory back to the first second. Heavier elements were made later, in stars.

```math
\frac{n_{\text{baryons}}}{n_{\text{photons}}} \approx 6\times10^{-10}
```

### Matter and antimatter
- id: he.baryo
- kind: experiment
- tag: experiment; open
- rests on: he.bbn, sm.mixing, sm.accidental, qf.anti

this number is what was left of matter after its annihilation with antimatter: an early excess of about one particle in a billion. The excess had to be generated. That requires three things: baryon number is not conserved, C and CP are violated, and equilibrium is lost for a time. The Standard Model has all three, but too weakly.

## Dark matter and dark energy

Ordinary matter is about a twentieth of what gravitates in the universe. The rest is known only through its gravity: matter that does not interact with light, and an energy of empty space.

### Dark matter
- id: he.dm
- kind: experiment
- tag: experiment; open
- rests on: he.cmb, sm.open

galaxies rotate too fast, clusters of galaxies bend light too strongly, and structure formed too early for the visible matter alone. All of this is explained by matter that gravitates but does not interact with light, slow-moving and five times more abundant than ordinary matter. No particle of the Standard Model can play this role. Several hypothetical particles could, and none has been confirmed in the laboratory. In September 2026 the LZ experiment reported one event that known backgrounds do not easily explain, at 2.6 standard deviations, far short of a discovery ([source](https://www.bnl.gov/newsroom/news.php?a=123133)).

### Dark energy
- id: he.de
- kind: experiment
- tag: experiment; open
- rests on: ex.kinds, he.cmb, ge.lambda, qf.vacuum

distant supernovae, the microwave background and the distribution of galaxies show that the expansion is speeding up. What drives it behaves like vacuum energy, w ≈ −1, with the density

```math
\rho_\Lambda c^2 \approx 5\times10^{-10}\ \text{J/m}^3 \approx (2.2\ \text{meV})^4 \quad (\hbar = c = 1)
```

A constant vacuum energy fits the data. Since 2024 the DESI survey of galaxies, combined with other data, has shown hints that dark energy weakens with time; they are not established ([source](https://news.osu.edu/new-desi-results-strengthen-hints-that-dark-energy-may-evolve)). Estimates of the vacuum energy of quantum fields exceed the observed value by many orders of magnitude.

### The standard model of cosmology
- id: he.lcdm
- kind: summary
- tag: ← all of the above
- rests on: he.dm, he.de, he.bbn, ex.hubble

general relativity, flat space, vacuum energy, cold dark matter and the Standard Model of particles, with six measured parameters, fit the microwave background, the light elements and the distribution of galaxies. One discrepancy persists. The expansion rate measured directly from distances to galaxies, H₀ = 73.5 ± 0.8 km/s per megaparsec, is higher than the 67–68 inferred from the microwave background within this model, by more than 5 standard deviations ([source](https://icc.ub.edu/news/a-global-collaboration-reaches-1-precision-local-expansion-rate-universe)).

## Inflation and the origin of structure

The hot universe started out almost perfectly uniform and flat, with tiny ripples of a definite kind. A period of accelerated expansion before the hot era explains all three and derives the ripples from quantum fluctuations. It is a hypothesis with strong but indirect support.

### Horizon problem
- id: if.horizon
- kind: consequence
- tag: ← Age and horizons
- rests on: ex.age, he.cmb

when the microwave background was released, light had travelled only a distance that now spans about 1° on the sky. Regions farther apart had never been in contact, yet they have the same temperature to one part in 10⁵.

### Flatness problem
- id: if.flat
- kind: consequence
- tag: ← Critical density
- rests on: ex.critical, ex.kinds

in the radiation and matter eras ȧ = aH decreases, so Ω − 1 grows. For Ω to be within a percent of 1 today, it had to equal 1 to about 16 decimal places at the age of one second.

### Inflation
- id: if.inflation
- kind: hypothesis
- tag: hypothesis
- rests on: if.horizon, if.flat, cf.scalar, ex.friedmann, ex.kinds

before the hot era the energy of the universe was the potential energy V of a slowly changing scalar field φ. Such energy acts like vacuum energy, p ≈ −ρc², and space grows almost exponentially. With ħ = c = 1:

```math
\ddot\phi + 3H\dot\phi + V'(\phi) = 0, \qquad H^2 \approx \frac{8\pi G}{3}\,V(\phi), \qquad a \propto e^{Ht}
```

- Flatness: ȧ grows, so Ω − 1 = k/ȧ² is driven to zero.
- Horizon: everything we see grew from a patch small enough to have been in contact.
- Growth by a factor of at least e⁶⁰ ≈ 10²⁶ is needed.
- Inflation ends when φ reaches the minimum of V. Its energy turns into hot particles: this is the start of the hot Big Bang.

### Quantum fluctuations become structure
- id: if.fluct
- kind: consequence
- tag: ← Vacuum: the zero-point motion of every mode; inflation
- rests on: if.inflation, qf.vacuum, he.cmb

each Fourier mode of φ and of the metric starts in its ground state. The expansion stretches its wavelength. Once the wavelength exceeds the distance 1/H, the mode stops oscillating, and its amplitude is frozen as a real difference of density from place to place. H is almost constant during inflation, so all modes freeze with almost the same amplitude.

```math
\delta\phi \approx \frac{H}{2\pi}, \qquad \mathcal{P}(k) \propto k^{\,n_s - 1}, \qquad n_s \approx 0.97, \qquad \frac{\delta\rho}{\rho} \sim 10^{-5}
```

The predicted fluctuations are nearly equal on all scales, with n_s slightly below 1 because H slowly falls. They are random with a Gaussian distribution and the same for all kinds of matter. All of this is observed in the microwave background.

### Gravitational waves from inflation
- id: if.gw
- kind: hypothesis
- tag: prediction, not yet observed
- rests on: if.fluct, ge.waves

the two polarizations of h_μν fluctuate in the same way, with an amplitude set by H alone. Detecting them would give the energy scale of inflation. So far there is only an upper limit: their power is below about 4% of that of the density fluctuations.

### Growth of structure
- id: if.growth
- kind: consequence
- tag: ← gravity attracts
- rests on: if.fluct, he.dm, ex.kinds
- status: established

a region slightly denser than average pulls in more matter. In the matter era the contrast δρ/ρ grows in proportion to a, from 10⁻⁵ to order 1, and then regions collapse into galaxies and clusters. Dark matter gathers first, since the pressure of radiation does not hold it back; ordinary matter falls into its clumps later. Galaxies are quantum fluctuations, stretched by inflation and amplified by gravity.

### Entropy and the arrow of time
- id: if.arrow
- kind: consequence
- tag: ← the second law
- rests on: en.second, if.growth

the early universe was hot and in thermal equilibrium, and still its entropy was very low. For gravitating matter the uniform state is the unlikely one: clumping increases entropy. The radiation in the observable universe has an entropy of about 10⁹⁰, far below the largest entropy that its content could have. Why the universe started so smooth is the open question behind the second law.

### Open
- id: if.open
- kind: hypothesis
- graph label: Inflation: open questions
- rests on: if.inflation, if.gw

what the field φ is, at what energy inflation took place, what came before it, and whether something else could explain the same observations.
