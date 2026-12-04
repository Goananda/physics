# Part IV. Quantum mechanics: particles

The particle in space: position and momentum, waves and paths, the gauge phase, the oscillator, identical particles, atoms.

## Particle on a line: position and momentum

### Position basis
- id: pl.x
- kind: postulate
- tag: postulate
- rests on: qp.basis

the states |x⟩ with a definite position form a continuous basis. Sums become integrals, and the Kronecker delta becomes the Dirac delta.

```math
\langle x|x'\rangle = \delta(x - x'), \qquad \int dx'\,\delta(x - x')\,f(x') = f(x)
```

### Several coordinates and particles
- id: pl.many
- kind: postulate
- tag: postulate, empirical
- rests on: pl.x, qm.compat, qp.comp

different coordinates commute, so they are measured together, and the wave function depends on all coordinates of all particles at once. It lives on configuration space, not in 3D space.

```math
[X_i, X_j] = 0, \qquad \psi = \psi(\vec x_1, \dots, \vec x_N)
```

### Wave function
- id: pl.wave
- kind: consequence
- tag: ← basis and components
- graph label: Wave function ψ(x)
- rests on: pl.x, qm.wave, qp.born

|ψ(x)|² is a probability density, and functions are vectors.

```math
\psi(x) = \langle x|\psi\rangle, \qquad |\psi\rangle = \int dx\,\psi(x)\,|x\rangle, \qquad \langle\psi|\phi\rangle = \int \psi^{*}(x)\,\phi(x)\,dx, \qquad \int |\psi|^2\,dx = 1
```

### Position
- id: pl.X
- kind: definition
- tag: definition
- graph label: Position operator
- rests on: pl.wave, qp.obs

multiplication by x. It is Hermitian because x is real. Its eigenfunctions are delta functions: a particle exactly at x₀.

```math
X\,\psi(x) = x\,\psi(x), \qquad X\,\delta(x - x_0) = x_0\,\delta(x - x_0)
```

### Momentum
- id: pl.P
- kind: consequence
- tag: ← symmetries and generators: momentum generates shifts, as in classical mechanics; the Taylor series gives the shift as an exponential
- graph label: Momentum operator
- rests on: pl.wave, qd.sym
- also from: qd.broglie

P is Hermitian because d/dx is anti-Hermitian, by integration by parts.

```math
\psi(x - a) = e^{-a\,d/dx}\,\psi(x) = e^{-iaP/\hbar}\,\psi(x) \;\Longrightarrow\; P = -i\hbar\,\frac{d}{dx}, \qquad \int \phi^{*}\,\frac{d\psi}{dx}\,dx = -\int \frac{d\phi^{*}}{dx}\,\psi\,dx
```

With the energy, which acts on solutions of the Schrödinger equation as iħ ∂/∂t, the momentum forms one 4-vector operator (← De Broglie relation). This is why it is the derivative in x, with the same ħ.

```math
p_\mu = -i\hbar\,\partial_\mu: \qquad E = i\hbar\,\frac{\partial}{\partial t}, \qquad \vec p = -i\hbar\,\nabla
```

### Canonical commutator
- id: pl.xp
- kind: consequence
- tag: ← X and P
- rests on: pl.X, pl.P, qd.corr, pl.many

this is the missing link of the correspondence [L, H] ↔ iħ{L, H}. Shifts along different axes commute, and each P_j shifts only x_j.

```math
[X, P]\,\psi = (XP - PX)\,\psi = i\hbar\,\psi \quad\Longrightarrow\quad [X_i, P_j] = i\hbar\,\delta_{ij}, \qquad [P_i, P_j] = 0 \;\longleftrightarrow\; \{x_i, p_j\} = \delta_{ij}
```

### Momentum eigenstates
- id: pl.pstates
- kind: consequence
- tag: ← P = −iħ d/dx; the delta is a sum of plane waves
- rests on: pl.P, qm.eigen

plane waves. The larger the momentum, the shorter the wave (de Broglie). A state of definite momentum is spread evenly over the whole line.

```math
\langle x|p\rangle = \frac{e^{ipx/\hbar}}{\sqrt{2\pi\hbar}}, \qquad \langle p'|p\rangle = \int \frac{dx}{2\pi\hbar}\; e^{i(p - p')x/\hbar} = \delta(p - p'), \qquad \lambda = \frac{2\pi\hbar}{p}
```

### Counting states
- id: pl.count
- kind: consequence
- tag: ← momentum eigenstates on a circle of length L, ψ(x + L) = ψ(x)
- rests on: pl.pstates, hp.phase

the momenta are discrete, one state per 2πħ of phase-space area. Classical phase-space volume becomes a number of states, which is what entropy counts.

```math
p_n = \frac{2\pi\hbar\,n}{L}, \qquad N = \frac{\Delta x\,\Delta p}{2\pi\hbar}, \qquad dn \text{ coordinates:}\quad N = \frac{\text{phase-space volume}}{(2\pi\hbar)^{dn}}
```

### Momentum representation
- id: pl.prep
- kind: consequence
- tag: ← wave function in the basis |p⟩
- rests on: pl.pstates

ψ̃(p) is the Fourier transform of ψ(x), and |ψ̃(p)|² is the probability density of momentum. X acts as a derivative, with the opposite sign.

```math
\tilde\psi(p) = \langle p|\psi\rangle = \int \frac{dx}{\sqrt{2\pi\hbar}}\; e^{-ipx/\hbar}\,\psi(x), \qquad \psi(x) = \int \frac{dp}{\sqrt{2\pi\hbar}}\; e^{ipx/\hbar}\,\tilde\psi(p), \qquad X \to i\hbar\,\frac{d}{dp}
```

### Heisenberg uncertainty
- id: pl.heis
- kind: consequence
- tag: ← uncertainty principle + [X, P] = iħ
- rests on: pl.xp, qm.uncert, pl.prep

a property of any Fourier pair: the narrower ψ(x), the wider ψ̃(p). A Gaussian packet gives equality.

```math
\Delta x\,\Delta p \;\ge\; \frac{\hbar}{2}
```

### Time is not an operator
- id: pl.time
- kind: consequence
- tag: ← H is bounded below
- rests on: qd.eig, pl.heis

t is a parameter that labels states, not an observable, and no Hermitian time operator exists. Still, t and E behave as a Fourier pair: a packet with energy spread ΔE passes a given point within Δt ~ ħ/ΔE.

### Orbital angular momentum
- id: pl.L
- kind: consequence
- tag: ← symmetries and generators: rotation about z shifts the angle φ
- rests on: pl.xp, qd.sym, hc.angular

the same algebra as classical L and as spin.

```math
L_z = XP_y - YP_x = -i\hbar\,\frac{\partial}{\partial\varphi}, \qquad \psi(\varphi - \alpha) = e^{-i\alpha L_z/\hbar}\,\psi(\varphi), \qquad [L_x, L_y] = i\hbar\,L_z \;\longleftrightarrow\; \{L_x, L_y\} = L_z
```

### Angular momentum is quantized
- id: pl.Lq
- kind: consequence
- tag: ← [L_x, L_y] = iħL_z, by ladder operators L_± = L_x ± iL_y
- rests on: pl.L, sp.angular

L² and L_z commute and are measured together. Orbital angular momentum takes integer l (ψ must return to itself after a turn); spin also allows half-integer values, and spin ½ has S² = ¾ħ².

```math
\vec L^{\,2}\,|l\,m\rangle = \hbar^2\,l(l+1)\,|l\,m\rangle, \qquad L_z\,|l\,m\rangle = \hbar m\,|l\,m\rangle, \qquad m = -l, \dots, l
```

## Particle on a line: motion

### Free particle
- id: pl.free
- kind: consequence
- tag: ← Schrödinger equation with the classical H = P²/2m
- graph label: Free particle: the Schrödinger equation
- rests on: pl.P, qd.schr, tv.H

```math
i\hbar\,\frac{\partial\psi}{\partial t} = \frac{1}{2m}\left(-i\hbar\,\frac{\partial}{\partial x}\right)^{2}\psi = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2}
```

### Dispersion
- id: pl.disp
- kind: consequence
- tag: ← plane wave e^(i(px − Et)/ħ) in the free equation; its phase is the classical S/ħ
- rests on: pl.free, pl.pstates, hj.free, sr.p4

waves of different length move at different speeds, so a packet spreads. The packet as a whole moves at the group velocity, mv = p. For a massless particle, E = c|p|, both velocities equal c and a packet moves without changing its shape.

```math
E = \frac{p^2}{2m}, \qquad v_{\text{phase}} = \frac{E}{p} = \frac{p}{2m}, \qquad v_{\text{group}} = \frac{dE}{dp} = \frac{p}{m}
```

### Particle in a potential
- id: pl.V
- kind: consequence
- tag: ← classical H; V(X) multiplies by V(x)
- rests on: pl.free, pl.X, qd.eig

```math
H = \frac{P^2}{2m} + V(X), \qquad i\hbar\,\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2} + V(x)\,\psi, \qquad -\frac{\hbar^2}{2m}\,\psi'' + V\psi = E\,\psi
```

### Probability current
- id: pl.current
- kind: consequence
- tag: ← Schrödinger equation, V real
- rests on: pl.V

probability is conserved locally, like charge.

```math
\frac{\partial|\psi|^2}{\partial t} + \frac{\partial j}{\partial x} = 0, \qquad j = \frac{\hbar}{m}\,\mathrm{Im}\Big(\psi^{*}\,\frac{\partial\psi}{\partial x}\Big)
```

### Ehrenfest theorem
- id: pl.ehren
- kind: consequence
- tag: ← Heisenberg equation + [X, P] = iħ
- rests on: pl.V, qd.heis, pl.xp

exact for any wave function.

```math
[X, H] = \frac{i\hbar}{m}\,P, \quad [P, H] = -i\hbar\,V'(X) \quad\Longrightarrow\quad \frac{d\langle X\rangle}{dt} = \frac{\langle P\rangle}{m}, \qquad \frac{d\langle P\rangle}{dt} = -\big\langle V'(X)\big\rangle
```

### Classical limit
- id: pl.classical
- kind: consequence
- tag: ← Ehrenfest theorem
- rests on: pl.ehren, tv.newton, pl.heis

Newton's law needs F(⟨x⟩), but the theorem gives ⟨F(x)⟩. They agree when the packet is narrow compared with the scale on which the force changes, and exactly for V of at most second degree. Heavy particles stay narrow; sharp details of V scatter the wave, as a grating scatters light.

```math
\langle F(x)\rangle \approx F(\langle x\rangle), \qquad \Delta x\,\Delta v \sim \frac{\hbar}{m}
```

### Phase is the classical action
- id: pl.phase
- kind: consequence
- tag: ← Schrödinger equation with ψ = R e^(iS/ħ), R and S real
- rests on: pl.V, hj.eq, pl.current

the real part is the Hamilton–Jacobi equation plus a correction of order ħ², so p = ∂S/∂x as in classical mechanics. The imaginary part is the probability current.

```math
\frac{\partial S}{\partial t} + \frac{1}{2m}\Big(\frac{\partial S}{\partial x}\Big)^2 + V = \frac{\hbar^2}{2m}\,\frac{R''}{R} \;\xrightarrow{\;\hbar\to0\;}\; \frac{\partial S}{\partial t} + H\Big(x, \frac{\partial S}{\partial x}\Big) = 0
```

### Levels of a bound motion
- id: pl.levels
- kind: consequence
- tag: ← Counting states inside a closed orbit + Period of a closed orbit; many levels
- graph label: Bound motion: levels ħω apart
- rests on: pl.count, hp.period, pl.V, qd.sol

the states with energy below E fill the part of the phase plane inside the classical orbit of energy E. Its area A(E) has room for A/2πħ states. So the n-th level lies where the area reaches about 2πħn, and neighbouring levels differ by the energy that adds one more 2πħ:

```math
A(E_n) \approx 2\pi\hbar\,n \quad\Longrightarrow\quad E_{n+1} - E_n \approx 2\pi\hbar\,\frac{dE}{dA} = \frac{2\pi\hbar}{T} = \hbar\,\omega
```

ω = 2π/T is the frequency of the classical motion at that energy. Averages oscillate at the frequencies (E_k − E_j)/ħ (← General solution), and for neighbouring levels this is ω: the classical periodic motion. A motion that repeats after the time T has energies 2πħ/T apart, as a wave that repeats after the length L has momenta 2πħ/L apart. For the harmonic oscillator, whose period is the same at every energy, the levels are equally spaced exactly (see Harmonic oscillator).

### Sum over paths
- id: pl.paths
- kind: consequence
- tag: ← split U(t) into N short steps ε = t/N, insert Σ|x⟩⟨x| between them, and in each step insert Σ|p⟩⟨p| and do the Gaussian integral over p
- rests on: qd.U, pl.x, pl.pstates, pl.V, tv.L, lg.action

the amplitude to go from x_a to x_b is a sum over all paths, each with the phase of its classical action.

```math
\langle x_{k+1}|\,e^{-i\varepsilon H/\hbar}\,|x_k\rangle \approx \sqrt{\frac{m}{2\pi i\hbar\varepsilon}}\;\exp\Big[\frac{i\varepsilon}{\hbar}\Big(\frac{m}{2}\Big(\frac{x_{k+1} - x_k}{\varepsilon}\Big)^2 - V(x_k)\Big)\Big]
```

```math
\langle x_b|\,e^{-iHt/\hbar}\,|x_a\rangle = \int \mathcal{D}x(t)\; e^{\,iS[x]/\hbar}, \qquad S[x] = \int_0^t L(x, \dot x)\,dt'
```

### Why the action is stationary
- id: pl.why
- kind: consequence
- tag: ← sum over paths, ħ → 0
- rests on: pl.paths

the phases of neighbouring paths cancel, except near the path where δS = 0, whose neighbours have nearly the same phase. Only the classical path survives: the principle of stationary action, a postulate of classical mechanics, is the classical limit of quantum interference.

## Charged particle: phase and gauge symmetry

In quantum mechanics a gauge transformation is a change of the phase of the wave function, different at each point.

### Hamiltonian in a field
- id: ch.H
- kind: consequence
- tag: ← Slow charge: the Hamiltonian; correspondence with classical mechanics
- graph label: Quantum Hamiltonian in a field
- rests on: ec.slow, pl.V, qd.corr

P − eA takes the place of P.

```math
H = \frac{(\vec P - e\vec A)^2}{2m} + e\,\varphi, \qquad \vec P = -i\hbar\nabla
```

### A gauge transformation is a local change of phase
- id: ch.phase
- kind: consequence
- tag: ← a gauge transformation is canonical, generated by −eχ
- rests on: ch.H, ec.canon

the potentials change by a gradient and the wave function by a phase that depends on the point. The Schrödinger equation keeps its form, and |ψ|² does not change.

```math
\vec A \to \vec A + \nabla\chi, \qquad \varphi \to \varphi - \frac{\partial\chi}{\partial t}, \qquad \psi \to e^{ie\chi/\hbar}\,\psi: \qquad (\vec P - e\vec A\,')\,\psi' = e^{ie\chi/\hbar}\,(\vec P - e\vec A)\,\psi
```

### The gauge principle
- id: ch.principle
- kind: consequence
- tag: ← the above, read backwards
- rests on: ch.phase, qm.phase

a constant change of phase is always a symmetry (← overall phase is unobservable). Demanding the same freedom independently at every point is possible only if a field A_μ exists that absorbs the gradient of the phase. In this form the principle will produce all the forces of the Standard Model (Part VI).

### Aharonov–Bohm effect
- id: ch.ab
- kind: consequence
- tag: ← sum over paths; the action contains e∫A·dx
- rests on: pl.paths, ch.phase, eg.A

each path gets the extra phase (e/ħ)∫A·dx. Two paths that pass on opposite sides of a region with magnetic flux Φ differ in phase by eΦ/ħ, even when B = 0 everywhere on the paths. The interference pattern shifts, and this is observed. So the gauge-invariant content of the potential is more than the local field: it includes the phases around closed loops.

```math
\Delta\theta = \frac{e}{\hbar}\oint\vec A\cdot d\vec x = \frac{e\,\Phi}{\hbar}
```

## Harmonic oscillator

### Hamiltonian
- id: ho.H
- kind: consequence
- tag: ← particle in a potential, V = mω²x²/2; near any minimum V looks like this, see Small oscillations
- graph label: Oscillator Hamiltonian
- rests on: pl.V, tv.osc

```math
H = \frac{P^2}{2m} + \frac{m\omega^2 X^2}{2}
```

### Ladder operators
- id: ho.ladder
- kind: definition
- tag: definition
- rests on: ho.H, pl.xp

a lowers the energy by ħω, a† raises it.

```math
a = \sqrt{\frac{m\omega}{2\hbar}}\Big(X + \frac{i}{m\omega}\,P\Big), \qquad [a, a^{\dagger}] = 1, \qquad H = \hbar\omega\Big(a^{\dagger}a + \frac12\Big), \qquad [H, a] = -\hbar\omega\,a
```

### Energy levels
- id: ho.levels
- kind: consequence
- tag: ← ladder operators + H is bounded below
- graph label: Oscillator energy levels
- rests on: ho.ladder, qd.eig, pl.heis

the ladder must stop at a ground state with a|0⟩ = 0. The levels are equally spaced, and the lowest energy is not zero: zero-point energy, required by the uncertainty principle.

```math
E_n = \hbar\omega\Big(n + \frac12\Big), \qquad |n\rangle = \frac{(a^{\dagger})^n}{\sqrt{n!}}\,|0\rangle
```

### Ground state
- id: ho.ground
- kind: consequence
- tag: ← a|0⟩ = 0
- rests on: ho.levels

a Gaussian, a packet of minimum uncertainty.

```math
\psi_0(x) \propto e^{-m\omega x^2/2\hbar}, \qquad \Delta x\,\Delta p = \frac{\hbar}{2}
```

## Identical particles

Particles of one kind cannot be told apart, even in principle. This takes a postulate of its own, and its two cases behave in opposite ways.

### Identical particles
- id: qp.ident
- kind: postulate
- tag: postulate
- rests on: qp.comp, pl.many

swapping two identical particles leaves the state unchanged up to a sign. Particles that take + are bosons, those that take − are fermions. Electrons, protons and neutrons are fermions and photons are bosons (experiment; in Part VI this follows from the spin, see Spin and statistics). Here aᵢ stands for all labels of particle i (position, spin, and so on).

```math
\psi(\dots, a_i, \dots, a_j, \dots) = \pm\,\psi(\dots, a_j, \dots, a_i, \dots)
```

### Pauli exclusion
- id: qc.pauli
- kind: consequence
- tag: ← identical particles, fermions
- rests on: qp.ident

two fermions cannot be in the same state.

```math
\psi(a, a) = -\psi(a, a) = 0
```

### Quanta
- id: ho.quanta
- kind: consequence
- tag: ← the equally spaced levels of the oscillator
- rests on: ho.levels, qp.ident

|n⟩ holds n quanta of energy ħω each; a† creates a quantum and a destroys one. The quanta have no individuality: they are identical bosons by construction.

### Many oscillators
- id: ho.many
- kind: consequence
- tag: ← small oscillations: normal modes are independent; a field is a set of oscillators
- rests on: ho.quanta, cf.osc, ec.waves, qc.pauli

each mode is quantized on its own, and a state is a list of occupation numbers. For a field, the modes are labelled by the wave number k, and the quanta of mode k are particles with momentum ħk and energy ħω_k. This is how quantum field theory describes particles (Part VI). The quanta of the electromagnetic field are photons: E = ħω = c|p|, massless particles with two polarizations. Even the vacuum keeps the zero-point energy Σ ½ħω_k. For fermions the occupation numbers are only 0 or 1 (← Pauli exclusion).

```math
H = \sum_k \hbar\omega_k\Big(a_k^{\dagger}a_k + \frac12\Big), \qquad [a_k, a_{k'}^{\dagger}] = \delta_{kk'}, \qquad |n_1, n_2, \dots\rangle, \qquad E = \sum_k \hbar\omega_k\Big(n_k + \frac12\Big)
```

## Atoms

The Coulomb force together with the uncertainty principle explains why atoms are stable and have a definite size, and exclusion explains why matter does not collapse.

### Why atoms are stable
- id: ch.atom
- kind: consequence
- tag: ← Heisenberg uncertainty + Coulomb's law
- rests on: pl.heis, ec.coulomb, pl.V

an electron confined within r of a proton has a momentum of order ħ/r. Its kinetic energy grows faster than its Coulomb energy falls, so the total has a minimum: the electron cannot fall into the nucleus. The minimum gives the size and the binding energy of the hydrogen atom.

```math
E(r) \approx \frac{\hbar^2}{2mr^2} - \frac{e^2}{4\pi\varepsilon_0\,r} \quad\Longrightarrow\quad r = a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m e^2} \approx 0.53\times10^{-10}\ \text{m}, \qquad E_1 = -\frac{\hbar^2}{2m a_0^2} \approx -13.6\ \text{eV}
```

### Energy levels of hydrogen
- id: ch.levels
- kind: consequence
- tag: ← time-independent Schrödinger equation with the Coulomb potential
- rests on: ch.atom, qd.eig, pl.Lq

the bound states are discrete. They are labelled by n, by the angular momentum l and m (← rotation symmetry) and by the spin. Light is emitted and absorbed at the frequencies (E_n − E_k)/ħ: the spectral lines.

```math
E_n = -\frac{13.6\ \text{eV}}{n^2}, \qquad n = 1, 2, 3, \dots
```

### Fine-structure constant
- id: ch.alpha
- kind: definition
- tag: definition
- rests on: ch.atom, ch.levels

the dimensionless strength of the electromagnetic interaction. The speed of the electron in the atom is αc, and E₁ = −½α²mc². Atoms are non-relativistic, and much larger than the Compton wavelength ħ/mc of the electron, because α is small.

```math
\alpha = \frac{e^2}{4\pi\varepsilon_0\,\hbar c} \approx \frac{1}{137}, \qquad a_0 = \frac{1}{\alpha}\,\frac{\hbar}{mc}
```

### Atoms and matter
- id: ch.matter
- kind: consequence
- tag: ← Pauli exclusion + energy levels
- rests on: ch.levels, qc.pauli

electrons fill the levels, two per orbital state because of spin. The pattern of filling gives the periodic table and chemistry. Exclusion is also why matter takes up space: atoms with many electrons do not shrink.
