# Part IV. Special relativity and classical fields

A finite invariant speed gives spacetime its causal structure and restricts local field dynamics. A global symmetry yields a conserved current. A symmetry that acts independently at every event yields an interaction.

## Relativity and causality

### Relativity principle
- id: gi.rel
- kind: requirement
- rests on: gi.homog

The laws of physics have the same form in all inertial frames.

### Inertial transformations
- id: sr.inert
- kind: consequence
- rests on: gi.rel

Homogeneity, isotropy and the relativity principle fix the transformations between inertial frames up to one constant K. A speed that is the same in all frames exists only for K ≥ 0. It is K^(−1/2), infinite for K = 0.

```math
x'=\gamma(x-vt),\qquad t'=\gamma(t-Kvx),\qquad \gamma=\frac{1}{\sqrt{1-Kv^2}}
```

### Invariant speed
- id: sr.c
- kind: postulate
- rests on: sr.inert

A finite speed c is the same in all inertial frames.

### Minkowski metric
- id: sr.inv
- kind: consequence
- rests on: sr.c

With K = 1/c² the transformations between inertial frames preserve the Minkowski interval between any two events, the points of spacetime. Repeated indices are summed.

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

The causal influence of an event is confined to its future light cone: the later events at timelike or null separation from it.

### Proper time
- id: sr.proper
- kind: definition
- rests on: sr.causal

An ideal clock measures the invariant length of its timelike worldline divided by c.

```math
d\tau = \frac{1}{c}\sqrt{-ds^2} = dt\,\sqrt{1 - \frac{v^2}{c^2}}
```

## Relativistic particles

### Poincaré symmetry
- id: sr.group
- kind: consequence
- rests on: sr.lorentz

The Poincaré group of Minkowski isometries has ten independent generators spanning translations, spatial rotations and Lorentz boosts.

### Poincaré algebra
- id: sr.poincare
- kind: consequence
- rests on: sr.group, hc.poisson, hc.angular

The conserved quantities of a closed system realize the algebra of the Poincaré group under the Poisson bracket. The bracket of two boost generators is a generator of rotations.

```math
\{K_i, P_j\} = -\frac{H}{c^2}\,\delta_{ij}, \qquad \{K_i, H\} = -P_i, \qquad \{K_i, K_j\} = -\frac{1}{c^2}\,\varepsilon_{ijk}\,J_k
```

### Four-momentum and mass shell
- id: sr.p4
- kind: consequence
- rests on: sr.poincare, sr.signal, lg.time

Four-momentum generates spacetime translations. Its norm is the only Poincaré invariant of a free structureless particle. Causality forbids a spacelike four-momentum, so the value of the norm is a constraint that defines the mass m ≥ 0.

```math
p^\mu=(E/c,\mathbf p),\qquad p_\mu p^\mu=-m^2c^2\quad\Longleftrightarrow\quad E^2=c^2\mathbf p^2+m^2c^4
```

### Free particle action
- id: sr.action
- kind: consequence
- rests on: sr.p4, sr.proper

Eliminating the momentum and the multiplier from the constrained action leaves, for a massive particle, an action proportional to proper time.

```math
S=\int\big[p_\mu\dot x^\mu-N(p_\mu p^\mu+m^2c^2)\big]\,d\lambda=-mc^2\int d\tau
```

### Low-speed limit
- id: tv.H
- kind: consequence
- rests on: sr.p4, sr.poincare, hc.eqs

At speeds far below c boosts leave time unchanged, and the total mass becomes their central charge with translations. The energy of a particle is its rest energy plus a kinetic energy quadratic in the momentum. An interaction energy V of the positions gives each particle a force equal to its negative gradient.

```math
\{K_i,P_j\}\simeq-\sum_am_a\,\delta_{ij},\qquad H\simeq\sum_a\Big(m_ac^2+\frac{\mathbf p_a^2}{2m_a}\Big)+V,\qquad m_a\ddot{\mathbf x}_a=-\nabla_aV
```

## Local fields

### Fields
- id: cf.field
- kind: definition
- rests on: hc.pairs!, sr.inv

A field assigns dynamical variables to the events of spacetime. Its degrees of freedom are counted by independent initial data at one instant.

### Locality
- id: cf.local
- kind: requirement
- rests on: cf.field, lg.action, sr.signal

Influence passes only between neighbouring events. The action is the integral of a density depending on the fields and finitely many derivatives at each event.

```math
S = \int \mathcal{L}\big(\phi,\ \partial_\mu\phi,\ldots\big)\;d^3x\,dt
```

### Lowest order in derivatives
- id: cf.order
- kind: requirement
- rests on: cf.local, hp.phase, lg.total

Each term of the density contains at most two derivatives. Up to a divergence the density then depends on first derivatives only, and a field with its momentum is a complete state.

```math
\mathcal L=\mathcal L(\phi,\partial_\mu\phi)
```

### Field equations
- id: cf.el
- kind: consequence
- rests on: cf.order, lg.el

Stationarity under compactly supported variations gives the field equations for a first-derivative action.

```math
\partial_\mu\,\frac{\partial\mathcal{L}}{\partial(\partial_\mu\phi)} = \frac{\partial\mathcal{L}}{\partial\phi}
```

### Canonical field momentum
- id: cf.energy
- kind: consequence
- rests on: cf.order, lg.pf

An invertible momentum–velocity relation allows a Legendre transform of the Lagrangian density, which gives the Hamiltonian.

```math
\pi=\frac{\partial\mathcal L}{\partial\dot\phi},\qquad H=\int(\pi\dot\phi-\mathcal L)\,d^3x
```

### Field symplectic form
- id: cf.symp
- kind: consequence
- rests on: cf.el, cf.energy, hc.area!, hc.props

Two variations of a solution define a conserved current. Its flux through a spacelike surface, divided by c, is the symplectic form of the field, constant when nothing crosses the boundary. The corresponding canonical brackets are local.

```math
\partial_\mu\big(\delta_1\phi\,\delta_2\pi^\mu-\delta_2\phi\,\delta_1\pi^\mu\big)=0,\quad \pi^\mu=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)},\quad \pi^0=c\,\pi,\qquad \Omega=\int\delta\phi\wedge\delta\pi\,d^3x,\qquad \{\phi(\mathbf x),\pi(\mathbf y)\}=\delta^3(\mathbf x-\mathbf y)
```

## Symmetries and currents

### Poincaré invariance of the action
- id: cf.lorentz
- kind: consequence
- rests on: cf.local, sr.group, gi.rel

By the relativity principle, translations and Lorentz transformations of spacetime and fields preserve the action. A scalar density without explicit dependence on the event suffices.

### Noether currents
- id: cf.noether
- kind: consequence
- rests on: cf.el, lg.noether

A continuous global field variation f that changes the Lagrangian density by the divergence of K yields a conserved current on solutions.

```math
j^\mu=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}f-K^\mu,\qquad \partial_\mu j^\mu=0
```

### Stress–energy tensor
- id: cf.T
- kind: consequence
- rests on: cf.noether, cf.lorentz, sr.p4

The four Noether currents of spacetime translations form the stress–energy tensor, encoding energy density, momentum density and their fluxes.

```math
T^{\mu\nu}=\eta^{\mu\nu}\mathcal L-\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\,\partial^\nu\phi,\qquad \partial_\mu T^{\mu\nu}=0
```

### Internal symmetry and charge
- id: cf.charge
- kind: consequence
- rests on: cf.noether, cf.symp

A continuous global symmetry that acts on the field values alone, an internal symmetry, yields a conserved charge when the current has no net boundary flux. The charge generates the symmetry.

```math
Q=\frac1c\int j^0\,d^3x,\qquad \frac{dQ}{dt}=0,\qquad \{\phi,Q\}=\delta\phi
```

### Noether’s second theorem
- id: cf.identity
- kind: consequence
- rests on: cf.el, lg.total

Invariance of an action under transformations with arbitrary local parameters imposes identities among its variational derivatives Eₐ, whether or not the field equations hold.

```math
\delta\phi^a=R^a\chi+R^{a\mu}\partial_\mu\chi\quad\Longrightarrow\quad E_a R^a-\partial_\mu(E_aR^{a\mu})\equiv0
```

### Constraints and boundary charges
- id: cf.bound
- kind: consequence
- rests on: cf.identity, cf.noether, cf.symp, lg.phys

On solutions the Noether current of a symmetry with arbitrary local parameters is the divergence of an antisymmetric tensor, so its charge is a flux through the boundary. Transformations that vanish at the boundary are generated by constraints and are null directions of the restricted symplectic form.

```math
j_\chi^\mu=\partial_\nu k_\chi^{\mu\nu},\qquad k_\chi^{\mu\nu}=-k_\chi^{\nu\mu}
```

## Scalar fields

### Canonical scalar field
- id: cf.scalar
- kind: consequence
- rests on: cf.el, cf.lorentz

For one real scalar field with positive kinetic energy, a redefinition of the field brings the action to a form in which only the potential remains free.

```math
\mathcal L=-\tfrac12\partial_\mu\phi\,\partial^\mu\phi-V(\phi),\qquad \partial_\mu\partial^\mu\phi=V'(\phi)
```

### Causal propagation
- id: cf.cauchy
- kind: consequence
- rests on: cf.scalar, sr.causal

The field and its momentum on a spacelike surface determine the solution at every event whose inextendible causal curves all meet the surface. A change of these data has no effect outside its light cones.

### Free field modes
- id: cf.osc
- kind: consequence
- rests on: cf.scalar, cf.energy, tv.osc

A free scalar with quadratic potential decomposes into independent normal modes. Each nonzero-frequency mode is a harmonic oscillator.

```math
V=\tfrac12\kappa^2\phi^2,\qquad \omega_{\mathbf k}^2=c^2(\mathbf k^2+\kappa^2)
```

### Spontaneous symmetry breaking
- id: cf.ssb
- kind: consequence
- rests on: cf.charge, cf.osc

A symmetry of the action is spontaneously broken when a field of least energy, a vacuum, is not invariant under it. Each broken generator T_a of a continuous global internal symmetry then gives a mode with ω = c|k|, tangent to the orbit of vacua.

```math
\mathcal L=-\tfrac12\partial_\mu\phi_m\,\partial^\mu\phi_m-V(\phi),\qquad T_a\phi_0\neq0,\qquad \frac{\partial^2V}{\partial\phi_m\,\partial\phi_n}\bigg|_{\phi_0}(T_a\phi_0)_n=0
```

## Gauge fields

### Gauge connection
- id: gt.local
- kind: consequence
- rests on: cf.charge, cf.local!

If an internal symmetry acts independently at every event, comparing a field at neighbouring events requires a connection A_μ, which acts on the field with a coupling g. The covariant derivative then transforms in the same representation as the field.

```math
D_\mu=\partial_\mu-igA_\mu,\qquad \phi\mapsto U\phi,\quad A_\mu\mapsto UA_\mu U^{-1}-\frac ig(\partial_\mu U)U^{-1}\quad\Longrightarrow\quad D_\mu\phi\mapsto UD_\mu\phi
```

### Curvature and Bianchi identity
- id: eg.F
- kind: definition
- rests on: gt.local

The commutator of covariant derivatives defines the curvature of the connection, or field strength. It measures how transport depends on the path and obeys the Bianchi identity.

```math
[D_\mu,D_\nu]=-igF_{\mu\nu},\qquad F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu-ig[A_\mu,A_\nu],\qquad D_{[\lambda}F_{\mu\nu]}=0
```

### Yang–Mills action
- id: gt.ym
- kind: consequence
- rests on: eg.F, cf.lorentz, cf.order!

Locality, Lorentz and gauge invariance and the lowest order in derivatives leave the action of the connection, up to a divergence, one term for each factor of a compact group. It is quadratic in the curvature and has a coupling of its own. For a non-Abelian group it makes the gauge field interact with itself.

```math
\mathcal L=-\tfrac14F^a_{\mu\nu}F^{a\,\mu\nu}+\mathcal L_{\rm matter}(\phi,D_\mu\phi)
```

### Gauge field equations
- id: gt.eq
- kind: consequence
- rests on: gt.ym, cf.el

Stationarity under variations of the connection gives field equations sourced by the matter current. Their time component, Gauss’s law, is a constraint on the initial data.

```math
D_\mu F^{\nu\mu}=J^\nu,\qquad J^{a\,\nu}=\frac{\partial\mathcal L_{\rm matter}}{\partial A^a_\nu}
```

### Conservation of the source
- id: eg.cons
- kind: consequence
- rests on: gt.eq, cf.identity

Gauge invariance of the matter action implies covariant conservation of its current on solutions of the matter equations. The gauge field equations require the same conservation law of their source.

```math
D_\nu J^\nu=0
```

### Gauss’s law and charge
- id: gt.gauss
- kind: consequence
- rests on: gt.eq, cf.bound

Gauss’s law is the constraint that generates gauge transformations. Those that do not vanish at the boundary carry a charge, the flux of the field through it.

```math
\delta A_\mu=-D_\mu\chi,\qquad Q[\chi]=\frac1c\oint_{\partial\Sigma}\chi^aF^{a\,0i}\,dS_i
```

### Radiative degrees of freedom
- id: ec.dof
- kind: consequence
- rests on: gt.gauss, gt.eq, sr.c

Gauss’s constraint and gauge freedom leave each free gauge field with two independent transverse polarizations, which propagate at the invariant speed in vacuum.

```math
k_iF^{a\,0i}=0,\qquad \omega^2=c^2\mathbf k^2
```

## Electromagnetism

### Electromagnetic coupling
- id: eg.A
- kind: definition
- rests on: gt.local, sr.action

The electromagnetic potential A_μ is the connection of a one-parameter phase symmetry. The electric four-current is the response of the matter action to it. A point charge q couples through the integral of the potential along its worldline.

```math
\delta S_{\rm matter}=\int J^\mu\,\delta A_\mu\,d^3x\,dt,\qquad J^\mu=(c\rho,\mathbf j),\qquad S_{\rm point}=q\int A_\mu\,dx^\mu
```

### Electromagnetic gauge freedom
- id: eg.gauge
- kind: consequence
- rests on: eg.A, lg.total

A gradient shift of the potential changes the worldline action by an endpoint term and preserves the local equations of motion.

```math
A_\mu\mapsto A_\mu+\partial_\mu\chi,\qquad \Delta S_{\rm point}=q(\chi_f-\chi_i)
```

### Maxwell equations
- id: eg.src
- kind: consequence
- rests on: eg.A, gt.eq

For an Abelian phase symmetry the field strength is itself gauge invariant. Its components are the electric and magnetic fields. In SI units its field equations and the Bianchi identity are Maxwell’s equations.

```math
\mathcal L=-\frac{1}{4\mu_0}F_{\mu\nu}F^{\mu\nu}+\mathcal L_{\rm matter},\qquad E_i=cF_{i0},\quad B_i=\tfrac12\varepsilon_{ijk}F_{jk},\qquad \partial_\mu F^{\nu\mu}=\mu_0 J^\nu,\qquad \nabla\cdot\mathbf E=\rho/\varepsilon_0,\qquad \varepsilon_0\mu_0=c^{-2}
```

### Coulomb interaction
- id: ec.coulomb
- kind: consequence
- rests on: eg.src

In three spatial dimensions the static electromagnetic interaction energy of two point charges falls inversely with their separation.

```math
V(r)=\frac{q_1q_2}{4\pi\varepsilon_0r}
```
