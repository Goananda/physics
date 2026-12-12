# Part III. Statistical mechanics

Microscopic evolution preserves information. Entropy growth depends on the macroscopic description and the initial state.

## Macrostates and entropy

### Microstates and macrostates
- id: en.micro
- kind: definition
- rests on: hp.phase, qp.basis, pl.count

A macrostate groups microstates with identical macroscopic data. Its multiplicity W is a phase volume in reference cells or a quantum subspace dimension.

### Statistical entropy
- id: en.S
- kind: definition
- rests on: en.micro, qc.S

Fine-grained entropy depends on the full distribution or density operator. Boltzmann entropy depends on the macrostate. Entropies use k_B = 1.

```math
S_{\rm cl}=-\int f\ln f\,d\Gamma,\qquad S_{\rm q}=-\operatorname{Tr}(\rho\ln\rho),\qquad S_B(M)=\ln W(M)
```

### Conservation of fine-grained entropy
- id: en.exact
- kind: consequence
- rests on: en.S, hc.liouville, qd.unitary!, qc.mixed

Hamiltonian evolution preserves phase volume. Unitary evolution preserves the density operator’s spectrum. Both preserve fine-grained entropy.

## Equilibrium ensembles

### Microcanonical measure
- id: en.equal
- kind: postulate
- rests on: en.micro, hc.liouville, sl.obs

At fixed conserved quantities, equilibrium assigns normalized Liouville measure to the accessible shell or uniform quantum weight on its subspace.

### Equilibrium macrostate
- id: en.equil
- kind: definition
- rests on: en.equal, en.S

The equilibrium macrostate maximizes statistical weight and hence Boltzmann entropy under the imposed constraints.

```math
\Pr(M)\propto W(M)=e^{S_B(M)}
```

### Temperature
- id: te.T
- kind: definition
- rests on: en.equil

Inverse temperature is the energy derivative of equilibrium entropy at fixed volume and particle number.

```math
\beta=\frac{1}{T}=\left(\frac{\partial S}{\partial E}\right)_{V,N}
```

### Thermal equilibrium
- id: te.eq
- kind: consequence
- rests on: te.T, en.equil

For weakly coupled systems exchanging energy, an interior maximum of total entropy at fixed total energy requires equal temperatures.

### Canonical distribution
- id: te.boltz
- kind: consequence
- rests on: te.T, en.equal

Weak coupling to a reservoir at fixed temperature gives each microstate a Boltzmann weight.

```math
p_i=Z^{-1}e^{-\beta E_i},\qquad Z=\sum_i e^{-\beta E_i}
```

### Partition function
- id: te.Z
- kind: consequence
- rests on: te.boltz

The logarithm of the partition function generates energy cumulants. Canonical heat capacity is nonnegative for a fixed Hamiltonian.

```math
F=-T\ln Z,\qquad S=(1-\beta\partial_\beta)\ln Z,\qquad \langle E\rangle=-\partial_\beta\ln Z,\qquad C_V=\frac{\operatorname{Var}(E)}{T^2}
```

### Gibbs states and the KMS condition
- id: te.quantum
- kind: consequence
- rests on: te.Z, qc.mixed, qd.heis

In a Gibbs state, cyclicity of the trace relates opposite operator orderings by analytic continuation in time.

```math
\rho_\beta=\frac{e^{-\beta H}}{\operatorname{Tr}e^{-\beta H}},\qquad \langle A(t-i\hbar\beta)B\rangle_\beta=\langle BA(t)\rangle_\beta
```

### Thermodynamic identity
- id: te.work
- kind: consequence
- rests on: te.Z, te.T

For a simple compressible system, temperature, pressure and chemical potential are conjugate to entropy, volume and particle number.

```math
dE = T\,dS - P\,dV + \mu\,dN
```

### Grand canonical ensemble
- id: qg.mu
- kind: consequence
- rests on: te.boltz, te.work

Exchange of energy and particles with a reservoir at fixed temperature and chemical potential gives grand canonical microstate weights.

```math
p_i\propto e^{-\beta(E_i-\mu N_i)}
```

## The thermodynamic arrow

### Past boundary condition
- id: en.low
- kind: requirement
- rests on: en.micro, en.S

The thermodynamic arrow assumes typical microscopic data within a low-entropy past macrostate and no corresponding future constraint.

### Statistical second law
- id: en.second
- kind: consequence
- rests on: en.exact, en.low, en.equil, tv.rev

With sufficient mixing, typical low-entropy preparations evolve toward macrostates of larger multiplicity, even under time-reversal invariant dynamics.
