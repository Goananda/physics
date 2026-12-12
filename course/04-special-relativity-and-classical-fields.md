# Part IV. Special relativity and classical fields

A common causal structure restricts local field dynamics. Continuous symmetries imply conservation laws and constraints.

## Lorentz symmetry and causality

### Invariant speed
- id: sr.c
- kind: postulate
- rests on: gi.rel, gi.homog

All inertial frames obey the same physical laws and share a finite invariant speed c.

### Minkowski metric
- id: sr.inv
- kind: consequence
- rests on: sr.c, gi.homog

Homogeneity, isotropy and the relativity principle with a common invariant speed fix the Minkowski interval in identical units.

```math
\Delta s^2=\eta_{\mu\nu}\Delta x^\mu\Delta x^\nu,\qquad x^\mu=(ct,\mathbf x),\qquad \eta=\operatorname{diag}(-1,1,1,1)
```

### Lorentz transformations
- id: sr.lorentz
- kind: consequence
- rests on: sr.inv

Lorentz transformations preserve the metric. Boosts mix space and time, making simultaneity at a distance frame dependent.

```math
\Lambda^{\mathsf T}\eta\Lambda=\eta,\qquad a'^\mu=\Lambda^\mu{}_\nu a^\nu
```

### Causal order
- id: sr.causal
- kind: consequence
- rests on: sr.lorentz

Frames sharing a time orientation agree on the order of timelike and null separations. Spacelike separations admit either time order.

```math
\Delta s^2<0\ \text{timelike},\qquad \Delta s^2=0\ \text{null},\qquad \Delta s^2>0\ \text{spacelike}
```

### Relativistic causality
- id: sr.signal
- kind: requirement
- rests on: sr.causal

The causal influence of an event is confined to the interior and boundary of its future light cone.

### Proper time
- id: sr.proper
- kind: definition
- rests on: sr.inv

An ideal clock measures the invariant length of its timelike worldline divided by c.

```math
d\tau = \frac{1}{c}\sqrt{-ds^2} = dt\,\sqrt{1 - \frac{v^2}{c^2}}
```

### Poincaré symmetry
- id: sr.group
- kind: consequence
- rests on: sr.lorentz

The Poincaré group of Minkowski isometries has ten independent generators spanning translations, spatial rotations and Lorentz boosts.

## Relativistic particle dynamics

### Free particle action
- id: sr.action
- kind: requirement
- rests on: sr.proper, sr.group, lg.action, gi.free, lg.repar

For a free massive point particle, Poincaré and reparametrization invariance fix the first-derivative action up to normalization and boundary terms.

```math
S=-mc^2\int d\tau
```

### Four-momentum and mass shell
- id: sr.p4
- kind: consequence
- rests on: sr.action, lg.pf, lg.noether

Four-momentum generates spacetime translations. Its norm fixes the mass shell, with rest energy mc² for massive particles and null momentum for massless particles.

```math
p^\mu=(E/c,\mathbf p),\qquad p_\mu p^\mu=-m^2c^2\quad\Longleftrightarrow\quad E^2=c^2\mathbf p^2+m^2c^4
```

### Poincaré algebra
- id: sr.poincare
- kind: consequence
- rests on: sr.p4, gi.boost, sr.group

Noncollinear boosts generate rotations through their commutator. In the nonrelativistic limit the boost–momentum bracket recovers the Galilean mass term.

```math
\{K_i, P_j\} = -\frac{H}{c^2}\,\delta_{ij}, \qquad \{K_i, H\} = -P_i, \qquad \{K_i, K_j\} = -\frac{1}{c^2}\,\varepsilon_{ijk}\,L_k
```

## Fields, currents and symmetries

### Fields
- id: cf.field
- kind: definition
- rests on: hp.phase

A field assigns dynamical variables to spacetime events. Its independent initial data are subject to constraints and gauge equivalence.

### Locality
- id: cf.local
- kind: requirement
- rests on: cf.field, lg.action

The action is the integral of a density depending on the fields and finitely many derivatives at each event.

```math
S = \int \mathcal{L}\big(\phi,\ \partial_\mu\phi\big)\;d^3x\,dt
```

### Lorentz invariance of the action
- id: cf.lorentz
- kind: requirement
- rests on: cf.local, sr.lorentz, gi.rel

Lorentz transformations of spacetime and fields preserve the action. A scalar Lagrangian density suffices for invariance.

### Field equations
- id: cf.el
- kind: consequence
- rests on: cf.lorentz, lg.el

Stationarity under compactly supported variations gives the field equations for a first-derivative action.

```math
\partial_\mu\,\frac{\partial\mathcal{L}}{\partial(\partial_\mu\phi)} = \frac{\partial\mathcal{L}}{\partial\phi}
```

### Noether currents
- id: cf.noether
- kind: consequence
- rests on: cf.el, lg.noether

A continuous global field variation f that changes the Lagrangian density by the divergence of K yields a conserved current on solutions.

```math
j^\mu=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}f-K^\mu,\qquad \partial_\mu j^\mu=0
```

### Noether’s second theorem
- id: cf.identity
- kind: consequence
- rests on: cf.el, lg.total

Gauge invariance under arbitrary local parameters imposes identities among the variational derivatives Eₐ before the field equations are imposed.

```math
\delta\phi^a=R^a\chi+R^{a\mu}\partial_\mu\chi\quad\Longrightarrow\quad E_a R^a-\partial_\mu(E_aR^{a\mu})\equiv0
```

### Canonical scalar field
- id: cf.scalar
- kind: definition
- rests on: cf.el

A real scalar with a canonical kinetic term obeys a Lorentz-invariant wave equation with a local potential.

```math
\mathcal L=-\tfrac12\partial_\mu\phi\,\partial^\mu\phi-V(\phi),\qquad \partial_\mu\partial^\mu\phi=V'(\phi)
```

### Canonical field momentum
- id: cf.energy
- kind: consequence
- rests on: cf.el, lg.pf

For a regular field theory the Legendre transform of the Lagrangian density determines the Hamiltonian.

```math
\pi=\frac{\partial\mathcal L}{\partial\dot\phi},\qquad H=\int(\pi\dot\phi-\mathcal L)\,d^3x
```

### Field symplectic form
- id: cf.symp
- kind: consequence
- rests on: cf.energy, hc.area!, hc.props

With vanishing boundary flux, evolution preserves the symplectic pairing of linearized solutions. The corresponding canonical brackets are local.

```math
\Omega=\int\delta\phi\wedge\delta\pi\,d^3x,\qquad \{\phi(\mathbf x),\pi(\mathbf y)\}=\delta^3(\mathbf x-\mathbf y)
```

### Free field modes
- id: cf.osc
- kind: consequence
- rests on: cf.scalar, cf.energy, tv.osc

A free scalar with quadratic potential decomposes into independent normal modes. Each nonzero-frequency mode is a harmonic oscillator.

```math
V=\tfrac12\kappa^2\phi^2,\qquad \omega_{\mathbf k}^2=c^2(\mathbf k^2+\kappa^2)
```

### Stress–energy tensor
- id: cf.T
- kind: consequence
- rests on: cf.noether, sr.lorentz

The four Noether currents of spacetime translations form the stress–energy tensor, encoding energy density, momentum density and their fluxes.

```math
\partial_\mu T^{\mu\nu}=0
```

### Internal symmetry and charge
- id: cf.charge
- kind: consequence
- rests on: cf.noether

A continuous global internal symmetry yields a conserved charge when the current has no net boundary flux.

```math
Q=\frac1c\int j^0\,d^3x,\qquad \frac{dQ}{dt}=0
```

### Spontaneous symmetry breaking
- id: cf.ssb
- kind: consequence
- rests on: cf.charge, cf.scalar

In a relativistic scalar theory, spontaneous breaking of a continuous global internal symmetry produces massless Goldstone modes tangent to the vacuum orbit.

## Electromagnetic gauge theory

### Electromagnetic coupling
- id: eg.A
- kind: postulate
- rests on: sr.action, cf.field, sr.lorentz

The electromagnetic potential couples linearly to the electric four-current. A point charge couples through the integral along its worldline.

```math
S_{\rm int}=\int J^\mu A_\mu\,d^3x\,dt,\qquad J^\mu=(c\rho,\mathbf j),\qquad S_{\rm point}=e\int A_\mu\,dx^\mu
```

### Electromagnetic gauge freedom
- id: eg.gauge
- kind: consequence
- rests on: eg.A, lg.total

A gradient shift of the potential changes the worldline action by an endpoint term and preserves the local equations of motion.

```math
A_\mu\mapsto A_\mu+\partial_\mu\chi,\qquad \Delta S_{\rm point}=e(\chi_f-\chi_i)
```

### Field strength and Bianchi identity
- id: eg.F
- kind: definition
- rests on: eg.gauge

The electric and magnetic fields are components of the gauge-invariant curvature of the potential. Its exterior derivative vanishes identically.

```math
F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu,\qquad \partial_{[\lambda}F_{\mu\nu]}=0
```

### Charge conservation
- id: eg.cons
- kind: consequence
- rests on: eg.gauge, cf.identity

Gauge invariance of the coupling to a prescribed current under compactly supported transformations is equivalent to local charge conservation.

```math
\partial_\mu J^\mu=0
```

### Maxwell action
- id: eg.action
- kind: postulate
- rests on: eg.F, cf.lorentz

The Maxwell action combines the quadratic Lorentz scalar of field strength with the source coupling.

```math
\mathcal L=-\frac{1}{4\mu_0}F_{\mu\nu}F^{\mu\nu}+J^\mu A_\mu
```

### Maxwell equations
- id: eg.src
- kind: consequence
- rests on: eg.action, cf.el, eg.cons

Variation of the potential gives the sourced Maxwell equations. The time component is a constraint on initial data.

```math
\partial_\mu F^{\nu\mu}=\mu_0 J^\nu,\qquad \nabla\cdot\mathbf E=\rho/\varepsilon_0,\qquad \varepsilon_0\mu_0=c^{-2}
```

### Coulomb interaction
- id: ec.coulomb
- kind: consequence
- rests on: eg.src

In three spatial dimensions the static electromagnetic interaction energy of two point charges falls inversely with their separation.

```math
V(r)=\frac{e_1 e_2}{4\pi\varepsilon_0r}
```

### Radiative degrees of freedom
- id: ec.dof
- kind: consequence
- rests on: eg.src, eg.F, eg.gauge, sr.c

Gauss’s constraint and gauge freedom leave two independent transverse polarizations propagating at the invariant speed in vacuum.

```math
\vec k\cdot\vec E=0,\qquad \omega^2=c^2|\vec k|^2
```
