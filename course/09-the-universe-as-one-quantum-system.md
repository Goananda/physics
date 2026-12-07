# Part IX. The universe as one quantum system

Quantum mechanics applied to everything there is, with nothing outside: no collapse, no given parts, no external time. Interpretation, hypothesis and speculation; the status of each idea is marked.

## No collapse: the Everett reading

From Part II on, a measurement has been made by an apparatus outside the system. The universe has no outside. This section drops the measurement postulate; the next two drop the given division into parts and the external time. At each step less is assumed and more has to be explained.

### The measurement problem
- id: ev.problem
- kind: summary
- tag: ← Measurement + Decoherence
- rests on: qc.decoh, qp.meas

the postulates give the state two laws: unitary evolution between measurements (← Evolution) and collapse at a measurement (← Measurement). They do not say which processes are measurements. Described as a quantum system, an apparatus only becomes entangled with what it measures (← Measurement is entanglement), and decoherence explains why the outcomes then no longer interfere (← Decoherence). But the state that results still contains all the outcomes, and nothing in the unitary law selects one. For the universe as a whole the collapse postulate cannot even be stated: there is nothing outside to make the measurement.

### Ways out that change the theory
- id: ev.alt
- kind: hypothesis
- tag: hypotheses
- rests on: ev.problem, pl.current, ts.bell, gq.gie

- **Real collapse.** The unitary law is modified so that superpositions of large bodies decay by themselves, in one proposal through gravity (Diósi, Penrose). This is a different theory with different predictions: a faint heating of matter and a limit to interference. Interference has been seen for clusters of 7,000 atoms ([source](https://www.nature.com/articles/s41586-025-09917-9)), the simplest gravitational version is excluded because the radiation it predicts is absent ([source](https://www.nature.com/articles/s41567-020-1008-4)), and entanglement through gravity, if observed, would rule out the gravitational versions that remain (← Entanglement through gravity; [source](https://doi.org/10.5802/crphys.270)).
- **Hidden variables** (the pilot wave of de Broglie and Bohm). Besides the wave function, particles have actual positions, which it guides with the velocity j/|ψ|² (← Probability current). The wave function never collapses; the positions mark one of its terms as the real one. The predictions are those of quantum mechanics, and the guidance is non-local, as it has to be (← Bell's theorem). There is no agreed extension to relativistic fields.
- **The state as knowledge.** The state describes what an observer may expect, not the world. Then quantum mechanics is silent about what exists, and it cannot be applied to the universe as a whole.

Only the first differs from quantum mechanics in what it predicts. The remaining way keeps the theory and drops a postulate.

### Everett's reading
- id: ev.everett
- kind: hypothesis
- tag: hypothesis: an interpretation (Everett, 1957), also called ‘many worlds’
- graph label: Everett: the state never collapses
- rests on: ev.problem

take the unitary law as exact and complete, for the universe as a whole, and drop the collapse postulate. A measurement is then an ordinary interaction. System, apparatus, observer and surroundings become entangled, and the state becomes a sum of terms, one for each outcome, each with an observer who has seen that outcome:

```math
\Big(\sum_k c_k\,|k\rangle\Big)\,|\text{ready}\rangle \;\to\; \sum_k c_k\,|k\rangle\,|\text{apparatus shows } k\rangle\,|\text{observer has seen } k\rangle
```

All the terms continue to exist. Collapse is how the change of the state looks from inside one of them. Nothing is added to quantum mechanics and one postulate is removed; the price is that the single world of experience is one term among many. For every experiment done so far the predictions are the same as with collapse, so this is a reading of the theory and not a different theory.

### Branches
- id: ev.branch
- kind: consequence
- tag: ← Everett's reading + Decoherence
- rests on: ev.everett, pl.classical, en.second

the terms are called branches, or worlds. They are not put in by hand. A state can be written as a sum in endlessly many ways, and the division that matters is the one that decoherence keeps stable: each term holds records of its own past and no longer interferes with the others (← Decoherence). Which division that is follows from the Hamiltonian. Interactions are local in space, so the surroundings keep recording where things are, and the stable terms are those in which large bodies have nearly definite positions and follow classical paths (← Classical limit). Branches are approximate, like waves on a sea: they are patterns in the state, not parts of the theory, and their number is not defined. They keep dividing and practically never rejoin, for the reason that entropy grows (← The second law).

### Probability without a postulate?
- id: ev.born
- kind: hypothesis
- tag: open question; ← Probabilities (Born rule)
- rests on: ev.branch, qc.nosig

if every outcome occurs, what does it mean that outcome k has the probability |c_k|², and why this rule? One part is settled: no other rule is possible. Any way of giving probabilities to the results of all measurements that depends on the state alone is the Born rule (Gleason's theorem, 1957, for three or more dimensions). There is also an argument from entanglement alone (Zurek's ‘envariance’). In the state

```math
\frac{1}{\sqrt2}\,\big(|a\rangle|A\rangle + |b\rangle|B\rangle\big)
```

exchanging a and b in the system can be undone by exchanging A and B in the surroundings, and nothing done to the surroundings changes what can be observed in the system (← No signalling). So the state of the system alone does not distinguish a from b, and their probabilities are equal; unequal amplitudes reduce to this case when terms are divided into equal smaller ones ([source](https://arxiv.org/abs/quant-ph/0405161)). Not settled: whether such arguments explain why an observer inside one branch should expect the frequencies |c_k|², as a rule of rational betting or as ignorance of which branch one is in, or whether they assume it in another form.

## No given parts: only Hilbert space

If branches are patterns in the state and not parts of the theory, the same may hold for space and for the division of the world into subsystems.

### Only a vector and a Hamiltonian
- id: hs.thesis
- kind: speculation
- tag: speculation (Carroll and Singh, 2018): ‘Mad-dog Everettianism’, or Hilbert-space fundamentalism
- rests on: ev.branch, ip.suggest

Everett's reading takes the observer out of the postulates. Holography suggests that space is not fundamental either (← Spacetime from entanglement?). The thesis goes to the end of this road: the world is a vector in a Hilbert space that evolves by the Schrödinger equation, and nothing else ([source](https://arxiv.org/abs/1801.08132)). Not a wave function on space, not a set of fields or particles, not even a division into subsystems. All of these are to be derived as approximate descriptions, as branches are (← Branches). Of the postulates of Part II two remain, the state and its evolution. Observables, the Born rule, collapse and the rule for composite systems become things to explain.

### What is left
- id: hs.data
- kind: consequence
- tag: ← Only a vector and a Hamiltonian + General solution
- graph label: What is left: energies and amplitudes
- rests on: hs.thesis

a Hilbert space has no features except its dimension, and a Hamiltonian with nothing else to refer to has none except its eigenvalues: a change of basis turns any two Hamiltonians with the same spectrum into each other. In the basis of the energy eigenstates the whole history is (← General solution)

```math
|\Psi(t)\rangle = \sum_n c_n\,e^{-iE_n t/\hbar}\,|n\rangle
```

The moduli |c_n| never change, and the phases of the c_n at one moment can be absorbed into the vectors |n⟩. So the complete data are two lists of numbers: the energies E_n, which are the law, and the weights |c_n|², which are the state. All that happens is that N arrows of fixed lengths turn at fixed rates. A common shift of the energies changes nothing (← Overall phase is unobservable), so only the differences E_n − E_m count. Everything else, from space to observers, would have to be a pattern in these two lists. And the two lists are the same at every t: taken bare, this description contains nothing that changes.

### A finite world?
- id: hs.finite
- kind: hypothesis
- tag: hypothesis; ← Every horizon has entropy
- rests on: hs.data, bh.every, gq.liv

the entropy of horizons suggests how long the lists are. All that an observer in our universe can ever see lies inside a horizon whose entropy is about 10¹²² (← Every horizon has entropy). If that entropy counts states, as it does for a black hole, the Hilbert space that describes everything the observer can see has a finite dimension ([source](https://arxiv.org/abs/1704.00066)):

```math
N = e^{S} \approx e^{10^{122}}
```

Then nothing fundamental is continuous. Operators with [X, P] = iħ do not exist in a finite dimension (the trace of the left side is zero, that of the right side is iħN), and neither does exact Lorentz symmetry (boosts have no unitary representation of a finite dimension). So wave functions, fields and the symmetries of spacetime can only be approximations, though very good ones (← Lorentz invariance holds at the Planck scale). The spectrum is a finite list, and the evolution comes arbitrarily close to repeating itself after an immense time.

### Parts from the spectrum
- id: hs.parts
- kind: speculation
- tag: speculation, built on results about lattice models (2017–2019); ← Composite system + Locality
- rests on: hs.finite

to speak of subsystems one must write the Hilbert space as a product of factors (← Composite system), and a bare space of dimension N can be factored in endlessly many ways, none preferred. The idea: the right factors are those in which the Hamiltonian is local, a sum of terms each of which involves only a few neighbouring factors (← Locality). This is a strong condition. Almost no spectrum is the spectrum of a local Hamiltonian, and when one is, the factorization in which it is local is unique, apart from special cases ([source](https://arxiv.org/abs/1702.06142)). So the list of energies can encode which parts there are and which of them interact: a network of neighbours, the skeleton of space. Conversely, one eigenstate of a local Hamiltonian in general determines the Hamiltonian, up to a factor ([source](https://arxiv.org/abs/1712.01850)): given the parts, the law can be read from a single state. These are results about models with a finite number of sites, part proof and part evidence. That the world is such a model, with one spectrum to decode, is the speculation.

### Space from entanglement
- id: hs.space
- kind: speculation
- tag: speculation: a programme; ← Why area + Einstein's equations as an equation of state
- rests on: hs.parts, bh.state

given the parts, geometry is to be read from the state. In states of low energy of a local Hamiltonian the entanglement between two regions is proportional to the area between them (← Why area). Turn this into a definition: parts that share much entanglement are near, and the entropy across a surface is its area. A change of the state is then a change of the geometry, and the argument of ‘Einstein's equations as an equation of state’ becomes the claim that the geometry so defined obeys Einstein's equations ([source](https://arxiv.org/abs/1606.08444)). Within the duality the first step is a theorem: the entanglement of the boundary theory, changed slightly, gives Einstein's equations inside to first order ([source](https://arxiv.org/abs/1312.7856)). Without the duality it is a programme. It has not produced three dimensions, Lorentz invariance or the particles of the Standard Model from a spectrum.

### The objection
- id: hs.unique
- kind: hypothesis
- tag: open question (Stoica, 2021), debated since; ← What is left
- graph label: The objection: nothing here is unique
- rests on: hs.space

a rule that derives parts, space or branches from the Hamiltonian and the state alone must treat alike whatever those two cannot tell apart. Every unitary transformation that commutes with the Hamiltonian leaves both lists of ‘What is left’ unchanged, and the evolution e^(−iHt/ħ) is one of them. So whenever the rule yields one structure it yields every transformed one as well, and relative to those the present state looks like the state at another time, or like a state that never occurs. Either the structure is not unique, or it is the same for all these states and describes nothing that changes ([source](https://arxiv.org/abs/2102.08620)). The conclusion drawn from this: space, or the division into parts, must be given in addition, as it is in ordinary quantum mechanics. The question is open. A counterexample was proposed in 2025 ([source](https://arxiv.org/abs/2512.07468)) and contested in 2026 ([source](https://arxiv.org/abs/2603.07674)). One possible reply is the familiar Heisenberg picture, in which the state stands still and the observables move (← Heisenberg equation): the family of equivalent structures would then be the history itself, one member for each time.

## No external time: one operator

With gravity the Hamiltonian of a closed universe does not generate evolution: it vanishes. The state of the world is then one static vector, and time has to be found inside it.

### The energy of a closed universe is zero
- id: wd.zero
- kind: consequence
- tag: ← Friedmann equations + General covariance
- rests on: ex.friedmann, ec.coulomb, lg.repar

in general relativity the time coordinate has no meaning of its own (← General covariance): relabelling the moments, t → f(t), changes nothing. A law with this freedom has a Hamiltonian that vanishes on every solution (← No preferred parameter, no Hamiltonian). The expanding universe shows it. Keep the freedom as a function N(t), with N dt in place of dt in the metric. For a unit of coordinate volume, the Hamiltonian of the scale factor a and of matter with the density ρ is

```math
H = N\,C, \qquad C = -\frac{2\pi G}{3c^2}\,\frac{p_a^2}{a} - \frac{3kc^4}{8\pi G}\,a + \rho c^2 a^3, \qquad p_a = -\frac{3c^2}{4\pi G}\,\frac{a\,\dot a}{N}
```

N has no momentum, so its equation of motion is C = 0. This is the first of the Friedmann equations (← Friedmann equations): the energy of the expansion is negative and cancels the energy of matter exactly.

The reason is the same as for charge. The charge inside a surface is the flux of the electric field through it (← Coulomb's law), and the energy inside a surface is read in the same way from the gravitational field on it. A closed universe has no surface around it, so its total charge and its total energy are zero. For an isolated body the energy is not zero, but it is measured at infinity, and this is why the observables of quantum gravity live there (Part VIII, Why this is harder than for the other forces). In the full theory there is one such condition for every point of space.

### Wheeler–DeWitt equation
- id: wd.eq
- kind: hypothesis
- tag: hypothesis: general relativity quantized by the standard rules (DeWitt, 1967)
- rests on: wd.zero, ev.everett, pl.P

quantize in the usual way. The state is a wave function of the configuration, here Ψ(a, φ) for the size of the universe and a matter field φ with the potential V, and momenta become derivatives (← Momentum operator). A quantity that vanishes on every classical solution becomes a condition on the state:

```math
\hat C\,\Psi = 0: \qquad \Big[\frac{2\pi G\hbar^2}{3c^2}\,\frac{1}{a}\,\frac{\partial^2}{\partial a^2} - \frac{\hbar^2}{2a^3}\,\frac{\partial^2}{\partial\phi^2} - \frac{3kc^4}{8\pi G}\,a + a^3\,V(\phi)\Big]\,\Psi(a, \phi) = 0
```

There is no t in it. The Schrödinger equation iħ ∂Ψ/∂t = ĤΨ has become ĤΨ = 0: the state of a closed universe does not evolve, and the equation only relates the variables to each other. The size a enters it with the sign that time has in a wave equation, the matter variables with the sign of space.

Missing: time (the next idea); a rule that picks one of the many solutions, which is the quantum form of the initial condition of the universe and for which there are rival proposals (‘no boundary’ of Hartle and Hawking, ‘tunnelling’ of Vilenkin, 1982–1983); and a meaning for Ψ, which has no observer outside and so needs Everett's reading (← Everett's reading). The equation is well defined for models with a few variables, like this one. For the full geometry of space it is not; loop quantum gravity is an attempt to define it.

### Time from correlations
- id: wd.pw
- kind: consequence
- tag: ← Wheeler–DeWitt equation + Product and entangled states; Page and Wootters, 1983
- rests on: wd.eq, pl.time

divide the universe into a clock and the rest, and neglect the interaction between them: Ĉ = Ĥ_clock + Ĥ_rest. A solution of ĈΨ = 0 is an entangled state in which every energy of the rest is paired with the opposite energy of the clock. Let |τ⟩ be the state in which the clock shows τ. The Hamiltonian of a clock moves its hand, so on these states it acts as −iħ ∂/∂τ, and the state of the rest, given that the clock shows τ, obeys

```math
|\Psi\rangle = \sum_n c_n\,|{-E_n}\rangle_{\text{clock}}\,|E_n\rangle_{\text{rest}}, \qquad |\psi(\tau)\rangle = \langle\tau|\Psi\rangle: \qquad i\hbar\,\frac{\partial|\psi\rangle}{\partial\tau} = \hat H_{\text{rest}}\,|\psi\rangle
```

The Schrödinger equation returns as a statement about correlations. The whole does not change; the rest changes relative to the clock, and evolution is the entanglement between the two (← Product and entangled states). Without it the rest would sit in one stationary state. A pair of entangled photons shows the effect in the laboratory: static as a whole, evolving when one photon serves as the clock for the other ([source](https://arxiv.org/abs/1310.4691)).

Limits. An ideal clock needs all energies from −∞ to +∞, which no real system has (← Time is not an operator). Real clocks are finite and interact with everything else, at least through gravity, so the Schrödinger equation is an approximation that holds where good clocks exist. In the equation above the clock is the size of the universe.

### A whole history as one zero mode
- id: wd.hist
- kind: consequence
- tag: ← Evolution operator + Product and entangled states; the history state of Feynman and Kitaev, 1985–1999
- rests on: qd.U, qc.ent

the same construction with a clock that counts steps, and an exact statement about it. Let a system pass through the states ψ_0, ψ_1 = U_1ψ_0, …, ψ_T, each step a unitary operation on a few of its parts (← Evolution operator), and add a clock with the states |0⟩, …, |T⟩. The history state

```math
|\Psi\rangle = \frac{1}{\sqrt{T + 1}}\,\sum_{t=0}^{T}\,|t\rangle_{\text{clock}}\,|\psi_t\rangle
```

is the only vector annihilated by an operator Ĉ = Ĉ_start + Ĉ_1 + … + Ĉ_T, a sum of non-negative terms, each acting on a few parts of the system and of the clock:

```math
\hat C_t = \tfrac12\,\big(|t\rangle\langle t| + |t{-}1\rangle\langle t{-}1| - |t\rangle\langle t{-}1|\;U_t - |t{-}1\rangle\langle t|\;U_t^{\dagger}\big)
```

Ĉ_t vanishes exactly on the states in which step t follows from step t − 1 by U_t, and Ĉ_start on those that begin with ψ_0. So a complete history, its initial condition included, can be the single zero mode of one local operator, and the other eigenvalues of that operator measure how strongly a state violates the law or the initial condition ([source](https://arxiv.org/abs/1311.6101)). Steps of this kind reproduce the evolution of any system with local interactions to any accuracy, so ordinary quantum dynamics fits this form.

### A closed universe has one state?
- id: wd.one
- kind: hypothesis
- tag: hypothesis, from the sum over geometries, 2019–2025
- rests on: wd.eq, hl.islands

apply the rules that gave the Page curve (← The Page curve from gravity) to a universe that is closed, with no boundary at infinity. The result: the entropy of the whole is zero, and its space of states has one dimension ([source](https://arxiv.org/abs/2501.02359)). There is a single state. Nothing can be measured on it from outside, because there is no outside, and a description with many possible outcomes reappears only relative to an observer who is part of the universe and is put into the calculation explicitly. How to do that is not settled. The proposals differ, and they tie the question to ‘Time from correlations’, where the clock plays the part of the observer ([source](https://arxiv.org/abs/2506.21489)). Status: approximate calculations in simple models, taken seriously because the same rules work for black holes.

### Bare spectral monism
- id: wd.monism
- kind: speculation
- tag: speculation: the closing hypothesis of these notes
- rests on: wd.pw, wd.hist, wd.one, hs.parts

the physical universe is one constraint operator Ĉ. Its spectrum is the law, and its only zero mode is the actual state:

```math
\hat C\,\Psi = 0, \qquad \Psi \ \text{unique}
```

It takes one step from each line of this part and adds one.

- No collapse: Ψ is complete and is never reduced (← Everett's reading).
- No given parts, hence ‘bare’: nothing is specified besides the operator. Parts, space and fields are to be read from its spectrum, hence ‘spectral’ (← Parts from the spectrum).
- No external time: the operator is a constraint, and history is correlation inside Ψ (← Time from correlations).
- Added, one object, hence ‘monism’: the zero mode is unique. With an ideal clock that does not interact, every solution of the Schrödinger equation is a zero mode, one for each choice of the c_n. Uniqueness means that the interactions among the parts leave exactly one: the law fixes its own initial condition, as in ‘A whole history as one zero mode’ and as the calculations for a closed universe suggest (← A closed universe has one state?).

### What it says
- id: wd.law
- kind: consequence
- tag: ← Bare spectral monism
- graph label: The world as one list of numbers
- rests on: wd.monism, hs.unique, gq.vacuum

an operator with nothing else to refer to is its list of eigenvalues, so the world is one list of real numbers in which zero occurs once, up to a common factor, the unit of energy. There is no second list as in ‘What is left’: the weights are fixed by the operator. And the place of zero is not a convention. A shift of all eigenvalues by a constant makes a different vector the state of the world, which is how the zero of energy matters in gravity (← Vacuum energy and gravity).

Are the eigenvalues other than zero physical? The state uses only the eigenvalue zero. But a vector alone has no content: all unit vectors are alike, and a vector describes something only relative to parts, which can come from nowhere but the spectrum. So the other eigenvalues are the law in the literal sense. For Ĉ = Ĥ_clock + Ĥ_rest they are the sums of the energies of the clock and of the rest, and it is from them that the levels E_n, which govern the motion of the rest relative to the clock, are read. An operator with the same zero mode and another spectrum, Ĉ² for example, would be a different world, or in almost every case no world: no parts in which it is local.

The objection of non-uniqueness loses a premise (← The objection). Every unitary transformation that commutes with Ĉ leaves a unique zero mode unchanged up to a phase. The transformed structures then all describe the same state in the same way, and none of them has to be preferred.

### What it would have to explain
- id: wd.tasks
- kind: hypothesis
- tag: open questions
- rests on: wd.law, ev.born, if.arrow, cc.sugra

- Which lists are worlds. A rule that turns a list of numbers into parts, a clock, three dimensions of space and the fields of the Standard Model, and a reason why the list is this one. Beyond the results of ‘Parts from the spectrum’ nothing of this exists.
- Probability. With one static state and no collapse, why observers inside find the frequencies of the Born rule (← Probability without a postulate?).
- The arrow of time. The history read from Ψ has to begin with low entropy (← Entropy and the arrow of time). Here that is a property of the operator. A typical eigenvector of a local operator looks like equilibrium to each of its parts, so the zero mode has to be special, as a lowest state is.
- Why zero is an eigenvalue at all: for an operator taken at random it is not. And why only once, when the operators of ‘Time from correlations’ have it many times over. One known structure makes zero natural. An operator of the form Ĉ = Q†Q + QQ†, which is what supersymmetry gives, has no negative eigenvalues, its other eigenvalues come in pairs, and the number of its zero modes is protected: an index bounds it from below, and small changes of the operator do not alter the index. In supergravity the condition of the Wheeler–DeWitt equation has a square root of this kind (← Supergravity).
- A test. At present the hypothesis predicts nothing that quantum mechanics with gravity does not. Its worth would lie in what it derives: for instance, any of the constants that these notes took from experiment.

The notes began with a state and a law that moves it (Part I, State and law). They end with the question whether the two are one object.
