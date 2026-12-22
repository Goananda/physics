# Part VII. Cosmology

On large scales the universe is homogeneous and isotropic. Its expansion links the thermal history of matter to the growth of structure. The hypothesis of inflation traces this structure back to vacuum fluctuations.

## Homogeneous and isotropic geometry

### Observed isotropy
- id: ex.iso
- kind: experiment
- rests on: sr.lorentz

After correction for the motion of the observer, the microwave radiation of the sky is isotropic to a few parts in 10⁵.

### Cosmological principle
- id: ex.principle
- kind: postulate
- rests on: ex.iso, gg.metric

The large-scale isotropy seen from here holds at every place. In one cosmic rest frame the geometry of space and the distribution of matter are therefore homogeneous and isotropic.

### FLRW metric
- id: ex.metric
- kind: consequence
- rests on: ex.principle, gg.curv

Spatial homogeneity and isotropy leave one scale factor and a constant curvature sign k.

```math
ds^2=-c^2dt^2+a^2(t)\left(\frac{dr^2}{1-kr^2}+r^2d\Omega^2\right),\qquad k\in\{-1,0,1\}
```

### Hubble expansion rate
- id: ex.hubble
- kind: consequence
- rests on: ex.metric

Worldlines at rest in the cosmic rest frame are comoving. The proper distance d between two of them is the scale factor times their constant comoving distance χ.

```math
d=a\,\chi,\qquad \dot d=H\,d,\qquad H=\frac{\dot a}{a}
```

### Cosmological redshift
- id: ex.redshift
- kind: consequence
- rests on: ex.hubble, gg.geodesic

The momentum of a free particle measured by comoving observers falls in inverse proportion to the scale factor. The wavelength of light grows in proportion to it.

```math
p\propto\frac1a,\qquad 1 + z = \frac{\lambda_{\text{observed}}}{\lambda_{\text{emitted}}} = \frac{a(t_0)}{a(t)}
```

### Distance and redshift
- id: ex.distance
- kind: consequence
- rests on: ex.hubble, ex.redshift

The comoving distance χ crossed by light depends on the expansion rate at every redshift on its way. Distances measured against redshift therefore reveal the history of the expansion.

```math
a(t_0)\,\chi(z)=\int_0^z\frac{c\,dz'}{H(z')}
```

### Observed expansion
- id: ex.expands
- kind: experiment
- rests on: ex.distance

The redshift of nearby galaxies grows in proportion to their distance, so the universe is expanding today.

```math
cz\simeq H_0 d,\qquad H_0>0
```

### Hubble radius
- id: ex.radius
- kind: definition
- rests on: ex.hubble

At the distance c/H, the Hubble radius, comoving worldlines recede at the speed c. Divided by the scale factor it is the comoving Hubble radius, which grows while the expansion decelerates and shrinks while the expansion accelerates.

```math
\frac{c}{aH}=\frac c{\dot a},\qquad \frac{d}{dt}\frac{c}{aH}=-\frac{c\,\ddot a}{\dot a^2}
```

### Cosmological horizons
- id: ex.age
- kind: consequence
- rests on: ex.hubble, gg.past, gg.geodesic

A comoving observer at the time t can have been influenced only from within the comoving distance χ_p, the particle horizon. What happens at that time can influence the observer later only from within the comoving distance χ_e, the future horizon. Each of them exists when its integral converges, where t_i is the beginning of time and t_end its end.

```math
\chi_{\rm p}(t)=\int_{t_i}^t\frac{c\,dt'}{a(t')},\qquad \chi_{\rm e}(t)=\int_t^{t_{\rm end}}\frac{c\,dt'}{a(t')}
```

## Expansion and matter content

### Continuity equation
- id: ex.energy
- kind: consequence
- rests on: ex.principle, ex.hubble, ge.T, ge.cons!

Homogeneity and isotropy allow only the stress–energy of a perfect fluid at rest, with a density ρ and a pressure p that depend on time alone. Local conservation governs the density. A constant parameter w gives a power law.

```math
\dot\rho+3H(\rho+p/c^2)=0,\qquad p=w\rho c^2\ \Longrightarrow\ \rho\propto a^{-3(1+w)}
```

### Friedmann equations
- id: ex.friedmann
- kind: consequence
- rests on: ex.metric!, ge.bianchi, ge.newton, ge.lambda, ex.energy

The constraint component of Einstein’s equations ties the expansion rate to the total density, vacuum energy included, and to the spatial curvature. With the continuity equation it determines the acceleration.

```math
H^2 = \frac{8\pi G}{3}\,\rho - \frac{kc^2}{a^2}, \qquad \frac{\ddot a}{a} = -\frac{4\pi G}{3}\Big(\rho + \frac{3p}{c^2}\Big)
```

### Density and spatial curvature
- id: ex.critical
- kind: consequence
- rests on: ex.friedmann, ex.radius

The relative departure of the total density from the critical density measures spatial curvature. It is proportional to the square of the comoving Hubble radius.

```math
\rho_c = \frac{3H^2}{8\pi G}, \qquad \Omega = \frac{\rho}{\rho_c}, \qquad \Omega - 1 = k\left(\frac{c}{aH}\right)^2
```

### Cosmic density scaling
- id: ex.kinds
- kind: consequence
- rests on: ex.energy, ex.redshift, ge.lambda

The densities of pressureless matter, radiation and vacuum energy, each conserved separately, follow different powers of the scale factor, so their shares change during the expansion.

```math
\rho_m\propto a^{-3},\qquad \rho_r\propto a^{-4},\qquad \rho_\Lambda=\mathrm{const}
```

### Classical initial singularity
- id: ex.bang
- kind: consequence
- rests on: ex.kinds, ex.friedmann, ex.expands

Gravity decelerates an expansion that matter or radiation dominates, and their share of the density grows toward the past. Followed back from any moment at which they dominated, the observed expansion therefore reaches a = 0 and infinite density a finite proper time earlier.

## Thermal fields

### Bose–Einstein and Fermi–Dirac distributions
- id: qg.dist
- kind: consequence
- rests on: te.boltz, qc.pauli, qf.particles

Equilibrium occupation numbers of free modes depend on exchange statistics, with the minus sign for bosons and the plus sign for fermions.

```math
\langle n\rangle = \frac{1}{e^{(\varepsilon - \mu)/T} \mp 1}
```

### Planck spectrum
- id: qg.planck
- kind: consequence
- rests on: qg.dist, pl.count, gt.quanta!, gt.qed

No conservation law fixes the number of photons, so their chemical potential vanishes in equilibrium. Their two transverse polarizations give the Planck spectrum, the energy density u_ω per unit angular frequency.

```math
u_\omega=\frac{\hbar\omega^3}{\pi^2c^3}\frac{1}{e^{\hbar\omega/T}-1}
```

### Relativistic thermal matter
- id: qg.rel
- kind: consequence
- rests on: qg.dist, pl.count, sr.p4, te.work, te.eq

For an ideal ultrarelativistic gas at common temperature and negligible chemical potentials, each fermionic degree of freedom contributes 7/8 of the bosonic energy density.

```math
u=\frac{\pi^2}{30}\left(g_b+\tfrac78 g_f\right)\frac{T^4}{(\hbar c)^3},\qquad p=\frac u3,\qquad s=\frac{4u}{3T}
```

### Thermal phases
- id: te.order
- kind: consequence
- rests on: te.free, qg.rel, cf.ssb, sm.ewsb

In equilibrium the phase of least free energy is realized. The symmetric phase has more quanta of small mass and hence more entropy, so above a temperature of the order of the breaking scale the electroweak symmetry is restored.

## Thermal history

### Thermal expansion history
- id: he.T
- kind: consequence
- rests on: qg.rel, ex.kinds, ex.friedmann, ex.expands

An expansion slow enough to keep equilibrium conserves the comoving entropy, so the expanding universe was hotter in the past. During radiation domination with negligible curvature the temperature fixes the expansion rate.

```math
sa^3=\mathrm{const},\qquad H^2\simeq\frac{8\pi G}{3c^2}\,u(T)
```

### Thermal freeze-out
- id: he.freeze
- kind: consequence
- rests on: he.T, en.relax, te.eq, in.measured

A reaction ceases to maintain equilibrium when its rate per particle Γ falls below the expansion rate. The rate Γ is the density n of partners times the mean product of the cross section σ and the relative speed v.

```math
\Gamma=n\langle\sigma v\rangle\sim H
```

### Primordial nucleosynthesis
- id: he.bbn
- kind: experiment
- rests on: he.freeze, sm.weak, gt.confine, sm.accidental

The observed primordial abundances of helium and deuterium agree with nuclear reactions after weak freeze-out in a radiation-dominated universe. They fix the ratio of baryons to photons.

```math
n_B/n_\gamma\simeq6\times10^{-10}
```

### Sakharov conditions
- id: he.baryo
- sources: [Electroweak transition](https://arxiv.org/abs/hep-ph/9605288) · [CP violation](https://arxiv.org/abs/hep-ph/9312215)
- kind: consequence
- rests on: in.cpt, te.boltz, qf.anti, he.freeze, he.bbn, sm.accidental!, sm.mixing, te.order

Under CPT invariance a baryon asymmetry can arise from a symmetric state only if baryon number, C and CP are violated and equilibrium is lost. The Standard Model violates baryon number at high temperature, but its CP violation is too weak and its electroweak transition too smooth to produce the observed asymmetry.

### Recombination
- id: he.recomb
- kind: consequence
- rests on: ch.atom, he.freeze, he.bbn

Photons vastly outnumber baryons, so electrons and nuclei combine into atoms only at temperatures far below the binding energy. The photons then scatter for the last time.

### Cosmic microwave background
- id: he.cmb
- kind: experiment
- rests on: he.recomb, qg.planck, ex.redshift, ex.iso

The microwave radiation of the sky has a Planck spectrum. It is the radiation of the hot plasma, redshifted since its last scattering.

## Growth of structure and matter content

### Microwave anisotropies
- id: he.aniso
- sources: [Planck 2018](https://arxiv.org/abs/1807.06209) · [Adiabatic fluctuations beyond the horizon](https://arxiv.org/abs/astro-ph/0302225)
- kind: experiment
- rests on: he.cmb, ex.radius, ex.distance, ex.critical

The observed angular scale of the sound waves of the plasma shows that space is nearly flat. The density perturbations that excited them were adiabatic, that is, common to all species. They were nearly scale-invariant and already correlated beyond the Hubble radius at last scattering.

### Gravitational growth of perturbations
- id: if.growth
- kind: consequence
- rests on: ex.friedmann, ex.radius, gg.newton, ge.cons

Well inside the Hubble radius the linear density contrast δ of clustering pressureless matter grows by its own gravity against the drag of the expansion.

```math
\ddot\delta+2H\dot\delta-4\pi G\rho_m\delta=0
```

### Dark matter
- id: he.dm
- sources: [Planck 2018](https://arxiv.org/abs/1807.06209)
- kind: experiment
- rests on: he.aniso, he.bbn, if.growth, gg.geodesic

Within general relativity, the deflection of light, the growth of structure and the microwave anisotropies require cold dark matter, pressureless matter that does not interact with light. Its density is about five times the baryon density that nucleosynthesis allows.

### Late cosmic acceleration
- id: he.de
- sources: [Supernovae](https://arxiv.org/abs/astro-ph/9805201) · [Baryon acoustic oscillations](https://arxiv.org/abs/2503.14738)
- kind: experiment
- rests on: ex.friedmann, ex.distance

Distances measured against redshift show that the expansion has accelerated in recent cosmic time. In general relativity this requires a sufficiently negative total pressure.

```math
\rho+3p/c^2<0
```

### The ΛCDM model
- id: he.lcdm
- kind: definition
- rests on: he.dm, he.de, he.bbn, he.aniso, ge.lambda

Flat ΛCDM combines radiation, baryons, cold dark matter and a cosmological constant with nearly scale-invariant primordial perturbations.

### The gravitational arrow of time
- id: if.arrow
- kind: consequence
- rests on: en.low, en.second, he.cmb, if.growth

At last scattering the radiation was in equilibrium and the matter nearly uniform. The low entropy of the past state therefore lay in the absence of gravitational clustering, which has raised the entropy since.

## Quantum fields on a curved spacetime

### Quantum field on a given spacetime
- id: qf.curved
- kind: consequence
- rests on: qf.weyl, ge.symp

On a given spacetime the symplectic form fixes the commutators of a free quantum field, whatever the Cauchy surface and before any choice of a vacuum.

```math
[\Omega(u,\hat\phi),\Omega(v,\hat\phi)]=i\hbar\,\Omega(u,v)
```

### Mode normalization and vacuum choice
- id: if.modes
- kind: consequence
- rests on: qf.curved, qf.free, qf.particles, qf.reps, ge.killing

The modes of a field are complex solutions of positive norm that form a complete set together with their conjugates. Each choice of modes defines a vacuum, the state that their operators a_i annihilate. A timelike Killing vector singles out the modes of positive frequency. A general spacetime has no symmetry, and then no vacuum, and no notion of particle, is preferred.

```math
(u,v)=\frac i\hbar\,\Omega_\Sigma(u^*,v),\qquad (u_i,u_j)=\delta_{ij},\quad (u_i,u_j^*)=0,\qquad \hat\phi=\sum_i\big(a_iu_i+a_i^\dagger u_i^*\big),\quad a_i\vert0\rangle=0
```

### Local vacuum
- id: if.local
- kind: requirement
- rests on: if.modes, gg.equiv, qf.two

At ever shorter distances the field correlations of every physical state approach those of the Minkowski vacuum.

```math
\langle\phi(x)\phi(y)\rangle\simeq\frac{\hbar c}{4\pi^2\,\Delta s^2}\qquad(\Delta s\to0)
```

### Bogoliubov transformations
- id: if.mix
- sources: [Canonical transformations in cosmology](https://arxiv.org/abs/1910.01916)
- kind: consequence
- rests on: if.modes, ho.ladder

The operators of two choices of modes are related by a canonical transformation that can mix creation and annihilation. The vacuum of one choice then contains quanta of the other.

```math
b=\alpha a+\beta a^\dagger,\quad \alpha\alpha^\dagger-\beta\beta^\dagger=I,\quad \alpha\beta^{\mathsf T}=\beta\alpha^{\mathsf T},\quad \langle b_i^\dagger b_i\rangle_{0_a}=(\beta\beta^\dagger)_{ii}
```

### Vacuum fluctuation spectrum
- id: if.seed
- sources: [Mode functions](https://arxiv.org/abs/0907.5424)
- kind: consequence
- rests on: if.modes, ex.metric, cf.scalar, qf.two!

For a free scalar in a homogeneous, isotropic vacuum on flat spatial slices, the normalized modes fix the variance per logarithmic wavenumber interval.

```math
\mathcal P_\phi(k,t)=\frac{k^3}{2\pi^2}\,\lvert u_k(t)\rvert^2
```

## Inflation and primordial perturbations

### Horizon and flatness problems
- id: if.horizon
- kind: consequence
- rests on: ex.iso, he.aniso, ex.age, ex.radius, ex.critical, ex.kinds

The comoving Hubble radius grows throughout radiation and matter domination. Widely separated regions of the sky then lack a shared causal past although their microwave temperatures agree, and the observed flatness requires a finely tuned early density.

### Inflation
- id: if.inflation
- kind: hypothesis
- rests on: if.horizon, ex.friedmann

An early phase of accelerated expansion shrank the comoving Hubble radius. It flattened space and gave all observed regions a common causal past.

```math
\ddot a>0\quad\Longleftrightarrow\quad\rho+\frac{3p}{c^2}<0
```

### Slow-roll scalar field
- id: if.slow
- kind: hypothesis
- rests on: if.inflation, cf.scalar!, ge.T, ge.max

The potential energy of a slowly varying scalar field, the inflaton, drove this expansion at a nearly constant rate, close to de Sitter spacetime. Inflation ended when the field ceased to vary slowly. The field then decayed into hot radiation.

```math
\varepsilon=-\frac{\dot H}{H^2}=\frac{4\pi G}{c^4}\frac{\dot\phi^2}{H^2}\ll1
```

### Freezing at the Hubble radius
- id: if.freeze
- kind: consequence
- rests on: if.slow, if.seed, ex.radius, if.local

A mode of a field of negligible mass starts in the local vacuum. It stops oscillating when its wavelength exceeds the Hubble radius, and its amplitude then stays constant. Nearly constant H gives all scales nearly equal power.

```math
\mathcal P_\phi(k)\simeq\frac{\hbar}{c}\left(\frac{H}{2\pi}\right)^2_{ck=aH}
```

### Primordial curvature spectrum
- id: if.fluct
- sources: [Mode calculation](https://arxiv.org/abs/0907.5424)
- kind: consequence
- rests on: if.freeze, ge.eq

Fluctuations of the inflaton advance or delay the end of inflation from place to place. They leave adiabatic curvature perturbations with nearly scale-invariant power, constant outside the Hubble radius.

```math
\mathcal P_{\mathcal R}(k)\simeq\left(\frac{H}{\dot\phi}\right)^2\mathcal P_\phi(k)=\frac{\hbar}{4\pi^2c}\left(\frac{H^2}{\dot\phi}\right)^2_{ck=aH}
```
