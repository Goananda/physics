# Part III. Statistical mechanics

Evolution preserves the number of states. Typical states of a large system look alike in every small part, and this is equilibrium. The arrow of time comes from the initial state.

## Macrostates and entropy

### Macrostates
- id: en.micro
- kind: definition
- rests on: qm.compat, pl.count, sl.obs

A macrostate is the set of all states with given values of the macroscopic observables: a subspace of the Hilbert space or a region of phase space. Its multiplicity W is the number of independent states in it.

```math
W(M)=\operatorname{Tr}\Pi_M\simeq\int_M\frac{d\Gamma}{(2\pi\hbar)^f}
```

### Statistical entropy
- id: en.S
- kind: definition
- rests on: en.micro, qc.S

The Boltzmann entropy of a macrostate is the logarithm of its multiplicity, with k_B = 1. It equals the von Neumann entropy of the uniform mixture over the macrostate.

```math
S_B(M)=\ln W(M)=S\!\left(\frac{\Pi_M}{W(M)}\right)
```

### Conservation of the number of states
- id: en.exact
- kind: consequence
- rests on: en.S, hc.liouville, qd.unitary!, qc.mixed

Evolution maps a macrostate onto a set with the same number of independent states, because it preserves phase volume and the dimension of every subspace. The entropy of the full state is constant.

```math
\operatorname{Tr}\big(U\Pi_MU^\dagger\big)=W(M),\qquad S(U\rho U^\dagger)=S(\rho)
```

## Equilibrium

### Typicality
- id: en.equal
- kind: postulate
- rests on: en.exact, sl.obs

A closed system prepared with given macroscopic data is in a typical state among all that share them, in the measure that every evolution preserves.

```math
\Pr(M)=\frac{W(M)}{\sum_{M'}W(M')}
```

### Equilibrium macrostate
- id: en.equil
- kind: definition
- rests on: en.equal, en.S

Under given constraints the equilibrium macrostate has the greatest multiplicity and hence the greatest Boltzmann entropy. In a large system it contains almost all accessible states.

```math
\Pr(M)\propto W(M)=e^{S_B(M)}
```

### Equilibrium from entanglement
- id: en.typical
- sources: [Entanglement and statistical mechanics](https://arxiv.org/abs/quant-ph/0511225) · [Entropy of a subsystem](https://arxiv.org/abs/gr-qc/9305007)
- kind: consequence
- rests on: en.equal, qc.rho!, qc.S

For almost every pure state in a large subspace, a small subsystem has nearly the reduced state that the uniform mixture over the subspace would give. Without a constraint its entropy is nearly maximal.

```math
\rho_A\simeq\operatorname{Tr}_B\frac{\Pi}{\operatorname{Tr}\Pi},\qquad \Pi=I:\quad S(A)\simeq\ln d_A\quad(d_A\ll d_B)
```

### Relaxation
- id: en.relax
- sources: [Evolution towards equilibrium](https://arxiv.org/abs/0812.2385)
- kind: consequence
- rests on: qd.sol, qc.rho

When a state is spread over many energy levels without coincident differences, their relative phases disperse. Each small subsystem is then close to its time-averaged state at almost all times. The time this takes is the relaxation time.

```math
\overline{\rho_A}=\operatorname{Tr}_B\sum_E\Pi_E\,\rho\,\Pi_E
```

## The thermodynamic arrow

### Past boundary condition
- id: en.low
- kind: postulate
- rests on: en.equal, en.S, tv.rev

Laws with time reversal symmetry do not tell the past from the future. The boundary condition does: a macrostate of low entropy is given in the past, and none is prescribed in the future.

### Statistical second law
- id: en.second
- sources: [Entropy of nonequilibrium systems](https://arxiv.org/abs/cond-mat/0304251)
- kind: consequence
- rests on: en.exact, en.low, en.equil

If the typical states of one macrostate evolve into another, the second is not smaller, because evolution preserves the number of states. Boltzmann entropy therefore does not decrease away from the past boundary condition.

```math
W(M_0)\le W(M_t)\quad\Longrightarrow\quad S_B(M_t)\ge S_B(M_0)
```

## Temperature and thermal states

### Temperature and chemical potential
- id: te.T
- kind: definition
- rests on: en.equil

The derivatives of the equilibrium entropy with respect to the additive conserved quantities, the energy E and the numbers N_a, define the temperature and the chemical potentials.

```math
\beta=\frac1T=\left(\frac{\partial S}{\partial E}\right)_{V,N},\qquad \beta\mu_a=-\left(\frac{\partial S}{\partial N_a}\right)_{E,V}
```

### Thermal equilibrium
- id: te.eq
- kind: consequence
- rests on: te.T, qp.comp

Multiplicities of weakly coupled systems multiply, so their entropies add. An interior maximum of the total entropy requires equal temperatures and equal chemical potentials for every quantity the systems exchange.

### Gibbs state
- id: te.boltz
- kind: consequence
- rests on: te.T, en.typical

A small subsystem that exchanges conserved quantities with a large remainder has weights exponential in them, because the remainder loses the corresponding entropy.

```math
p_i\propto W_{\rm rest}(E-E_i,N-N_i)\propto e^{-\beta(E_i-\sum_a\mu_aN_{a,i})},\qquad \rho_\beta=Z^{-1}e^{-\beta(H-\sum_a\mu_aN_a)}
```

### Partition function
- id: te.Z
- kind: consequence
- rests on: te.boltz

When only energy is exchanged, the logarithm of the partition function generates the cumulants of the energy. Canonical heat capacity is nonnegative for a fixed Hamiltonian.

```math
Z=\operatorname{Tr}e^{-\beta H},\qquad \langle E\rangle=-\partial_\beta\ln Z,\qquad S=(1-\beta\partial_\beta)\ln Z,\qquad C_V=\frac{\operatorname{Var}(E)}{T^2}
```

### Free energy
- id: te.free
- kind: consequence
- rests on: te.Z, qc.relent

At fixed temperature the Gibbs state minimizes the free energy. Any other state exceeds the minimum by its relative entropy times the temperature.

```math
F[\rho]=\langle H\rangle_\rho-T\,S(\rho)=-T\ln Z+T\,S(\rho\Vert\rho_\beta)
```

### Heat and work
- id: te.work
- kind: consequence
- rests on: te.boltz, qc.first

In a quasistatic change, a change of the levels at fixed weights is work. A change of the weights transfers heat together with the exchanged quantities, and the heat changes the entropy in units of the temperature.

```math
dE=\sum_ip_i\,dE_i+\sum_iE_i\,dp_i=-P\,dV+\delta Q+\sum_a\mu_a\,dN_a,\qquad \delta Q=T\,dS
```

### Imaginary time and the KMS condition
- id: te.quantum
- kind: consequence
- rests on: te.boltz, qd.heis

The Gibbs weight is the evolution operator at an imaginary time. A state is thermal with respect to an evolution exactly when continuation through this time exchanges the order of two operators.

```math
e^{-\beta H}=U(-i\hbar\beta),\qquad \langle A(t-i\hbar\beta)B\rangle_\beta=\langle BA(t)\rangle_\beta
```

### Path integral in imaginary time
- id: te.path
- kind: consequence
- rests on: te.quantum, te.Z, pl.paths

The partition function is a path integral over histories that are periodic in imaginary time τ with period ħβ. Each history has a real weight, given by the Euclidean action.

```math
Z=\oint_{x(\hbar\beta)=x(0)}\mathcal D x\,e^{-S_E[x]/\hbar},\qquad iS\big\vert_{t=-i\tau}=-S_E
```
