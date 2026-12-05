# Part I. Classical mechanics

State and law, the Hamiltonian and Lagrangian forms of mechanics, symmetry and conservation.

## State and law

General principles, true for any deterministic system, from a coin to a planet.

### State
- id: sl.state
- kind: definition
- tag: definition

everything one needs to know to predict the future. All possible states form the state space.

### Law
- id: sl.law
- kind: definition
- tag: definition
- rests on: sl.state

the rule that moves the state forward in time.

### Conservation of information
- id: sl.info
- kind: requirement
- tag: requirement on any law
- rests on: sl.law

one arrow in, one arrow out. Trajectories never merge or split, so the present state determines both the future and the past.

- Caveat, chaos: the law stays deterministic, but small errors in the initial state grow, so prediction fails in practice.

### Chaos
- id: sl.chaos
- kind: definition
- rests on: sl.law
- stated: inside sl.info

The law stays deterministic, but small errors in the initial state grow, so prediction fails in practice.

### Conserved quantity
- id: sl.conserved
- kind: definition
- tag: definition
- rests on: sl.law

a function on the state space that stays constant along every trajectory.

- Conserved quantities are the part of the future that chaos cannot take from us: even when the state itself cannot be predicted, they are known exactly forever.

## Hamiltonian and phase flow

One function on the state space, the Hamiltonian, fixes the whole law. The law is read here in three ways: as a flow of all the states at once, as the choice of a path by its action, and as a moving front of the action. Each reading holds the whole law, with its own form of the conservation of energy and of information.

### Phase space
- id: hp.phase
- kind: postulate
- tag: postulate
- rests on: sl.state

in mechanics the state is a point (q, p). Here q stands for any coordinates (positions, angles, and so on) and p for their momenta, one for each coordinate; with n particles in d spatial dimensions there are d·n of each.

```math
\dim(\text{phase space}) = 2\,d\,n
```

### Hamiltonian
- id: hp.H
- kind: postulate
- tag: postulate
- rests on: hp.phase

a function on phase space, H(q, p). It is the energy of the system. It does not depend on the time: the law is the same at all times.

### Law of motion
- id: hc.eqs
- kind: postulate
- tag: postulate, Hamilton's equations
- graph label: Law of motion: Hamilton's equations
- rests on: hp.H, sl.law

the Hamiltonian fixes the velocity of the state. Each coordinate changes as fast as H grows with its momentum, and each momentum as fast as H falls with its coordinate.

```math
\dot q_i = \frac{\partial H}{\partial p_i}, \qquad \dot p_i = -\frac{\partial H}{\partial q_i}
```

The equations are of first order: the state now fixes its own rate of change.

### Phase flow
- id: hp.flow
- kind: definition
- tag: definition
- rests on: hc.eqs

the law moves all states at once. At every point of phase space it fixes a velocity, and every state follows the velocity at the point where it is. So phase space flows like a liquid, and a region of states is carried along and changes its shape. The flow over a time t takes each state to the state it becomes.

- H is smooth and does not depend on the time, so the velocity field is smooth and steady. Then exactly one trajectory passes through every state: the state has one future and one past, and the trajectories are fixed curves that never cross or merge. Run backwards, the flow is the flow of −H.
- This much is true of any smooth steady flow, and it is not yet conservation of information: such a flow can still draw the states ever closer together. What forbids this is the special form of this velocity field (see Conservation of information below).

### The flow goes along the level lines of H
- id: hp.lines
- kind: consequence
- tag: ← Law of motion, read as a picture
- rests on: hp.flow

for one coordinate, draw q to the right and p upward, and picture H(q, p) as a landscape over this plane. The velocity of the flow is the gradient of H turned a quarter turn clockwise.

```math
(\dot q,\ \dot p) = \Big(\frac{\partial H}{\partial p},\ -\frac{\partial H}{\partial q}\Big), \qquad \nabla H = \Big(\frac{\partial H}{\partial q},\ \frac{\partial H}{\partial p}\Big), \qquad (\dot q,\ \dot p)\cdot\nabla H = 0
```

- The flow neither climbs nor descends: at every point it goes along the level line of H, the contour line of the landscape.
- Downhill is always on its right. So it goes clockwise around a minimum of H and anticlockwise around a maximum.
- The steeper the slope, the faster the flow. Where the landscape is level, the state is at rest: an equilibrium. Around a minimum or a maximum the neighbouring states circle; past a saddle they come and go.
- With several coordinates the same holds in every plane (qᵢ, pᵢ), for H as a function of that pair alone.

### Conservation of energy
- id: hp.energy
- kind: consequence
- tag: ← the above: the velocity is perpendicular to the gradient
- rests on: hp.lines, sl.conserved

motion along the level lines does not change H.

```math
\frac{dH}{dt} = \sum_i\Big(\frac{\partial H}{\partial q_i}\,\dot q_i + \frac{\partial H}{\partial p_i}\,\dot p_i\Big) = \sum_i\Big(\frac{\partial H}{\partial q_i}\frac{\partial H}{\partial p_i} - \frac{\partial H}{\partial p_i}\frac{\partial H}{\partial q_i}\Big) = 0
```

The energy is a conserved quantity, and the state stays for ever on one level surface H = E. With one coordinate this surface is a level line.

- The energy is conserved because the law is the same at all times: the calculation uses that H does not contain the time.

### Conservation of information
- id: hc.liouville
- kind: consequence
- tag: ← Law of motion: the velocity field has no divergence
- graph label: Liouville's theorem: information is conserved
- rests on: hp.flow, sl.info

the flow through phase space neither compresses nor expands volume (Liouville's theorem). A region of states can change its shape but never shrinks, so trajectories cannot converge: this is the continuous form of "one arrow in, one arrow out" from State and law.

```math
\sum_i\left(\frac{\partial \dot q_i}{\partial q_i} + \frac{\partial \dot p_i}{\partial p_i}\right) = \sum_i\left(\frac{\partial^2 H}{\partial q_i\,\partial p_i} - \frac{\partial^2 H}{\partial p_i\,\partial q_i}\right) = 0
```

- So the flow has no attractors: no region of states is drawn into a point or onto one orbit.

### The flow is fast where the level lines are close
- id: hp.flux
- kind: consequence
- tag: ⇔ Liouville's theorem, for one coordinate
- rests on: hc.liouville, hp.energy

the level lines H = E and H = E + dE bound a strip, and the states between them stay between them. The width of the strip is dE/|∇H|: narrow on a steep slope, wide on a gentle one. The flow moves along it with the speed |∇H|, so the product does not depend on the place:

```math
\text{speed}\times\text{width} = |\nabla H|\cdot\frac{dE}{|\nabla H|} = dE
```

The same area of the phase plane, dE per unit time, crosses every section of the strip. The states flow like an incompressible liquid in a channel: fast through the narrows, slowly through the wide places, and nowhere do they pile up or thin out. H is the stream function of this flow: the area that crosses any line between two states, per unit time, is the difference of H between them.

- The scales chosen for q and p cancel in the product: an area of the phase plane has the units of action, and action per unit time is energy.
- Conversely, a flow that keeps to the level lines of a function and conserves area is the flow of that function, or of a function of it, taken as H. With one coordinate, conservation of energy and conservation of information together fix the form of the law.

### Period of a closed orbit
- id: hp.period
- kind: consequence
- tag: ← the above
- rests on: hp.flux

a closed level line H = E is an orbit, and it encloses the area A(E). The strip between the orbits E and E + dE has the area dA. In one turn the whole strip passes through any of its sections, and the area dE passes per unit time, so the turn takes

```math
T(E) = \frac{dA}{dE}, \qquad A(E) = \oint p\,dq
```

- On a level line through a saddle of H the period is infinite: near the saddle the slope vanishes, the strip widens, and the flow almost stops.
- If the period depends on the energy, neighbouring orbits turn at different rates, and a patch of states is drawn out into an ever thinner spiral of the same area.

### Recurrence
- id: hp.recur
- kind: consequence
- tag: ← Liouville's theorem
- rests on: hc.liouville, hp.energy

if the motion is confined to a finite volume of phase space, almost every state returns as close as one likes to where it started, and does so again and again, even if its orbit never closes (Poincaré's recurrence theorem). Follow a small region of states at equal intervals of time. Its images all have its volume, so in a finite volume they cannot all be separate. Two of them overlap, and, running the flow backwards, the region itself overlaps one of its later images. In an infinite volume the images can all be separate, and a state need not return.

- The time of return grows steeply with the number of particles. For a macroscopic body it is far longer than the age of the universe, so the return is never seen.

### Action in phase space
- id: hp.action
- kind: consequence
- tag: ⇔ the law
- rests on: hc.eqs

every path q(t), p(t) through phase space, followed by the system or not, is given a number, its action:

```math
S = \int_{t_0}^{t_1} \Big(\sum_i p_i\,\dot q_i - H(q, p)\Big)\,dt = \int \Big(\sum_i p_i\,dq_i - H\,dt\Big)
```

Change the path a little, q and p independently:

```math
\delta S = \Big[\sum_i p_i\,\delta q_i\Big]_{t_0}^{t_1} + \int_{t_0}^{t_1} \sum_i\Big[\delta p_i\Big(\dot q_i - \frac{\partial H}{\partial p_i}\Big) - \delta q_i\Big(\dot p_i + \frac{\partial H}{\partial q_i}\Big)\Big]\,dt
```

With q fixed at the endpoints the first term vanishes. In between, δq_i and δp_i are arbitrary, so the integral vanishes for every change only if both brackets vanish at every moment. The action is stationary exactly on the paths that obey Hamilton's equations, the lines of the flow:

```math
\delta S = 0 \quad\Longleftrightarrow\quad \dot q_i = \frac{\partial H}{\partial p_i}, \qquad \dot p_i = -\frac{\partial H}{\partial q_i}
```

### Stationary action as a picture
- id: hp.balance
- kind: consequence
- tag: ← the above, for one coordinate
- graph label: Stationary action as a picture: δA = δH dt
- rests on: hp.action, hp.energy, hp.flux, hp.period

shift a short piece of a path, the piece passed in a time dt. The first term of the action, ∫ p dq, changes by the area δA between the shifted piece and the original one, because the two pieces together make a closed loop. The second term changes by δH dt, where δH is how much higher in H the shifted piece runs. Both are positive for a shift to the left of the motion, which is uphill. The action is stationary when the two balance for every shift:

```math
\delta S = \delta A - \delta H\,dt = 0
```

- A shift along the path sweeps no area, so H cannot change along the path: the path keeps to a level line (← Conservation of energy).
- A shift across the path by a width w sweeps the area speed × w × dt and raises H by |∇H| w. So the speed is the slope, and speed × width = dE again (← The flow is fast where the level lines are close).
- Shift a whole closed orbit to the next level, E + dE. The area inside grows by dA, and H is higher by dE for the whole period T. The balance dA = T dE is the period again (← Period of a closed orbit).

The principle of stationary action and the flow between the level lines are one statement, written in two ways.

### The flow conserves ∮ p dq
- id: hp.loop
- kind: consequence
- tag: ← the endpoint term of δS
- rests on: hp.action, hp.flow, hc.liouville

take a closed loop of states and let the flow carry it from t₀ to t₁. From one state of the loop to the next, the action of the trajectory changes by the endpoint term alone, because the trajectories obey the law. Around the whole loop the action returns to its value, so the endpoint terms cancel:

```math
\oint \sum_i p_i\,dq_i\,\Big|_{t_1} = \oint \sum_i p_i\,dq_i\,\Big|_{t_0}
```

- With one coordinate ∮ p dq is the area inside the loop: Liouville's theorem again, now from the action.
- With several coordinates it is the sum of the areas of the shadows of the loop on the planes (qᵢ, pᵢ). Its conservation says more than Liouville's theorem, and the conservation of volume follows from it.
- Conversely, a smooth flow that conserves ∮ p dq around every loop obeys, near every point, Hamilton's equations with some H. In this strong form the conservation of information fixes the form of the law.

### Action as a function of the endpoint
- id: hj.S
- kind: definition
- tag: definition, Hamilton's principal function
- rests on: hp.action

S(q, t) is the action along the actual path from a fixed (q₀, t₀) to (q, t).

### Its derivatives
- id: hj.der
- kind: consequence
- tag: ← move the endpoint of the actual path: the integral in δS vanishes along it, so δS = Σ pᵢδqᵢ at the end; and along the path dS/dt = Σ pᵢq̇ᵢ − H
- graph label: Derivatives of the action: p and −H
- rests on: hj.S

```math
dS = \sum_i p_i\,dq_i - H\,dt: \qquad \frac{\partial S}{\partial q_i} = p_i, \qquad \frac{\partial S}{\partial t} = -H
```

- The energy stands to the time as the momentum stands to the coordinate. The pair returns as the 4-momentum in relativity and as the phase of a wave in quantum mechanics.
- Moving the starting point instead gives the opposite signs: ∂S/∂q₀ᵢ = −p₀ᵢ and ∂S/∂t₀ = H₀. So the action between two points holds the whole motion between them: its derivatives at the two ends are the two momenta.

### Hamilton–Jacobi equation
- id: hj.eq
- kind: consequence
- tag: ← the above: put p = ∂S/∂q into ∂S/∂t = −H
- rests on: hj.der

one first-order partial differential equation for one function S(q, t) instead of 2dn equations of motion.

```math
\frac{\partial S}{\partial t} + H\Big(q, \frac{\partial S}{\partial q}\Big) = 0
```

- One solution describes a whole family of motions: at every point it gives the momentum p = ∂S/∂q of the trajectory that passes there.

### The fronts move at E/p
- id: hj.fronts
- kind: consequence
- tag: ← Its derivatives: follow a surface S = const
- rests on: hj.der, hc.eqs

the surfaces S = const in the space of coordinates are the fronts of the action. The momentum says how closely they are packed, and the energy how fast they pass a fixed point. A point that keeps to one front moves so that

```math
\sum_i p_i\,dq_i = H\,dt, \qquad \text{with one coordinate:}\quad u = \frac{E}{p}
```

- The state moves with q̇ = ∂H/∂p, which is a different velocity. It does not ride on a front: it crosses the fronts at the rate Σ pᵢq̇ᵢ − H, which vanishes only if H is proportional to the momentum, as it is for light.
- A constant added to H changes the speed of the fronts and not the motion. In quantum mechanics they are the fronts of a wave: E/p is its phase velocity and ∂E/∂p its group velocity (see Dispersion).

### Trajectories are the rays of the fronts
- id: hj.rays
- kind: consequence
- tag: ⇔ the law; ← the Hamilton–Jacobi equation, differentiated with respect to α_k and to qᵢ
- rests on: hj.eq, hj.fronts, hc.eqs, hp.loop

the Hamilton–Jacobi equation speaks of fronts, not of trajectories. They return as the places where neighbouring solutions keep in step. Let the solutions S(q, t; α) differ in constants α_k, one for each coordinate. Neighbours are in step where ∂S/∂α_k has a given value, and a moving point keeps this value if

```math
\frac{d}{dt}\,\frac{\partial S}{\partial\alpha_k} = \sum_j \frac{\partial p_j}{\partial\alpha_k}\Big(\dot q_j - \frac{\partial H}{\partial p_j}\Big) = 0 \quad\Longrightarrow\quad \dot q_j = \frac{\partial H}{\partial p_j}
```

Its momentum is that of the family where it stands, p = ∂S/∂q, and changes as it moves:

```math
\dot p_i = \frac{\partial p_i}{\partial t} + \sum_j \dot q_j\,\frac{\partial p_i}{\partial q_j} = -\frac{\partial H}{\partial q_i}
```

These are Hamilton's equations: the trajectories are to the fronts what rays are to a wave.

- One solution with as many constants as coordinates thus gives every motion without integrating the equations of motion (Jacobi's theorem).
- The last step uses ∂p_j/∂qᵢ = ∂pᵢ/∂q_j: the momenta of a family are a gradient, with ∮ Σ pᵢdqᵢ = 0 around every loop of its states. The flow keeps them so (← The flow conserves ∮ p dq).

### Conserved energy
- id: hj.energy
- kind: consequence
- tag: ← Conservation of energy
- graph label: Hamilton–Jacobi with conserved energy
- rests on: hj.eq, hj.rays, hp.energy, hp.period

the energy E is constant along the path, and the action splits into a part that depends on the path in space and a part that depends on the time. W is the action without its time part, a function of the endpoint and of the energy.

```math
S = W - E\,(t - t_0), \qquad W = \int \sum_i p_i\,dq_i, \qquad H\Big(q, \frac{\partial W}{\partial q}\Big) = E
```

```math
dW = \sum_i p_i\,dq_i + (t - t_0)\,dE: \qquad \frac{\partial W}{\partial E} = t - t_0
```

- Time is the derivative of the action with respect to the energy, as the energy is minus its derivative with respect to the time.
- ∂W/∂E = t − t₀ keeps ∂S/∂E constant along the motion: the state is where the fronts of neighbouring energies keep in step (← Trajectories are the rays of the fronts).
- In one turn of a closed orbit W grows by ∮ p dq = A(E) and the time by the period: T = dA/dE, the period of a closed orbit again, now from the fronts.
- Among the paths of one energy from q₀ to q, taken in whatever time, the actual one makes W stationary (Maupertuis' principle; for light, Fermat's).

### One law, three readings
- id: hp.three
- kind: summary
- tag: ← all of the above
- rests on: hp.lines, hp.energy, hc.liouville, hp.period, hp.action, hp.balance, hp.loop, hj.eq, hj.rays, hj.energy

any of the three columns can be taken as the postulate: each holds the whole law.

|  | A flow of states | The action of a path | Fronts of the action |
| --- | --- | --- | --- |
| The law | the velocity is ∇H turned a quarter turn | δS = 0: the area swept is δH dt | ∂S/∂t + H(q, ∂S/∂q) = 0; the trajectories are its rays |
| Energy | the velocity is perpendicular to ∇H | a shift along the path sweeps no area | the time splits off: S = W − E(t − t₀) |
| Information | the velocity has no divergence | ∮ p dq around a loop of states is kept | the momenta of a family stay a gradient |
| Period T = dA/dE | the strip of area dA is crossed at the rate dE | the orbit shifted one level up: dA = T dE | W grows by A(E) in a turn; ∂W/∂E is the time |

Each returns in quantum mechanics: as the unitary evolution of the state, as the phase carried by a path, and as the fronts of a wave.

## Hamiltonian mechanics: consequences

### Poisson bracket
- id: hp.bracket
- kind: definition
- tag: definition
- rests on: hp.phase

for any two functions on phase space

```math
\{F, G\} = \sum_i \left(\frac{\partial F}{\partial q_i}\frac{\partial G}{\partial p_i} - \frac{\partial F}{\partial p_i}\frac{\partial G}{\partial q_i}\right)
```

### Properties of the bracket
- id: hc.props
- kind: definition
- tag: ← definition of the bracket
- rests on: hp.bracket

- antisymmetry: {F, G} = −{G, F}, so {F, G} = 0 ⇔ {G, F} = 0, and {F, F} = 0;
- linearity: {F, G + K} = {F, G} + {F, K};
- the product rule: {F, GK} = {F, G} K + G {F, K};
- the Jacobi identity: {F, {G, K}} + {G, {K, F}} + {K, {F, G}} = 0;
- basic brackets:

```math
\{q_i, q_j\} = 0, \qquad \{p_i, p_j\} = 0, \qquad \{q_i, p_j\} = \delta_{ij}
```

### The law for any function
- id: hp.motion
- kind: consequence
- tag: ← Law of motion + chain rule
- rests on: hc.eqs, hc.props

for any function F(q, p), the rate of change along the motion is its bracket with H. For F = qᵢ and F = pᵢ this gives Hamilton's equations back.

```math
\dot F = \sum_i\Big(\frac{\partial F}{\partial q_i}\,\dot q_i + \frac{\partial F}{\partial p_i}\,\dot p_i\Big) = \{F, H\}
```

### Functions that depend on time explicitly
- id: hc.time
- kind: consequence
- tag: ← the law + chain rule
- rests on: hp.motion

for F(q, p, t)

```math
\dot F = \frac{\partial F}{\partial t} + \{F, H\}
```

### When a quantity is conserved
- id: hc.when
- kind: consequence
- tag: ← the above + antisymmetry
- rests on: hc.time, hc.props, sl.conserved

```math
\dot F = 0 \;\Longleftrightarrow\; \{H, F\} = \frac{\partial F}{\partial t}
```

If F does not depend on t explicitly:

```math
\dot F = 0 \;\Longleftrightarrow\; \{H, F\} = 0 \;\Longleftrightarrow\; \{F, H\} = 0
```

### Canonical transformation
- id: hc.canon
- kind: definition
- tag: definition
- rests on: hc.props

a change of variables (q, p) → (Q, P) that keeps the basic brackets.

```math
\{Q_i, Q_j\} = 0, \qquad \{P_i, P_j\} = 0, \qquad \{Q_i, P_j\} = \delta_{ij}
```

Then every Poisson bracket is the same in both sets of variables, the law keeps its form, and phase-space volume is preserved. Examples:

- A change of coordinates q → Q(q), such as Cartesian to polar, with the momenta transformed to match.
- The swap Q = p, P = −q: coordinates and momenta are on an equal footing.
- Motion itself: the flow of time is a continuous canonical transformation, generated by H (see below).

### Noether's theorem
- id: hc.noether
- kind: consequence
- tag: ← the above
- rests on: hc.canon, hc.when

every function F generates an infinitesimal canonical transformation δG = ε{G, F} (it keeps the brackets by the Jacobi identity). The transformation changes H by ε{H, F}, so F is conserved exactly when that change equals ε ∂F/∂t.

```math
\delta G = \varepsilon\,\{G, F\}, \qquad \dot F = 0 \;\Longleftrightarrow\; \delta H = \varepsilon\,\frac{\partial F}{\partial t}
```

If F does not depend on t explicitly, F is conserved exactly when its transformation leaves H unchanged: symmetries and conserved quantities come in pairs, both ways. If it does, H changes and the explicit time dependence compensates; example: Galilean boosts.

| Symmetry | Conserved generator |
| --- | --- |
| Shift in time | Energy H |
| Shift in space | Momentum |
| Rotation | Angular momentum |
| Galilean boost | K = tP − MX: the center of mass moves uniformly (K depends on t explicitly) |

### Poisson's theorem
- id: hc.poisson
- kind: consequence
- tag: ← the Jacobi identity
- rests on: hc.when, hc.props

the bracket of two conserved quantities is conserved.

```math
\frac{d}{dt}\{F, G\} = \{\dot F, G\} + \{F, \dot G\}
```

### Small transformations commute to first order
- id: hc.commute
- kind: consequence
- tag: ← δG = ε{G, F} + the Jacobi identity
- rests on: hc.noether

the mismatch between the two orders appears at second order, and it is again a transformation of this kind, generated by the bracket of the generators. If the bracket is a constant, it generates nothing, and the two transformations commute exactly.

```math
\delta_F A = \varepsilon\,\{A, F\}, \qquad \delta_F\,\delta_G A - \delta_G\,\delta_F A = \varepsilon\eta\,\{A, \{G, F\}\}
```

### Angular momentum algebra
- id: hc.angular
- kind: consequence
- tag: ← L = q × p, q Cartesian; basic brackets + product rule
- rests on: hc.props, hc.commute, hc.poisson

rotations about different axes do not commute; the mismatch of two small rotations about x and y is a rotation about z. By Poisson's theorem, if two components of L are conserved, so is the third.

```math
\{L_x, L_y\} = L_z, \qquad \{L_y, L_z\} = L_x, \qquad \{L_z, L_x\} = L_y
```

## Lagrangian

### Lagrangian
- id: lg.L
- kind: definition
- rests on: hp.H, hc.eqs
- stated: in the lead

The configuration-space view, convenient for relativity and field theory, where symmetries that mix space and time are seen directly in the action. When every momentum can be expressed through the velocities:

```math
L(q, \dot q) = \sum_i p_i\,\dot q_i - H
```

### Action in configuration space
- id: lg.action
- kind: consequence
- tag: ⇔ the law, ← action in phase space
- rests on: hp.action, lg.L

varying p in S gives q̇ᵢ = ∂H/∂pᵢ, the same relation that expresses p through q̇. Substituting it back leaves a functional of the path q(t) alone.

```math
S = \int_{t_0}^{t_1} L(q, \dot q)\,dt, \qquad \delta S = 0
```

q is fixed at the endpoints. The actual path makes S stationary; "least action" is the traditional name, but the stationary point need not be a minimum.

### Euler–Lagrange equations
- id: lg.el
- kind: consequence
- tag: ← δS = 0; integrate by parts, δqᵢ = 0 at the endpoints
- rests on: lg.action

```math
\frac{d}{dt}\frac{\partial L}{\partial \dot q_i} = \frac{\partial L}{\partial q_i}
```

### Momentum and force
- id: lg.pf
- kind: definition
- tag: definitions, agree with the Hamiltonian p
- rests on: lg.el

the canonical momentum and the generalized force, so the Euler–Lagrange equations read ṗᵢ = Fᵢ.

```math
p_i = \frac{\partial L}{\partial \dot q_i}, \qquad F_i = \frac{\partial L}{\partial q_i}
```

### Total derivatives do not matter
- id: lg.total
- kind: consequence
- tag: ← δS = 0 with q fixed at the endpoints
- rests on: lg.action

adding dΛ(q, t)/dt to L changes the action only by a boundary term, so the motion is the same.

```math
L' = L + \frac{d\Lambda(q, t)}{dt} \;\Longrightarrow\; S' = S + \Lambda\Big|_{t_0}^{t_1}, \qquad \delta S' = \delta S
```

### Noether's theorem, Lagrangian form
- id: lg.noether
- kind: consequence
- tag: ← Euler–Lagrange + the above
- rests on: lg.el, lg.total, lg.pf

if a transformation δqᵢ = ε fᵢ changes L at most by a total derivative, the charge Q is conserved. Along the actual path δL = d/dt(Σ pᵢ δqᵢ), because ṗᵢ = ∂L/∂qᵢ.

```math
\delta L = \varepsilon\,\frac{d\Lambda}{dt} \quad\Longrightarrow\quad Q = \sum_i p_i\,f_i - \Lambda = \text{const}
```

This is the form that carries over to fields: a symmetry of the action gives a conserved current.

- Shift of qᵢ, L does not depend on qᵢ (a cyclic coordinate): fᵢ = 1, Λ = 0, so pᵢ is conserved.
- Shift in time, L does not depend on t: fᵢ = q̇ᵢ, Λ = L, so the energy E = Σ pᵢq̇ᵢ − L = H is conserved.
- Galilean boost: see below.

## Galilean invariance

### Total momentum and centre of mass
- id: gi.cm
- kind: definition
- rests on: hp.phase
- stated: in the lead

n particles with Cartesian positions x_a, momenta p_a, masses m_a.

```math
M = \sum_a m_a, \qquad \vec P = \sum_a \vec p_a, \qquad \vec X = \frac{1}{M}\sum_a m_a \vec x_a
```

### Boost
- id: gi.boost
- kind: definition
- tag: definition
- rests on: gi.cm

adds velocity ε to every particle; it shifts every position by εt and every momentum by m_a ε.

```math
\delta\vec x_a = \vec\varepsilon\,t, \qquad \delta\vec p_a = m_a\,\vec\varepsilon
```

### Generator
- id: gi.gen
- kind: consequence
- tag: ← δG = ε{G, F} from Noether's theorem
- graph label: Generator of boosts
- rests on: gi.boost, hc.noether

it depends on time explicitly.

```math
\vec K = t\,\vec P - M\vec X, \qquad \delta G = \{G,\ \vec\varepsilon\cdot\vec K\}
```

### Principle of relativity
- id: gi.rel
- kind: requirement
- tag: requirement
- rests on: gi.gen, hc.when

the laws are the same in all frames moving uniformly relative to each other, that is, K is conserved.

### When K is conserved
- id: gi.when
- kind: consequence
- tag: ← functions that depend on time explicitly; the condition must hold at every t
- rests on: gi.rel, hc.time

```math
\dot{\vec K} = \vec P + t\,\{\vec P, H\} - \{M\vec X, H\} = 0 \;\Longleftrightarrow\; \{\vec P, H\} = 0 \;\text{ and }\; \sum_a m_a\,\frac{\partial H}{\partial \vec p_a} = \vec P
```

### Form of H
- id: gi.form
- kind: consequence
- tag: ← the two conditions, in center-of-mass and relative variables
- graph label: Galilean-invariant form of H
- rests on: gi.when

the center of mass moves freely, and H_int depends only on relative positions x_a − x_b and relative velocities p_a/m_a − p_b/m_b, which a boost does not change.

```math
H = \frac{\vec P^{\,2}}{2M} + H_{\text{int}}
```

### The center of mass moves uniformly
- id: gi.uniform
- kind: consequence
- tag: ← K is conserved
- rests on: gi.rel

```math
M\vec X - t\,\vec P = \text{const} \;\Longrightarrow\; \vec X(t) = \vec X(0) + \frac{\vec P}{M}\,t
```

### H changes
- id: gi.change
- kind: consequence
- tag: ← Noether's theorem: δH = ε·∂K/∂t
- graph label: A boost changes H
- rests on: gi.gen, hc.noether

a boost changes the kinetic energy of the center of mass; the explicit time dependence of K compensates.

```math
\delta H = \vec\varepsilon\cdot\vec P
```

### In the Lagrangian
- id: gi.lag
- kind: consequence
- tag: ← δẋ_a = ε
- graph label: Boosts in the Lagrangian
- rests on: gi.boost, lg.noether, gi.gen

only the center-of-mass term ½MẊ² changes, and by a total derivative. Noether's theorem in Lagrangian form, with δx_a = εt and Λ = ε·MX, gives back the same charge: Σ p_a·εt − ε·MX = ε·K.

```math
\delta L = M\,\dot{\vec X}\cdot\vec\varepsilon = \frac{d}{dt}\big(\vec\varepsilon\cdot M\vec X\big)
```

### The generators of boosts and translations do not commute
- id: gi.algebra
- kind: consequence
- tag: ← {x_ai, p_bj} = δ_ab δ_ij
- rests on: gi.gen, hc.commute

their bracket is the constant −M. A constant generates nothing, so the transformations themselves commute (← small transformations commute to first order), unlike rotations; but the total mass appears in the algebra of the symmetries, and in quantum mechanics it shows up as a phase.

```math
\{K_i, P_j\} = -M\,\delta_{ij}
```

## Special case: H = T + V

### Special case: H = T + V
- id: tv.H
- kind: special case
- rests on: hp.H
- stated: in the lead

Kinetic plus potential energy, written through momenta, in Cartesian coordinates:

```math
H = \sum_i \frac{p_i^{2}}{2 m_i} + V(q)
```

### Newton's second law
- id: tv.newton
- kind: consequence
- tag: ← the law applied to qᵢ and pᵢ
- rests on: tv.H, hc.eqs

```math
\dot q_i = \frac{p_i}{m_i}, \qquad \dot p_i = -\frac{\partial V}{\partial q_i} = F_i \;\Longrightarrow\; m_i\,\ddot q_i = F_i
```

### Lagrangian
- id: tv.L
- kind: consequence
- tag: ← L = Σ pᵢq̇ᵢ − H, with pᵢ = mᵢq̇ᵢ from the law applied to qᵢ
- graph label: L = T − V
- rests on: tv.H, lg.L

```math
L = \sum_i \tfrac{1}{2}\, m_i \dot q_i^{2} - V(q) = T - V
```

Euler–Lagrange: pᵢ = mᵢq̇ᵢ and ∂L/∂qᵢ = −∂V/∂qᵢ, so mᵢq̈ᵢ = Fᵢ, Newton's second law again.

### Galilean invariance
- id: tv.gal
- kind: consequence
- tag: ← When K is conserved
- graph label: Galilean invariance of T + V; Newtonian gravity
- rests on: tv.H, gi.when

if V depends only on differences x_a − x_b, then {P, H} = 0, and Σ m_a ∂H/∂p_a = Σ p_a = P. Both conditions hold. Newtonian gravity is of this kind: every pair of masses contributes the potential energy

```math
V_{ab} = -\,\frac{G\,m_a m_b}{|\vec x_a - \vec x_b|}
```

### Kinetic energy is a metric
- id: tv.metric
- kind: consequence
- tag: ← L = T in arbitrary coordinates; indices up, summed
- rests on: tv.L, lg.el

in polar, spherical or any other coordinates, T is a quadratic form in the velocities, and its coefficients g_ij(q) are the metric. The Euler–Lagrange equations for free motion are the geodesic equation. The Γ terms are the apparent forces of the coordinates (the centrifugal r φ̇² in polar coordinates); in general relativity gravity itself becomes such a term.

```math
L = \tfrac12\,m\,g_{ij}(q)\,\dot q^i\dot q^j \;\Longrightarrow\; \ddot q^i + \Gamma^i_{jk}\,\dot q^j\dot q^k = 0, \qquad \Gamma^i_{jk} = \tfrac12\,g^{il}\big(\partial_j g_{lk} + \partial_k g_{lj} - \partial_l g_{jk}\big)
```

### Small oscillations
- id: tv.osc
- kind: consequence
- tag: ← Taylor expansion of V near a minimum; masses scaled to equal m
- rests on: tv.H, hc.eqs

V becomes quadratic, and a rotation of coordinates to the eigenvectors of V_ij = ∂²V/∂qᵢ∂q_j (normal modes) splits the motion into independent harmonic oscillators; ω_k² are the eigenvalues of V_ij/m. Each one is a rotation in its own phase-space plane with frequency ω_k.

```math
H \approx \sum_i \frac{p_i^2}{2m} + \frac12\sum_{i,j} V_{ij}\,q_i q_j = \sum_k \Big(\frac{P_k^2}{2m} + \frac{m\,\omega_k^2 Q_k^2}{2}\Big), \qquad Q_k(t) = A_k\cos(\omega_k t + \phi_k)
```

Example: a chain of N masses on springs. Its normal modes are standing waves, and as N → ∞ the chain becomes a field obeying the wave equation. A field is a system of infinitely many oscillators.

### Free particle
- id: hj.free
- kind: consequence
- tag: ← Conserved energy, V = 0, one coordinate
- graph label: Free particle: S = px − Et
- rests on: hj.energy

a solution is W = px. In quantum mechanics S/ħ becomes the phase of a plane wave.

```math
S = p\,x - \frac{p^2}{2m}\,t
```

### Trajectories are orthogonal to S = const
- id: hj.orth
- kind: consequence
- tag: ← p = ∂S/∂q, H = T + V, Cartesian coordinates
- rests on: hj.der, tv.H

the velocity is along the gradient of S. Mechanics looks like the geometric optics of a wave whose fronts are S = const; quantum mechanics supplies the wave.

```math
m\,\dot{\vec x} = \vec p = \nabla S
```
