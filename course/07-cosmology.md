# Part VII. Cosmology

The expansion of spacetime links the thermal history of matter to the growth of structure.

## Homogeneous and isotropic geometry

### Cosmological principle
- id: ex.principle
- kind: postulate
- rests on: gg.metric

On large scales the spatial geometry and matter distribution are homogeneous and isotropic in the cosmic rest frame.

### FLRW metric
- id: ex.metric
- kind: consequence
- rests on: ex.principle, sr.proper

Spatial homogeneity and isotropy leave one scale factor and a constant curvature sign k.

```math
ds^2=-c^2dt^2+a^2(t)\left(\frac{dr^2}{1-kr^2}+r^2d\Omega^2\right),\qquad k\in\{-1,0,1\}
```

### Hubble expansion rate
- id: ex.hubble
- kind: consequence
- rests on: ex.metric

The proper distance between comoving worldlines varies in proportion to the scale factor.

```math
\dot d = H\,d, \qquad H = \frac{\dot a}{a}
```

### Cosmological redshift
- id: ex.redshift
- kind: consequence
- rests on: ex.metric, gg.geodesic

The wavelength of freely propagating light measured by comoving observers scales with the scale factor.

```math
1 + z = \frac{\lambda_{\text{observed}}}{\lambda_{\text{emitted}}} = \frac{a(t_0)}{a(t)}
```

### Observed expansion
- id: ex.expands
- kind: experiment
- rests on: ex.hubble, ex.redshift

The positive slope of the local redshift–distance relation implies that the universe is expanding today.

```math
cz\simeq H_0 d,\qquad H_0>0
```

## Expansion and matter content

### Continuity equation
- id: ex.energy
- kind: consequence
- rests on: ex.hubble, ge.cons!

Local stress–energy conservation governs the density evolution of a homogeneous perfect fluid. A constant equation-of-state parameter w gives a power law.

```math
\dot\rho+3H(\rho+p/c^2)=0,\qquad p=w\rho c^2\ \Longrightarrow\ \rho\propto a^{-3(1+w)}
```

### Friedmann equations
- id: ex.friedmann
- kind: consequence
- rests on: ex.metric, ex.hubble, ge.eq, ge.lambda, ex.energy, ge.bianchi

Einstein’s equations constrain the expansion rate and determine the acceleration from total density and pressure, including vacuum energy.

```math
H^2 = \frac{8\pi G}{3}\,\rho - \frac{kc^2}{a^2}, \qquad \frac{\ddot a}{a} = -\frac{4\pi G}{3}\Big(\rho + \frac{3p}{c^2}\Big)
```

### Density and spatial curvature
- id: ex.critical
- kind: consequence
- rests on: ex.friedmann

At nonzero expansion rate, the departure of total density from critical density measures spatial curvature.

```math
\rho_c = \frac{3H^2}{8\pi G}, \qquad \Omega = \frac{\rho}{\rho_c}, \qquad \Omega - 1 = \frac{kc^2}{a^2H^2}
```

### Cosmic density scaling
- id: ex.kinds
- kind: consequence
- rests on: ex.energy, ex.redshift, ge.lambda, ex.expands

Separate conservation gives different density scalings for dust, radiation and vacuum energy, changing their relative contributions during expansion.

```math
\rho_m\propto a^{-3},\qquad \rho_r\propto a^{-4},\qquad \rho_\Lambda=\mathrm{const}
```

### Cosmological horizons
- id: ex.age
- kind: consequence
- rests on: ex.metric, sr.causal, gg.geodesic

The conformal time available for light propagation sets the comoving radii of particle and event horizons when the respective integrals converge.

```math
\chi_{\rm p}(t)=\int_{t_i}^t\frac{c\,dt'}{a(t')},\qquad \chi_{\rm e}(t)=\int_t^{t_{\rm end}}\frac{c\,dt'}{a(t')}
```

### Classical initial singularity
- id: ex.bang
- kind: consequence
- rests on: ex.kinds, ex.friedmann

Classical extrapolation of radiation or dust domination gives divergent density at finite past proper time. The physical origin remains undetermined.

## Thermal fields

### Bose–Einstein and Fermi–Dirac distributions
- id: qg.dist
- kind: consequence
- rests on: qg.mu, qc.pauli, qf.particles

Equilibrium occupation numbers of free modes depend on exchange statistics, with the minus sign for bosons and the plus sign for fermions.

```math
\langle n\rangle = \frac{1}{e^{(\varepsilon - \mu)/T} \mp 1}
```

### Planck spectrum
- id: qg.planck
- kind: consequence
- rests on: qg.dist, pl.count, ec.dof

Equilibrium photons have zero chemical potential. Their two transverse polarizations give the Planck spectrum.

```math
u_\omega=\frac{\hbar\omega^3}{\pi^2c^3}\frac{1}{e^{\hbar\omega/T}-1}
```

### Relativistic thermal matter
- id: qg.rel
- kind: consequence
- rests on: qg.dist, qg.planck, sr.p4, te.work

For an ideal ultrarelativistic gas at common temperature and negligible chemical potentials, each fermionic degree of freedom contributes 7/8 of the bosonic energy density.

```math
u=\frac{\pi^2}{30}\left(g_b+\tfrac78 g_f\right)\frac{T^4}{(\hbar c)^3},\qquad p=\frac u3,\qquad s=\frac{4u}{3T}
```

### Thermal phases
- id: te.order
- kind: consequence
- rests on: te.Z, cf.ssb

At fixed temperature, volume and conserved charges, the phase of minimum Helmholtz free energy determines the equilibrium pattern of symmetry breaking.

## Thermal history

### Thermal freeze-out
- id: he.freeze
- kind: consequence
- rests on: ex.hubble, en.equil, te.eq

A reaction ceases to maintain equilibrium when its relaxation rate falls below the rate of macroscopic change, typically the expansion rate.

```math
\Gamma/H\sim 1
```

### Thermal expansion history
- id: he.T
- kind: consequence
- rests on: qg.rel, te.order, ex.kinds, ex.friedmann

Adiabatic expansion conserves comoving entropy. During radiation domination with negligible curvature, the equilibrium phase determines the expansion rate at each temperature.

```math
sa^3=\mathrm{const},\qquad H^2\simeq\frac{8\pi G}{3c^2}\,u(T)
```

### Primordial nucleosynthesis
- id: he.bbn
- kind: experiment
- rests on: he.T, he.freeze, sm.weak, in.measured, gt.qcd, qg.rel

Weak freeze-out limits neutron–proton conversion before nuclear reactions. Primordial helium and deuterium constrain the expansion rate and baryon-to-photon ratio.

### Sakharov conditions
- id: he.baryo
- kind: consequence
- rests on: sm.mixing, sm.accidental, qf.anti, in.cpt, he.freeze, he.bbn

Under CPT invariance, conventional baryogenesis from a symmetric state requires baryon-number violation, C and CP violation, and departure from equilibrium.

### Cosmic microwave background
- id: he.cmb
- kind: experiment
- rests on: ch.atom, qg.planck, ex.redshift, he.T, he.freeze

Recombination suppresses photon scattering. The observed microwave background preserves a redshifted blackbody spectrum and acoustic correlations of the primordial plasma.

## Cosmic structure and observations

### Dark matter
- id: he.dm
- kind: experiment
- rests on: he.cmb, he.bbn, ge.newton

Within general relativity, lensing, clustering and microwave anisotropies require more gravitating matter than the baryon abundance inferred from nucleosynthesis.

### Late cosmic acceleration
- id: he.de
- kind: experiment
- rests on: ex.friedmann, he.cmb, ge.lambda

Distance and clustering data indicate accelerated late expansion. In general relativity this requires sufficiently negative total pressure.

```math
\rho+3p/c^2<0
```

### Gravitational growth of perturbations
- id: if.growth
- kind: consequence
- rests on: he.dm, ex.friedmann, ge.newton

On scales well inside the Hubble radius, the linear density contrast of dominant pressureless clustering matter obeys the gravitational growth equation.

```math
\ddot\delta+2H\dot\delta-4\pi G\rho_m\delta=0
```

### The ΛCDM model
- id: he.lcdm
- kind: definition
- rests on: he.dm, he.de, he.bbn, ex.critical, ex.expands, if.growth

Flat ΛCDM combines radiation, baryons, cold dark matter and a cosmological constant with nearly scale-invariant primordial perturbations.

### The gravitational arrow of time
- id: if.arrow
- kind: consequence
- rests on: en.second, if.growth, qg.rel

The thermodynamic arrow reflects a low-entropy gravitational initial state compatible with near-equilibrium radiation and subsequent gravitational clustering.

## Quantum fields on a fixed geometry

### Mode normalization and vacuum choice
- id: if.modes
- kind: consequence
- rests on: qf.two, ge.symp!, qf.free

The conserved symplectic pairing fixes mode normalization in units ħ = c = 1. The positive-frequency subspace defining the vacuum need not be unique.

```math
(u,v)=i\,\Omega_\Sigma(u^*,v),\qquad (u_i,u_j)=\delta_{ij},\qquad (u_i,u_j^*)=0
```

### Bogoliubov transformations
- id: if.mix
- sources: [Canonical transformations in cosmology](https://arxiv.org/abs/1910.01916)
- kind: consequence
- rests on: if.modes, ho.ladder, qf.weyl

A bosonic canonical transformation can mix creation and annihilation operators. The mixing fixes particle occupation in the original vacuum.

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
- rests on: ex.age, ex.critical, ex.friedmann, ex.kinds, he.cmb, he.lcdm

During radiation and matter domination the curvature fraction grows. Without an earlier phase, widely separated regions at last scattering lack a shared causal past.

### Inflation
- id: if.inflation
- kind: hypothesis
- rests on: if.horizon, ex.friedmann

An early phase of accelerated expansion shrinks the comoving Hubble radius. Sufficient inflation suppresses spatial curvature and allows a common causal past.

```math
\ddot a>0\quad\Longrightarrow\quad\frac{d}{dt}\frac{c}{aH}<0
```

### Primordial curvature spectrum
- id: if.fluct
- sources: [Mode calculation](https://arxiv.org/abs/0907.5424)
- kind: consequence
- rests on: if.inflation, if.seed, ex.metric, qf.vacuum, ge.T, cf.scalar

In canonical single-field slow-roll inflation, adiabatic vacuum fluctuations yield nearly scale-invariant superhorizon curvature power set by conditions at Hubble exit.

```math
\mathcal P_{\mathcal R}(k)\simeq\left[\left(\frac{H}{\dot\phi}\right)^2\left(\frac{H}{2\pi}\right)^2\right]_{k=aH}\quad(\hbar=c=1)
```

### Primordial tensor spectrum
- id: if.gw
- kind: consequence
- rests on: if.fluct, ge.waves

In slow-roll inflation, the leading vacuum power of the two tensor polarizations measures the expansion rate at Hubble exit.

```math
\mathcal P_T\simeq\frac{2H^2}{\pi^2 M_{\mathrm{red}}^2},\qquad M_{\mathrm{red}}^2=\frac{1}{8\pi G}\quad(\hbar=c=1)
```

### Constraints on primordial dynamics
- id: if.open
- kind: consequence
- rests on: if.gw, if.growth, he.cmb

The scalar spectrum leaves the primordial dynamics underdetermined. Tensor power, non-Gaussianity and relative fluctuations between species provide independent constraints.
