# Part III. Statistical mechanics

Evolution preserves the number of states. Typical states of a large system look alike in every small part, and this is equilibrium. The arrow of time comes from the initial state. Exchange with a large remainder gives a small system a temperature and a thermal state.

## Macrostates and entropy

### Macrostates
- id: en.micro
- kind: definition
- rests on: qm.compat, pl.count, sl.obs

A macrostate is the set of all states in which the macroscopic observables have values in given ranges: a subspace of the Hilbert space or a region of phase space. Its multiplicity W is the number of independent states in it.

```math
W(M)=\operatorname{Tr}\Pi_M\simeq\int_M\frac{d\Gamma}{(2\pi\hbar)^n}
```

### Statistical entropy
- id: en.S
- kind: definition
- rests on: en.micro, qc.S

The Boltzmann entropy of a macrostate is the logarithm of its multiplicity, with Boltzmann’s constant k_B = 1. It equals the von Neumann entropy of the uniform mixture over the macrostate.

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
- rests on: en.exact

A closed system prepared in a macrostate D is in a typical state of D, in the measure that every evolution preserves. The probability of a macrostate M within D is therefore proportional to its multiplicity.

```math
\Pr(M)=\frac{W(M)}{W(D)},\qquad M\subseteq D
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

When a state is spread over many energy levels without coincident differences, their relative phases disperse within the relaxation time. Each small subsystem is then close to its time-averaged state at almost all times.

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
- rests on: en.exact!, en.low

Evolution preserves the number of states. A system with the past macrostate M_0 is therefore later in a macrostate M_t with a probability of at most the ratio of their multiplicities. A Boltzmann entropy far below that of M_0 is exponentially unlikely at every later time.

```math
\Pr(M_t)=\frac{\operatorname{Tr}\big(\Pi_{M_t}U\Pi_{M_0}U^\dagger\big)}{W(M_0)}\le\frac{W(M_t)}{W(M_0)}=e^{S_B(M_t)-S_B(M_0)}
```

## Temperature and thermal states

### Temperature and chemical potential
- id: te.T
- kind: definition
- rests on: en.equil, qd.heis

The derivatives of the equilibrium entropy with respect to the additive conserved quantities, the energy E and the numbers N_a, define at fixed volume V the temperature and the chemical potentials.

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

A small subsystem that is weakly coupled to a large remainder and exchanges conserved quantities with it has weights exponential in them, because the remainder loses the corresponding entropy.

```math
p_i\propto W_{\rm rest}(E-E_i,N-N_i)\propto e^{-\beta(E_i-\sum_a\mu_aN_{a,i})},\qquad \rho_\beta=Z^{-1}e^{-\beta(H-\sum_a\mu_aN_a)}
```

### Partition function
- id: te.Z
- kind: consequence
- rests on: te.boltz

When only energy is exchanged, the logarithm of the partition function generates the cumulants of the energy. The heat capacity is nonnegative for a fixed Hamiltonian.

```math
Z=\operatorname{Tr}e^{-\beta H},\qquad \langle E\rangle=-\partial_\beta\ln Z,\qquad S=(1-\beta\partial_\beta)\ln Z,\qquad C_V=\frac{\partial\langle E\rangle}{\partial T}=\frac{\operatorname{Var}(E)}{T^2}
```

### Free energy
- id: te.free
- kind: consequence
- rests on: te.Z, qc.first

At fixed temperature the Gibbs state minimizes the free energy. Any other state exceeds the minimum by its relative entropy times the temperature.

```math
F[\rho]=\langle H\rangle_\rho-T\,S(\rho)=-T\ln Z+T\,S(\rho\Vert\rho_\beta)
```

### Heat and work
- id: te.work
- kind: consequence
- rests on: te.boltz, qc.first

Let a system change so slowly that it stays in equilibrium. A change of the levels at fixed weights is then work, which for a change of the volume defines the pressure P. A change of the weights transfers heat together with the exchanged quantities, and the heat is the temperature times the change of the entropy.

```math
dE=\sum_ip_i\,dE_i+\sum_iE_i\,dp_i=-P\,dV+\delta Q+\sum_a\mu_a\,dN_a,\qquad \delta Q=T\,dS
```

### Imaginary time and the KMS condition
- id: te.quantum
- kind: consequence
- rests on: te.boltz, qd.heis!

The Gibbs weight is the evolution operator at an imaginary time. A state is thermal with respect to an evolution exactly when continuation through this time exchanges the order of any two operators in their expectation value.

```math
e^{-\beta H}=U(-i\hbar\beta),\qquad \langle A(t-i\hbar\beta)B\rangle_\beta=\langle BA(t)\rangle_\beta
```

### Path integral in imaginary time
- id: te.path
- kind: consequence
- rests on: te.quantum, te.Z, pl.paths

The partition function is a path integral over histories that are periodic in imaginary time τ with period ħβ. The Euclidean action gives the weight of each history.

```math
Z=\oint_{x(\hbar\beta)=x(0)}\mathcal D x\,e^{-S_E[x]/\hbar},\qquad iS[x]\big\vert_{t=-i\tau}=-S_E[x]
```
