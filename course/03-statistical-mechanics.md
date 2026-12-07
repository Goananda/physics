# Part III. Statistical mechanics

Entropy as missing information, the second law, temperature and the Boltzmann distribution.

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
- rests on: en.prob, qc.S, pl.count

the same expression as the entanglement entropy. For W equally likely microstates S = ln W, and W is a definite number: one state for every 2πħ of phase-space area of each coordinate (← Counting states). Entropy is the missing information: S/ln 2 is the number of yes-or-no questions needed to find the microstate. For independent systems W multiplies, so S adds.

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
- The laws of motion do not distinguish the past from the future (← Reversal of motion). The growth has a direction because the initial state had low entropy.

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

### Oscillator at a temperature
- id: te.equi
- kind: consequence
- tag: ← Partition function for the levels ħω(n + ½)
- rests on: te.Z, ho.levels

the sum over the levels is a geometric series. It gives the average number of quanta and the average energy.

```math
Z = \frac{e^{-\hbar\omega/2T}}{1 - e^{-\hbar\omega/T}}, \qquad \langle n\rangle = \frac{1}{e^{\hbar\omega/T} - 1}, \qquad \langle E\rangle = \hbar\omega\,\Big(\langle n\rangle + \frac12\Big) \;\longrightarrow\; \begin{cases} T, & T \gg \hbar\omega \\ \hbar\omega/2, & T \ll \hbar\omega \end{cases}
```

- When T ≫ ħω the oscillator holds the energy T, as in classical mechanics, where every quadratic term of H has the average energy T/2.
- When T ≪ ħω it stays in its ground state and takes no part in the heat: it is frozen.

### Thermal state in quantum mechanics
- id: te.quantum
- kind: consequence
- tag: ← Boltzmann distribution in the basis of energy eigenstates
- rests on: te.boltz, qc.mixed, qd.U

the density matrix is e^(−H/T)/Z. It is the evolution operator e^(−iHt/ħ) taken at the imaginary time t = −iħ/T: a thermal state is periodic in imaginary time with the period ħ/T.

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

### Exchange of particles
- id: qg.mu
- kind: consequence
- tag: ← the argument for the Boltzmann distribution, with a reservoir that also supplies particles
- rests on: te.boltz, te.work

a state with N particles and energy E has a probability proportional to e^(−(E − μN)/T).
