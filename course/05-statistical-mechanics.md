# Part V. Statistical mechanics

Entropy as missing information, temperature, the Boltzmann distribution, quantum gases and radiation.

## Entropy and information

Statistical mechanics describes a system of which only a few macroscopic quantities are known. Its central quantity, entropy, measures the information about the exact state that this description leaves out.

### Microstate and macrostate
- id: en.micro
- kind: definition
- tag: definition
- rests on: hp.phase, qp.basis

a microstate is the exact state of the system: a point of phase space, or one quantum state of a basis. A macrostate is what is actually tracked: a few quantities such as the energy, the volume and the number of particles. Very many microstates belong to one macrostate.

### Probabilities
- id: en.prob
- kind: definition
- tag: definition
- graph label: Probabilities of microstates
- rests on: en.micro, qc.mixed

incomplete knowledge is a probability pᵢ for each microstate i. In the classical case it is a density on phase space, in the quantum case a density matrix (← Mixed states).

### Entropy
- id: en.S
- kind: definition
- tag: definition
- rests on: en.prob, qc.S

the same expression as the entanglement entropy. For W equally likely microstates S = ln W. Entropy is the missing information: S/ln 2 is the number of yes-or-no questions needed to find the microstate. For independent systems W multiplies, so S adds.

```math
S = -\sum_i p_i \ln p_i = -\mathrm{Tr}\,\rho\ln\rho, \qquad p_i = \frac{1}{W}: \quad S = \ln W
```

### Units
- id: en.units
- kind: definition
- tag: convention
- graph label: Units of entropy and temperature
- rests on: en.S

S is a pure number, and temperature is measured in units of energy. The conventional entropy is k_B S and the conventional temperature is T/k_B, where k_B = 1.38 × 10⁻²³ J/K only converts kelvins to joules.

### Counting microstates
- id: en.count
- kind: consequence
- tag: ← Counting states; identical particles
- rests on: en.S, pl.count, qp.ident

quantum mechanics makes W finite and definite: one state per 2πħ of phase-space area for each coordinate. For N identical particles, states that differ only by a permutation are one state, so the count is divided by N!.

```math
W = \frac{1}{N!}\,\frac{\text{phase-space volume}}{(2\pi\hbar)^{3N}}
```

### Exact evolution conserves entropy
- id: en.exact
- kind: consequence
- tag: ← Liouville's theorem; unitarity
- rests on: en.S, hc.liouville, qd.unitary!, qc.mixed

the law moves the occupied region of phase space without changing its volume, and ρ → UρU† does not change the eigenvalues of ρ. So the entropy of an isolated system, computed from its exact state, never changes. This is conservation of information.

### The second law
- id: en.second
- kind: consequence
- tag: ← the above + chaos + limited resolution
- rests on: en.exact, sl.chaos, qc.S, qc.decoh, tv.rev

the occupied region keeps its volume, but chaos stretches it into thin filaments that reach everywhere in the allowed part of phase space. An observer who tracks only macroscopic quantities cannot follow the filaments and has to count all the microstates compatible with what he sees. This coarse-grained entropy grows. In quantum terms, a subsystem becomes entangled with the rest, and its own density matrix becomes more mixed (← Entanglement entropy; Decoherence). Information is not destroyed: it moves into correlations too fine to follow.

```math
\frac{dS_{\text{coarse}}}{dt} \ge 0
```

- The law is statistical. A fluctuation that lowers the entropy by ΔS has a probability of order e^(−ΔS): negligible for a macroscopic body, whose entropy is of order 10²³.
- The laws of motion do not distinguish the past from the future (← Reversal of motion). The direction of time comes from the initial condition: the universe began in a state of very low entropy (Part VIII).

### Equilibrium
- id: en.equil
- kind: definition
- tag: definition; ← the second law
- rests on: en.second, sl.conserved

the macrostate with the largest entropy that the conserved quantities allow. It contains almost all the microstates, so the system reaches it and stays there, apart from small fluctuations. Of the initial conditions only the conserved quantities remain visible (← Chaos: conserved quantities are the part of the future that it cannot take).

### Equal probabilities
- id: en.equal
- kind: postulate
- tag: postulate
- rests on: en.equil, hc.liouville

in equilibrium an isolated system is found with equal probability in each of its accessible microstates. A uniform distribution over the states of one energy is not changed by the motion (← Liouville's theorem), and chaos leads to it. For one coordinate these states are the strip between two level lines of H. The motion carries the strip along itself and keeps its areas, so equal areas of it are crossed in equal times: the probability of a piece of the orbit is the fraction of the period spent on it.

## Temperature and the Boltzmann distribution

Temperature is the energy it costs to add one unit of entropy. A system in contact with a large one at temperature T occupies its states with probabilities proportional to e^(−E/T).

### Temperature
- id: te.T
- kind: definition
- tag: definition
- rests on: en.S, en.units

```math
\frac{1}{T} = \frac{\partial S}{\partial E}
```

### Thermal equilibrium
- id: te.eq
- kind: consequence
- tag: ← the second law: two systems that exchange energy maximize S₁(E₁) + S₂(E − E₁)
- rests on: te.T, en.second

in equilibrium their temperatures are equal. Before that, energy flows from the higher temperature to the lower, the direction in which the total entropy grows.

```math
dS = \Big(\frac{1}{T_1} - \frac{1}{T_2}\Big)\,dE_1 \ge 0
```

### Boltzmann distribution
- id: te.boltz
- kind: consequence
- tag: ← equal probabilities for a small system together with a large reservoir, total energy E
- rests on: te.T, en.equal

the probability of a state i of the small system is proportional to the number of states left to the reservoir, e^(S_res(E − Eᵢ)), and S_res(E − Eᵢ) ≈ S_res(E) − Eᵢ/T.

```math
p_i = \frac{e^{-E_i/T}}{Z}, \qquad Z = \sum_i e^{-E_i/T}
```

### Partition function
- id: te.Z
- kind: consequence
- tag: ← Boltzmann distribution
- rests on: te.boltz

all thermodynamic quantities follow from Z as a function of β = 1/T. F is the free energy. The relative fluctuations of the energy of N particles are of order 1/√N, which is why thermodynamics looks deterministic.

```math
\langle E\rangle = -\frac{\partial\ln Z}{\partial\beta}, \qquad \langle E^2\rangle - \langle E\rangle^2 = \frac{\partial^2\ln Z}{\partial\beta^2}, \qquad S = \ln Z + \frac{\langle E\rangle}{T}, \qquad F = -T\ln Z = \langle E\rangle - TS
```

### Thermal state in quantum mechanics
- id: te.quantum
- kind: consequence
- tag: ← Boltzmann distribution in the basis of energy eigenstates
- rests on: te.boltz, qc.mixed, qd.U

the density matrix is e^(−H/T)/Z. It is the evolution operator e^(−iHt/ħ) taken at the imaginary time t = −iħ/T: a thermal state is periodic in imaginary time with the period ħ/T. This link returns in the temperature of a black hole (Part IX).

```math
\rho = \frac{e^{-H/T}}{Z}, \qquad Z = \mathrm{Tr}\,e^{-H/T}
```

### Heat and work
- id: te.work
- kind: consequence
- tag: ← ⟨E⟩ = Σ pᵢEᵢ
- rests on: te.boltz

the energy changes in two ways. Heat changes the probabilities at fixed levels and carries entropy. Work moves the levels at fixed probabilities, by changing the volume or another parameter. P = −∂E/∂V is the pressure, and μ, the chemical potential, is the energy needed to add one particle. Energy conservation in this form is the first law of thermodynamics.

```math
dE = T\,dS - P\,dV + \mu\,dN
```

### Equipartition and its failure
- id: te.equi
- kind: consequence
- tag: ← Boltzmann distribution, classical, H quadratic
- rests on: te.Z, ho.levels

every quadratic term in H has the average energy T/2. An ideal gas of N atoms has E = (3/2)NT and PV = NT. For a quantum oscillator this holds only when T ≫ ħω. When T ≪ ħω the oscillator stays in its ground state and takes no part in the heat: it is frozen.

```math
\langle E\rangle_{\text{osc}} = \frac{\hbar\omega}{2} + \frac{\hbar\omega}{e^{\hbar\omega/T} - 1} \;\longrightarrow\; \begin{cases} T, & T \gg \hbar\omega \\ \hbar\omega/2, & T \ll \hbar\omega \end{cases}
```

### Erasing information costs energy
- id: te.landauer
- kind: consequence
- tag: ← the second law; Landauer's principle
- rests on: en.second, te.T, sl.info!

to erase one bit, the two possible states of a memory must be merged into one. The exact law cannot merge states, so the entropy ln 2 has to go to the environment, as heat of at least T ln 2. Information is physical: a demon that sorts fast and slow molecules gains nothing, because his record of them has to be erased.

```math
Q \ge T\ln 2 \quad \text{per erased bit}
```

### Order and symmetry breaking
- id: te.order
- kind: consequence
- tag: ← F = E − TS
- rests on: te.Z, cf.ssb

equilibrium at a fixed temperature minimizes F. At high T entropy wins, and the state is disordered and symmetric. At low T energy wins, and the system can settle in one of several ordered states, as a magnet chooses a direction (← Spontaneous symmetry breaking). The change between the two is a phase transition.

## Quantum gases and radiation

For identical particles the states to count are occupation numbers, and the count is different for bosons and fermions. Applied to the electromagnetic field, it gives the spectrum of thermal radiation.

### Occupation numbers
- id: qg.occ
- kind: consequence
- tag: ← identical particles; Many oscillators
- rests on: qp.ident, ho.many

a state of a gas of identical particles is the list of the numbers n_k of particles in each one-particle state k. For bosons n_k = 0, 1, 2, …; for fermions n_k = 0 or 1.

### Exchange of particles
- id: qg.mu
- kind: consequence
- tag: ← the argument for the Boltzmann distribution, with a reservoir that also supplies particles
- rests on: te.boltz, te.work

a state with N particles and energy E has a probability proportional to e^(−(E − μN)/T).

### Bose–Einstein and Fermi–Dirac distributions
- id: qg.dist
- kind: consequence
- tag: ← the above, applied to one state with energy ε
- rests on: qg.occ, qg.mu

the average occupation. The upper sign is for bosons, the lower for fermions.

```math
\langle n\rangle = \frac{1}{e^{(\varepsilon - \mu)/T} \mp 1}
```

- When ⟨n⟩ ≪ 1 both become the Boltzmann factor e^(−(ε − μ)/T): a classical gas. This holds when the thermal wavelength 2πħ/√(2πmT) is small compared with the distance between particles.
- Fermions at T → 0 fill all states up to the Fermi energy, one per state. Such a gas has pressure even at zero temperature; it holds up white dwarfs and neutron stars against gravity.
- Bosons can gather in one state in any number: laser light, and condensation at low temperature.

### Thermal radiation
- id: qg.planck
- kind: consequence
- tag: ← Bose–Einstein distribution for photons; Counting states
- rests on: qg.dist, pl.count, ho.many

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

### Why ħ had to appear
- id: qg.hbar
- kind: consequence
- tag: ← equipartition and its failure
- rests on: qg.planck, te.equi

classically every mode would have the energy T, and the infinitely many modes of the field would hold an infinite energy. Quantization freezes the modes with ħω ≫ T. Planck's constant entered physics through this formula.

### Any relativistic gas
- id: qg.rel
- kind: consequence
- tag: ← the same counting for particles with T ≫ mc²
- rests on: qg.totals, sr.p4

each bosonic state has half the energy density of photons, which have two polarizations, and each fermionic state has 7/8 of that. With g = (number of boson states) + 7/8 (number of fermion states):

```math
u = g\,\frac{\pi^2}{30}\,\frac{T^4}{(\hbar c)^3}
```
