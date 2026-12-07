# Part I. Classical mechanics

State and law, phase space and the flows of observables, the law of motion, the action, freedom of description, symmetry and conservation, space and time, particles and forces.

## State and law

What any deterministic theory is made of. Nothing in this section is special to mechanics.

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

the rule by which the state now fixes the state at every later moment. The states that a system passes through, taken in order, are its trajectory.

### Conservation of information
- id: sl.info
- kind: requirement
- tag: requirement on any law
- rests on: sl.law

distinct states stay distinct. Trajectories never merge, so the state now fixes the past as well as the future, and the law can be run backwards.

- Where the states form a continuum, the same is required of regions of states: a region may change its shape, but its size must stay the same. If it shrank, states that differ now would in the end be too close to tell apart.

### Observable
- id: sl.obs
- kind: definition
- tag: definition
- rests on: sl.state

a quantity that has a value in every state: a function on the state space.

### Conserved quantity
- id: sl.conserved
- kind: definition
- tag: definition
- rests on: sl.law, sl.obs

an observable that stays constant along every trajectory.

- Its level surfaces divide the state space, and no trajectory leaves the one it starts on.

## Phase space: observables generate flows

What a state of a mechanical system is, before any law is chosen. Phase space has a structure of its own: every observable is at the same time the generator of a transformation of the states. The law of motion and every symmetry will be transformations of this kind.

### Phase space
- id: hp.phase
- kind: postulate
- tag: postulate
- rests on: sl.state, sl.obs

in mechanics the state is a point (q, p). Here q stands for the coordinates q_i, of any kind and in any number, and p for as many momenta p_i, one for each coordinate. An observable is a function F(q, p).

- The number of pairs (q_i, p_i) is the number of degrees of freedom.

### Every observable generates a flow
- id: hc.flows
- kind: definition
- tag: definition: the canonical structure of phase space
- rests on: hp.phase

an observable G(q, p) does more than take a value in each state: it moves the states. With a parameter s, each coordinate changes as fast as G grows with its momentum, and each momentum as fast as G falls with its coordinate.

```math
\frac{dq_i}{ds} = \frac{\partial G}{\partial p_i}, \qquad \frac{dp_i}{ds} = -\frac{\partial G}{\partial q_i}
```

G is the generator of this flow. The flow moves all the states at once: at every point of phase space it fixes a velocity, and each state follows the velocity at the point where it is. Exactly one line of the flow passes through every state.

- The flow of p_i shifts q_i at unit rate and changes nothing else; the flow of q_i shifts p_i backwards. A momentum is the generator of the shift of its coordinate, and this is what pairs the two.

### Poisson bracket
- id: hp.bracket
- kind: definition
- tag: definition
- rests on: hc.flows

the rate at which an observable F changes along the flow of an observable G.

```math
\{F, G\} \equiv \frac{dF}{ds} = \sum_i \left(\frac{\partial F}{\partial q_i}\frac{\partial G}{\partial p_i} - \frac{\partial F}{\partial p_i}\frac{\partial G}{\partial q_i}\right)
```

- The flow itself is written with it: dq_i/ds = {q_i, G} and dp_i/ds = {p_i, G}.
- One parameter s serves all the pairs, so the product q_i p_i has the same unit for every pair: the unit of a generator times the unit of its parameter. It is called action, and the bracket has the unit of F times G divided by action.

### Properties of the bracket
- id: hc.props
- kind: consequence
- tag: ← definition of the bracket
- rests on: hp.bracket

- antisymmetry: {F, G} = −{G, F}. F changes along the flow of G as fast as G changes along the flow of F, with the opposite sign. So {F, G} = 0 ⇔ {G, F} = 0, and {F, F} = 0;
- linearity: {F, G + K} = {F, G} + {F, K}. A constant has zero bracket with every observable: it generates no flow;
- the product rule: {F, GK} = {F, G} K + G {F, K}, because the bracket is a derivative;
- the Jacobi identity: {F, {G, K}} + {G, {K, F}} + {K, {F, G}} = 0. It says that a flow treats a bracket as a product: along the flow of K, d{F, G}/ds = {dF/ds, G} + {F, dG/ds};
- basic brackets:

```math
\{q_i, q_j\} = 0, \qquad \{p_i, p_j\} = 0, \qquad \{q_i, p_j\} = \delta_{ij}
```

### What every flow conserves
- id: hc.keeps
- kind: consequence
- tag: ← Properties of the bracket
- rests on: hc.props

the flow of any observable G conserves three things.

- Its generator: dG/ds = {G, G} = 0. The flow runs along the level surfaces of G.
- Every bracket. Along the flow d{A, B}/ds = {dA/ds, B} + {A, dB/ds} (← the Jacobi identity): the flow moves a bracket exactly as it moves the two observables inside it. So the moved q and p have the basic brackets of the q and p they started from.
- The volume of phase space. The velocity of the flow has no divergence:

```math
\sum_i\left(\frac{\partial}{\partial q_i}\frac{dq_i}{ds} + \frac{\partial}{\partial p_i}\frac{dp_i}{ds}\right) = \sum_i\left(\frac{\partial^2 G}{\partial q_i\,\partial p_i} - \frac{\partial^2 G}{\partial p_i\,\partial q_i}\right) = 0
```

A region of states is carried along and changes its shape, but it neither shrinks nor grows. With one pair, the second and the third statements are one: the flow keeps every area of the phase plane.

### Canonical transformation
- id: hc.canon
- kind: definition
- tag: definition
- rests on: hc.keeps

a change of variables (q, p) → (Q, P) that keeps the structure of phase space: the new variables have the basic brackets of the old ones.

```math
\{Q_i, Q_j\} = 0, \qquad \{P_i, P_j\} = 0, \qquad \{Q_i, P_j\} = \delta_{ij}
```

Then every bracket has the same value in both sets of variables, and every observable generates the same flow in both. The new variables are as good as the old ones.

- The flow of every observable, taken for any s, is a canonical transformation (← What every flow conserves).
- A change of coordinates q → Q(q), with the momenta transformed to match, is canonical. So is the swap Q = p, P = −q: coordinates and momenta are on an equal footing.
- With one pair the Jacobian of the change is {Q, P}, so a canonical transformation is one that keeps every area of the phase plane.

### Every continuous canonical transformation is a flow
- id: hc.gen
- kind: consequence
- tag: ← the basic brackets, kept to first order
- rests on: hc.canon

let a canonical transformation depend smoothly on a parameter s and start from the identity. Its step from s to s + ds is a small change δq_i = a_i ds, δp_i = b_i ds, and it keeps the basic brackets only if

```math
\frac{\partial a_i}{\partial p_j} = \frac{\partial a_j}{\partial p_i}, \qquad \frac{\partial b_i}{\partial q_j} = \frac{\partial b_j}{\partial q_i}, \qquad \frac{\partial a_i}{\partial q_j} = -\frac{\partial b_j}{\partial p_i}
```

These are the conditions for an observable G to exist, near every point, with a_i = ∂G/∂p_i and b_i = −∂G/∂q_i: the step is a step of the flow of G. Observables and continuous canonical transformations are one thing, seen in two ways.

- G may itself depend on s: the generator can be a different observable at each step.

## The law of motion

The motion is one of the flows, and its generator is the energy. Two conservation laws follow at once: of energy, when the law does not change with time, and of information, always.

### Law of motion
- id: hc.eqs
- kind: postulate
- tag: postulate: the motion keeps the structure of phase space
- graph label: Law of motion: Hamilton's equations
- rests on: hc.gen, sl.law

the motion carries the states now into the states at any later moment by a canonical transformation. Such a family of transformations is a flow (← Every continuous canonical transformation is a flow), so the motion has a generator. It is called the Hamiltonian, H(q, p), and the time is the parameter of its flow.

```math
\dot q_i = \frac{\partial H}{\partial p_i}, \qquad \dot p_i = -\frac{\partial H}{\partial q_i}
```

These are Hamilton's equations. They are of first order: the state now fixes its own rate of change. One observable holds the whole law, and mechanical systems differ only in their H.

- The value of H is called the energy: the energy is, by definition, the generator of the motion.
- H may contain the time, H(q, p, t). The law itself then changes with time.
- The postulate is the conservation of information in a strong form: the motion keeps not only the volume of a region of states but the whole structure of phase space. With one pair the two demands are the same.

### The law for any observable
- id: hp.motion
- kind: consequence
- tag: ← Law of motion: the motion is the flow of H; chain rule
- rests on: hc.eqs

along the motion an observable F(q, p, t) changes at the rate of its bracket with H, and with the time that it contains explicitly. For F = q_i and F = p_i these are Hamilton's equations.

```math
\dot F = \{F, H\} + \frac{\partial F}{\partial t}
```

- An observable that does not contain the time is conserved exactly when {F, H} = 0. The motion then runs along its level surfaces.

### Conservation of energy
- id: hp.energy
- kind: consequence
- tag: ← The law for any observable, for H itself
- rests on: hp.motion, sl.conserved

```math
\frac{dH}{dt} = \{H, H\} + \frac{\partial H}{\partial t} = \frac{\partial H}{\partial t}
```

If the law is the same at all times, H does not contain the time, and the energy is conserved: the state stays for ever on one level surface H = E.

### Conservation of information
- id: hc.liouville
- kind: consequence
- tag: ← What every flow conserves, for the flow of H
- graph label: Liouville's theorem: information is conserved
- rests on: hc.eqs, hc.keeps, sl.info

the motion keeps the volume of phase space (Liouville's theorem). A region of states can change its shape but never shrinks, so trajectories cannot converge: the requirement of State and law is met.

```math
\sum_i\left(\frac{\partial \dot q_i}{\partial q_i} + \frac{\partial \dot p_i}{\partial p_i}\right) = \sum_i\left(\frac{\partial^2 H}{\partial q_i\,\partial p_i} - \frac{\partial^2 H}{\partial p_i\,\partial q_i}\right) = 0
```

- So the motion has no attractors: no region of states is drawn into a point or onto one orbit.
- A cloud of states spread evenly over a region stays spread evenly over the image of the region. When H is conserved, the layer of states between two of its level surfaces is carried into itself, and an even spread over the layer does not change with time.

### Chaos
- id: sl.chaos
- kind: definition
- tag: definition
- rests on: hc.liouville

a motion in which neighbouring states draw apart exponentially fast. The region they fill keeps its volume, so it is drawn out into ever thinner threads that wind through all the phase space open to them.

- The law stays deterministic and the information is conserved, but it passes to ever finer scales: the smallest error in the initial state grows until the state can no longer be predicted.
- Conserved quantities are the part of the future that chaos cannot take: even then they are known exactly, for ever.

## The action of a path

The same law as a statement about whole paths. Every conceivable path, followed by the system or not, is given a number, its action, and the paths that the system does follow are those on which this number is stationary. Nothing new is assumed.

### Action in phase space
- id: hp.action
- kind: consequence
- tag: ⇔ the law
- rests on: hc.eqs

every path q(t), p(t) through phase space, followed by the system or not, is given a number, its action. It is built from the pairs, in Σ p_i dq_i, and from the generator of the motion, in H dt.

```math
S = \int_{t_0}^{t_1} \Big(\sum_i p_i\,\dot q_i - H(q, p)\Big)\,dt = \int \Big(\sum_i p_i\,dq_i - H\,dt\Big)
```

Change the path a little, q and p independently:

```math
\delta S = \Big[\sum_i p_i\,\delta q_i\Big]_{t_0}^{t_1} + \int_{t_0}^{t_1} \sum_i\Big[\delta p_i\Big(\dot q_i - \frac{\partial H}{\partial p_i}\Big) - \delta q_i\Big(\dot p_i + \frac{\partial H}{\partial q_i}\Big)\Big]\,dt
```

With q fixed at the endpoints the first term vanishes. In between, δq_i and δp_i are arbitrary, so the integral vanishes for every change only if the two expressions in round brackets vanish at every moment. The action is stationary exactly on the paths that obey Hamilton's equations:

```math
\delta S = 0 \quad\Longleftrightarrow\quad \dot q_i = \frac{\partial H}{\partial p_i}, \qquad \dot p_i = -\frac{\partial H}{\partial q_i}
```

### Lagrangian
- id: lg.action
- kind: consequence
- tag: ⇔ the law; ← Action in phase space, with the momenta eliminated
- graph label: Lagrangian: the action of a path q(t)
- rests on: hp.action

vary p alone in the action in phase space. The condition is q̇_i = ∂H/∂p_i; solve it for the momenta, p = p(q, q̇), and put them back. The integrand becomes a function of the coordinates and the velocities, the Lagrangian, and the action depends on the path q(t) alone.

```math
L(q, \dot q) = \sum_i p_i\,\dot q_i - H(q, p), \qquad S = \int_{t_0}^{t_1} L(q, \dot q)\,dt, \qquad \delta S = 0
```

q is fixed at the endpoints. The actual path makes S stationary; “least action” is the traditional name, but the stationary point need not be a minimum.

- A path is now a curve in the space of the coordinates alone. In phase space it had two functions to vary, q(t) and p(t); here it has one, and the momentum follows from it.

### Euler–Lagrange equations
- id: lg.el
- kind: consequence
- tag: ← δS = 0; integrate by parts, δq_i = 0 at the endpoints
- rests on: lg.action

```math
\frac{d}{dt}\frac{\partial L}{\partial \dot q_i} = \frac{\partial L}{\partial q_i}
```

- One equation of second order for each coordinate, in place of two of first order. What fixes the future is now a position with a velocity, (q, q̇).

### Momentum, force and energy from L
- id: lg.pf
- kind: consequence
- tag: ← Lagrangian: they agree with p and H of the Hamiltonian picture
- rests on: lg.el

what was half of the state is now derived from L. With the momentum p_i and the generalized force F_i the Euler–Lagrange equations read ṗ_i = F_i: they are the second half of Hamilton's equations.

```math
p_i = \frac{\partial L}{\partial \dot q_i}, \qquad F_i = \frac{\partial L}{\partial q_i} = -\frac{\partial H}{\partial q_i}, \qquad E = \sum_i p_i\,\dot q_i - L = H
```

- The energy is found from L as L was found from H.

## The action as a function

Follow the actual paths from a fixed start, and take the action as a function of where and when they end. Its slopes are the momentum and the energy, one equation for it holds the whole law, and its level surfaces move through the space of the coordinates as fronts.

### Action as a function of the endpoint
- id: hj.der
- kind: consequence
- tag: ← the endpoint term of δS
- rests on: hp.action

let S(q, t) be the action along the actual path from a fixed start (q₀, t₀) to the end (q, t). Move the end. Along an actual path the integral in δS vanishes, so only the endpoint term is left, δS = Σ p_i δq_i; and along the path itself dS/dt = Σ p_i q̇_i − H.

```math
dS = \sum_i p_i\,dq_i - H\,dt: \qquad \frac{\partial S}{\partial q_i} = p_i, \qquad \frac{\partial S}{\partial t} = -H
```

- The momentum is the rate at which the action changes with the place of the end, and the energy is minus the rate at which it changes with the time of the end. The energy stands to the time as a momentum stands to its coordinate.

### Hamilton–Jacobi equation
- id: hj.eq
- kind: consequence
- tag: ← Action as a function of the endpoint: put p = ∂S/∂q into ∂S/∂t = −H
- rests on: hj.der

one partial differential equation of first order, for one function S(q, t), holds the whole law.

```math
\frac{\partial S}{\partial t} + H\Big(q, \frac{\partial S}{\partial q}\Big) = 0
```

- One solution describes a whole family of motions: at every point it gives the momentum p = ∂S/∂q of the trajectory that passes there.

### The fronts move at E/p
- id: hj.fronts
- kind: consequence
- tag: ← dS = Σ p_i dq_i − H dt: follow a surface S = const
- rests on: hj.der

the surfaces S = const in the space of the coordinates are the fronts of the action. The momentum says how closely they are packed, and the energy how fast they pass a fixed point. A point that keeps to one front moves so that

```math
\sum_i p_i\,dq_i = H\,dt, \qquad \text{with one coordinate:}\quad u = \frac{E}{p}
```

- The state moves with q̇ = ∂H/∂p, which is a different velocity. It does not ride on a front: it crosses the fronts, at the rate Σ p_i q̇_i − H = L.
- A constant added to H changes the speed of the fronts and not the motion.

### Conserved energy
- id: hj.energy
- kind: consequence
- tag: ← Conservation of energy
- graph label: Hamilton–Jacobi with conserved energy
- rests on: hj.eq, hp.energy

the energy E is constant along the path, and the action splits into a part that depends on the path in space and a part that depends on the time. W is the action without its time part, a function of the endpoint and of the energy.

```math
S = W - E\,(t - t_0), \qquad W = \int \sum_i p_i\,dq_i, \qquad H\Big(q, \frac{\partial W}{\partial q}\Big) = E
```

```math
dW = \sum_i p_i\,dq_i + (t - t_0)\,dE: \qquad \frac{\partial W}{\partial E} = t - t_0
```

- The time is the derivative of the action with respect to the energy, as the energy is minus its derivative with respect to the time.
- Among the paths of one energy from q₀ to q, taken in whatever time, the actual one makes W stationary (Maupertuis' principle).

### Period of a closed orbit
- id: hp.period
- kind: consequence
- tag: ← Conserved energy: ∂W/∂E = t − t₀, taken over one turn
- rests on: hj.energy

with one pair, a bounded motion of energy E runs round a closed level line H = E, which encloses the area A(E) of the phase plane. In one turn W grows by ∮ p dq = A(E) and the time by the period T, so

```math
T(E) = \frac{dA}{dE}, \qquad A(E) = \oint p\,dq
```

- An area of the phase plane is an action (← Poisson bracket), and action per energy is time.

## Freedom of description

One motion can be described in many ways. The action is a number that belongs to the path and not to the way the path is described, and it leaves three things free: the coordinates, a total derivative in L, and the parameter that labels the moments. None of them changes a motion: each relates two descriptions of the same one.

### Any coordinates
- id: lg.cov
- kind: consequence
- tag: ← the action is a number that belongs to the path
- rests on: lg.pf, hc.canon

describe the same paths in other coordinates, Q = Q(q, t). The action of a path is the same number, so the same paths make it stationary, and the Euler–Lagrange equations hold in the new coordinates in the same form, with L expressed through Q and Q̇.

```math
\frac{d}{dt}\frac{\partial L}{\partial \dot Q_i} = \frac{\partial L}{\partial Q_i}, \qquad P_i = \frac{\partial L}{\partial \dot Q_i} = \sum_j p_j\,\frac{\partial q_j}{\partial Q_i}
```

- The momenta change to match, and the change of (q, p) is a canonical transformation.

### L is fixed only up to a total derivative
- id: lg.total
- kind: consequence
- tag: ← δS = 0 with q fixed at the endpoints
- rests on: lg.pf, hc.canon

adding dΛ(q, t)/dt to L changes the action of every path only by a term at its ends, so the same paths make it stationary.

```math
L' = L + \frac{d\Lambda(q, t)}{dt} \;\Longrightarrow\; S' = S + \Lambda\Big|_{t_0}^{t_1}, \qquad \delta S' = \delta S
```

In the Hamiltonian picture the change is a canonical transformation. The coordinates stay as they are, every momentum is shifted by ∂Λ/∂q_i, and H by −∂Λ/∂t:

```math
p'_i = p_i + \frac{\partial\Lambda}{\partial q_i}, \qquad H' = H - \frac{\partial\Lambda}{\partial t}
```

- So the momentum of a coordinate, and the energy, are not fixed by the motion alone: they depend on the description. The velocities do not.

### Time as a coordinate
- id: lg.time
- kind: consequence
- tag: ← dS = Σ p_i dq_i − H dt: the time enters the action as a coordinate whose momentum is −H
- graph label: Time as a coordinate: the law as a constraint
- rests on: hj.der

label the points of a path by any parameter λ, and treat the time as one more coordinate, t(λ), with a momentum p_t of its own. The states of this larger phase space are restricted to the surface C = 0, and the action treats all the pairs alike. With a multiplier N(λ) for the restriction:

```math
C \equiv p_t + H(q, p, t) = 0, \qquad S = \int\Big[\sum_i p_i\,\frac{dq_i}{d\lambda} + p_t\,\frac{dt}{d\lambda} - N\,C\Big]\,d\lambda
```

Varying N gives C = 0. Varying the rest gives the flow of C, run at the rate N:

```math
\frac{dt}{d\lambda} = N, \qquad \frac{dq_i}{d\lambda} = N\,\frac{\partial H}{\partial p_i}, \qquad \frac{dp_i}{d\lambda} = -N\,\frac{\partial H}{\partial q_i}, \qquad \frac{dp_t}{d\lambda} = -N\,\frac{\partial H}{\partial t}
```

Divided by the first, these are Hamilton's equations, with dH/dt = ∂H/∂t. The law has become a condition on the states, the constraint C = 0, and the motion is the flow that the constraint generates.

- N is free. Relabelling the points of the path, λ → f(λ), only changes N, and the path in the space of q and t is the same. The parameter means nothing: what the law fixes is how the coordinates change with one another, and t is one of them.
- The generator of the change with λ is N C. It vanishes on every motion.

### No preferred parameter, no Hamiltonian
- id: lg.repar
- kind: consequence
- tag: ← Euler's theorem for a function of the first degree
- rests on: lg.time, lg.pf

the same holds for every action that does not change when the points of a path are relabelled, λ → f(λ). Then L dλ does not depend on the choice of λ, so L is of the first degree in the velocities dq_i/dλ, and

```math
\sum_i p_i\,\frac{dq_i}{d\lambda} - L = 0, \qquad p_i = \frac{\partial L}{\partial(dq_i/d\lambda)}
```

There is no Hamiltonian to generate the change with λ. The momenta depend only on the ratios of the velocities, and there is one ratio fewer than there are momenta, so the momenta obey a relation C(q, p) = 0. The law is this constraint, and the motion is its flow, run at a rate that the law leaves free.

## Symmetry and conservation

A symmetry is a transformation of the states that the law does not notice. It is not a change of description: it takes a motion into another motion. Because every observable is both a quantity and a generator, a symmetry and a conserved quantity are one fact, read in two directions. In the action picture the same fact says that a symmetry changes the action of a path only at its ends.

### Symmetry
- id: hc.sym
- kind: definition
- tag: definition
- rests on: hc.eqs, hc.canon

a canonical transformation that takes every motion into a motion: transform the state at each moment of a motion, and the new states again obey the law.

- A transformation that does not depend on the time is a symmetry exactly when it leaves H unchanged, up to an added constant: the new variables then obey Hamilton's equations with the same H.
- A continuous symmetry is a flow and has a generator (← Every continuous canonical transformation is a flow). It may be a different transformation at each moment, and its generator then contains the time.

### Noether's theorem
- id: hc.noether
- kind: consequence
- tag: ← antisymmetry of the bracket
- rests on: hc.sym, hp.energy

a flow is a symmetry exactly when its generator is conserved. Let F not contain the time. Along the flow of F the Hamiltonian changes at the rate {H, F}. Along the motion, which is the flow of H, the observable F changes at the rate {F, H}. By antisymmetry the two are one number with opposite signs:

```math
\frac{dH}{ds} = \{H, F\} = -\{F, H\} = -\frac{dF}{dt}
```

So the flow of F leaves H unchanged exactly when the flow of H leaves F unchanged. Symmetries and conserved quantities come in pairs, both ways.

In general F may contain the time, and its flow is then a different transformation at each moment. Shift each state of a motion by a small step ε of the flow: the shifted states obey Hamilton's equations with H + εḞ in place of H, where Ḟ = ∂F/∂t + {F, H} (← the Jacobi identity). The law is the same exactly when Ḟ does not depend on the state. Then F, less a function of the time alone, generates the same flow and is conserved: again a symmetry with its conserved generator. Such a symmetry does change H, by just as much as its own dependence on the time calls for:

```math
\delta H = \varepsilon\,\{H, F\} = \varepsilon\,\frac{\partial F}{\partial t} \quad\Longleftrightarrow\quad \dot F = 0
```

- The motion is itself a flow, and it is a symmetry when H does not contain the time: the pair is the shift in time and the energy (← Conservation of energy).
- If H does not contain a coordinate q_i, the shift of q_i is a symmetry, and its generator p_i is conserved.

### Noether's theorem, Lagrangian form
- id: lg.noether
- kind: consequence
- tag: ← Euler–Lagrange equations + L is fixed only up to a total derivative
- rests on: hc.noether, lg.total

a symmetry is here a change of the paths that alters the action only at its ends. If δq_i = ε f_i changes L at most by a total derivative, the charge Q is conserved: along an actual path δL = d/dt(Σ p_i δq_i), because ṗ_i = ∂L/∂q_i.

```math
\delta L = \varepsilon\,\frac{d\Lambda}{dt} \quad\Longrightarrow\quad Q = \sum_i p_i\,f_i - \Lambda = \text{const}
```

Q is the generator of the same symmetry in the Hamiltonian picture: δq_i = ε{q_i, Q}.

- Shift of q_i, when L does not contain q_i: f_i = 1, Λ = 0, so p_i is conserved.
- Shift in time, when L does not contain t: f_i = q̇_i, Λ = L, so the energy E = Σ p_i q̇_i − L is conserved.

### The mismatch of two flows is the flow of the bracket
- id: hc.commute
- kind: consequence
- tag: ← δA = ε{A, F} + the Jacobi identity
- rests on: hc.props

take a small step ε along the flow of F and a small step η along the flow of G. To first order the result does not depend on the order of the two steps. The mismatch appears at second order, and it is again a step of a flow, generated by the bracket of the two generators.

```math
\delta_F A = \varepsilon\,\{A, F\}, \qquad \delta_F\,\delta_G A - \delta_G\,\delta_F A = \varepsilon\eta\,\{A, \{G, F\}\}
```

- If the bracket is a constant, it generates nothing, and the two flows commute exactly. The shifts of a coordinate and of its own momentum are such a pair: {q_i, p_i} = 1.

### Poisson's theorem
- id: hc.poisson
- kind: consequence
- tag: ← the Jacobi identity
- rests on: hc.noether, hc.commute

the bracket of two conserved quantities is conserved.

```math
\frac{d}{dt}\{F, G\} = \{\dot F, G\} + \{F, \dot G\}
```

In terms of flows: the mismatch of two symmetries is a symmetry (← The mismatch of two flows is the flow of the bracket). The symmetries of a law form a closed family, and the brackets of their generators tell how it is built.

## Space and time

From here on the system is a set of particles in space: the coordinates are their Cartesian positions x_a, three for each particle, with the momenta p_a. Space and time have symmetries, and the law of an isolated system is required to share them. The generators of these symmetries are the energy, the momentum, the angular momentum and the generator of boosts; the mass enters through their brackets; and together the requirements fix the form of H, up to what the particles do to one another.

### Homogeneity and isotropy
- id: gi.homog
- kind: requirement
- tag: requirement
- rests on: hc.sym

the law of an isolated system singles out no moment of time, no place and no direction. A shift in time, a shift of the whole system in space and a turn of the whole system about any axis are symmetries.

- Time is homogeneous: H does not contain the time.
- Space is homogeneous: H does not change when every position is shifted by the same step.
- Space is isotropic: H does not change when all the positions and all the momenta are turned together about any axis.

The requirement is on the law, not on the states: the shifted and turned copies of a state move by the same law. A part of a system, taken alone, need not have these symmetries.

### Momentum generates shifts
- id: gi.shift
- kind: consequence
- tag: ← Noether's theorem, for shifts in space
- rests on: gi.homog, hc.noether

the flow of n̂·P, where P is the sum of all the momenta and n̂ a unit vector, moves every particle by the same step along n̂ and changes no momentum.

```math
\vec P = \sum_a \vec p_a, \qquad \frac{d\vec x_a}{ds} = \{\vec x_a,\ \hat n\cdot\vec P\} = \hat n, \qquad \frac{d\vec p_a}{ds} = 0
```

Space is homogeneous, so this flow is a symmetry, and the total momentum is conserved.

```math
\{\vec P, H\} = -\sum_a \frac{\partial H}{\partial \vec x_a} = 0
```

- H depends on the positions only through the differences x_a − x_b.
- Only the sum is conserved. The particles pass momentum to one another, and what one gains the others lose.

### Angular momentum generates rotations
- id: gi.rot
- kind: consequence
- tag: ← Noether's theorem, for rotations
- rests on: gi.homog, hc.noether

the flow of n̂·L turns the positions and the momenta of all the particles about the axis n̂, through the angle s.

```math
\vec L = \sum_a \vec x_a\times\vec p_a, \qquad \frac{d\vec x_a}{ds} = \hat n\times\vec x_a, \qquad \frac{d\vec p_a}{ds} = \hat n\times\vec p_a
```

Space is isotropic, so this flow is a symmetry, and the angular momentum is conserved: {L, H} = 0.

- H depends on the positions and the momenta only through quantities that a turn does not change, such as lengths and scalar products.

### Angular momentum algebra
- id: hc.angular
- kind: consequence
- tag: ← basic brackets + product rule
- rests on: gi.rot, hc.poisson

rotations about different axes do not commute: the mismatch of two small rotations about x and y is a rotation about z (← The mismatch of two flows is the flow of the bracket).

```math
\{L_x, L_y\} = L_z, \qquad \{L_y, L_z\} = L_x, \qquad \{L_z, L_x\} = L_y
```

- The bracket with L tells how a quantity turns. A vector V, such as x_a, p_a, P or L itself, has {V_i, L_j} = ε_ijk V_k. A scalar, such as p_a² or the distance |x_a − x_b|, has zero bracket with L.

### Boost and its generator
- id: gi.boost
- kind: definition
- tag: definition, Galilean boost
- rests on: gi.shift

a boost gives every particle the same additional velocity ε. At the time t it shifts every position by εt, and every momentum in proportion to ε. The coefficient m_a is a constant of the particle: its mass.

```math
\delta\vec x_a = \vec\varepsilon\,t, \qquad \delta\vec p_a = m_a\,\vec\varepsilon
```

At each moment this is a shift of the positions together with a shift of the momenta, and so a step of a flow. Its generator contains the time, because a boost is a different transformation at each moment.

```math
\vec K = t\,\vec P - M\vec X, \qquad M = \sum_a m_a, \qquad \vec X = \frac{1}{M}\sum_a m_a\,\vec x_a
```

- M is the total mass and X the centre of mass. {X_i, P_j} = δ_ij: X and P are a canonical pair, and under shifts and boosts the whole system behaves as one particle of mass M at X with the momentum P.
- A boost is the passage to a frame of reference that moves with the velocity −ε.

### Principle of relativity
- id: gi.rel
- kind: requirement
- tag: requirement
- rests on: gi.boost

the laws are the same in all frames of reference that move uniformly relative to one another. Such frames are called inertial. A boost is then a symmetry, and its generator K is conserved (← Noether's theorem).

- Velocity has no absolute meaning: no experiment inside an isolated system shows how fast the system moves as a whole.
- K itself is conserved, and not only K less some function of the time (← Noether's theorem): such a function would be a vector that the law singles out, and space is isotropic.

### When K is conserved
- id: gi.when
- kind: consequence
- tag: ← The law for any observable, for K
- rests on: gi.rel

the total momentum is the total mass times the velocity of the centre of mass.

```math
\dot{\vec K} = \vec P + t\,\{\vec P, H\} - M\{\vec X, H\} = \vec P - M\dot{\vec X} = 0 \;\Longleftrightarrow\; \sum_a m_a\,\frac{\partial H}{\partial \vec p_a} = \vec P
```

- {P, H} = 0 because space is homogeneous (← Momentum generates shifts). Relativity adds a second condition, on the way H depends on the momenta.
- P is constant, so the centre of mass moves uniformly, whatever the particles do to one another: X(t) = X(0) + (P/M) t. This is the law of inertia for the system as a whole.

### Form of H
- id: gi.form
- kind: consequence
- tag: ← the conditions that shifts, rotations and boosts put on H
- graph label: Galilean-invariant form of H
- rests on: gi.when, gi.rot

the energy of the motion as a whole splits off, and the rest, H_int, knows nothing of that motion.

```math
H = \frac{\vec P^{\,2}}{2M} + H_{\text{int}}
```

The first term satisfies the condition of relativity by itself, since Σ m_a ∂(P²/2M)/∂p_a = P. So H_int must not change when every p_a is shifted by m_a ε, nor when every x_a is shifted by the same step. It depends only on the relative positions x_a − x_b and the relative velocities p_a/m_a − p_b/m_b, and on these only through scalars.

- The system as a whole moves as one free particle of mass M: uniformly, with the energy P²/2M.
- A boost changes the energy by ε·P. It changes neither H_int nor anything that happens inside the system.

### A free particle has H = p²/2m
- id: gi.free
- kind: consequence
- tag: ← Form of H, for one particle
- rests on: gi.form, lg.noether

a particle alone has nothing to be relative to, so H_int is a constant, and a constant in H changes nothing.

```math
H = \frac{\vec p^{\,2}}{2m}, \qquad \dot{\vec x} = \frac{\vec p}{m}, \qquad \dot{\vec p} = 0, \qquad L = \tfrac12\,m\,\dot{\vec x}^{\,2}
```

- The particle moves uniformly in a straight line: the law of inertia.
- The kinetic energy p²/2m is not a postulate. It is the only H of a single particle that has the symmetries of space and time, and the mass in it is the constant by which a boost shifts the momentum.
- For particles that do not act on one another, H is the sum of such terms.
- A boost is a symmetry although L is not the same after it: L changes by a total derivative, δL = m ẋ·ε = d(ε·m x)/dt, and the conserved charge is ε·K (← Noether's theorem, Lagrangian form).

### Free particle: S = p·x − Et
- id: hj.free
- kind: consequence
- tag: ← Hamilton–Jacobi equation with H = p²/2m
- rests on: gi.free, hj.eq, hj.fronts

for the motions with one given momentum p the Hamilton–Jacobi equation is solved by

```math
S = \vec p\cdot\vec x - E\,t, \qquad E = \frac{\vec p^{\,2}}{2m}
```

- The fronts are planes at right angles to p, and the particle crosses them at right angles. They move at the speed E/|p| = |p|/2m, half the speed of the particle, |∂E/∂p| = |p|/m (← The fronts move at E/p).
- The particle is where the fronts of neighbouring momenta keep in step: ∂S/∂p = x − (p/m) t stays constant along the motion.

### Ten symmetries, ten conserved quantities
- id: gi.ten
- kind: summary
- tag: ← all of the above
- rests on: hc.angular, gi.form

an isolated system has ten continuous symmetries, those of space and time (the Galilean group), and each has its conserved generator.

| Symmetry | Generator | What is conserved |
| --- | --- | --- |
| Shift in time | H | energy |
| Shift in space, three directions | P | momentum |
| Rotation, three axes | L | angular momentum |
| Boost, three directions | K = tP − MX | uniform motion of the centre of mass |

Their brackets (the Galilean algebra):

```math
\{L_i, L_j\} = \varepsilon_{ijk}L_k, \qquad \{P_i, L_j\} = \varepsilon_{ijk}P_k, \qquad \{K_i, L_j\} = \varepsilon_{ijk}K_k, \qquad \{H, L_i\} = 0
```

```math
\{P_i, P_j\} = 0, \qquad \{P_i, H\} = 0, \qquad \{K_i, K_j\} = 0
```

```math
\{K_i, P_j\} = -M\,\delta_{ij}, \qquad \{K_i, H\} = -P_i
```

- The first line tells how each generator turns: P, K and L are vectors, and H is a scalar. The second says that shifts commute with one another and with the motion, and boosts with one another.
- The third holds what is special to boosts. {K_i, H} = −P_i: a boost changes the energy by ε·P, and the time that K contains explicitly makes up for it, K̇ = ∂K/∂t + {K, H} = P − P = 0. {K_i, P_j} is a constant, and a constant generates nothing, so a boost and a shift commute (← The mismatch of two flows is the flow of the bracket). But the constant is not zero: mass enters mechanics here, as the constant in the brackets of the symmetries.
- The family is closed (← Poisson's theorem), and its members are tied to one another. A law that is the same at all times and in all inertial frames conserves H and K, hence their bracket P: it is the same at all places.
- Three quantities have zero bracket with all ten generators: the mass M, the internal energy H_int = H − P²/2M, and the square of the internal angular momentum, L − X × P. No shift, turn or boost changes them, and neither does the motion. They say what the system is; the ten generators say where it is, how it is turned and how it moves.

## Particles and forces

What the particles do to one another. The simplest interaction that the symmetries allow gives Newton's laws; a change of frame or of coordinates brings forces of its own, all proportional to the mass; and near an equilibrium every system moves in the same way.

### Interaction through a potential
- id: tv.H
- kind: definition
- tag: definition: the simplest interaction that the symmetries allow
- graph label: Interaction through a potential: H = T + V
- rests on: gi.free

the interaction leaves the momenta where they are in H, in the kinetic energies of free particles, and adds a function of the positions alone, the potential energy V.

```math
H = \sum_a \frac{\vec p_a^{\,2}}{2m_a} + V(x) = T + V, \qquad L = \sum_a \tfrac12\,m_a\,\dot{\vec x}_a^{\,2} - V(x) = T - V
```

- The kinetic energy passes the test of relativity, Σ m_a ∂T/∂p_a = P, and V contains no momenta. So H has all the symmetries of space and time exactly when V depends only on the relative positions x_a − x_b, through scalars such as the distances between the particles (← Form of H).
- An interaction that contains the velocities is not of this form.

### Newton's laws
- id: tv.newton
- kind: consequence
- tag: ← the law of motion, applied to x_a and p_a
- rests on: tv.H

the momentum of a particle is its mass times its velocity, and it changes at the rate of the force on the particle, which is minus the slope of V (the second law).

```math
\dot{\vec x}_a = \frac{\vec p_a}{m_a}, \qquad \dot{\vec p}_a = -\frac{\partial V}{\partial \vec x_a} \equiv \vec F_a \quad\Longrightarrow\quad m_a\,\ddot{\vec x}_a = \vec F_a
```

- With no force a particle moves uniformly in a straight line (the first law; ← A free particle has H = p²/2m).
- The forces add up to zero, Σ F_a = 0, because space is homogeneous, and so do their moments, Σ x_a × F_a = 0, because it is isotropic. Two particles act on each other with equal and opposite forces, along the line between them (the third law).

### Reversal of motion
- id: tv.rev
- kind: consequence
- tag: ← H does not change when every momentum is reversed
- rests on: tv.H

if q(t), p(t) is a motion, then q(−t), −p(−t) is a motion too: the same path, passed backwards.

```math
H(q, -p) = H(q, p)
```

Reversing t and p together changes the sign of both sides of q̇_i = ∂H/∂p_i and of neither side of ṗ_i = −∂H/∂q_i.

- This says more than the conservation of information. Every flow can be run backwards, but in general the backward flow belongs to another law, that of −H. Here it belongs to the same law, which therefore does not tell the past from the future.
- It is not a symmetry as defined above (← Symmetry). Reversing the momenta changes the sign of every bracket, and it takes a motion into a motion run backwards. It is not a flow, and no conserved quantity belongs to it.
- The same holds for every H that is even in the momenta.

### Accelerated frame
- id: tv.frame
- kind: consequence
- tag: ← Any coordinates + L is fixed only up to a total derivative
- graph label: An accelerated frame adds a force proportional to mass
- rests on: tv.newton, lg.cov, lg.total

describe the same motion from a frame that moves with a constant acceleration w: x_a = x′_a + ½ w t². The potential energy holds only relative positions and does not change. The kinetic energy gains a term of the first degree in the new positions and a total derivative, with Λ = t w·Σ m_a x′_a + M w² t³/6.

```math
L = \sum_a\Big(\tfrac12\,m_a\,\dot{\vec x}_a'^{\,2} - m_a\,\vec w\cdot\vec x_a'\Big) - V + \frac{d\Lambda}{dt}, \qquad m_a\,\ddot{\vec x}_a' = \vec F_a - m_a\,\vec w
```

- The frame adds to every particle a force −m_a w, proportional to its mass: an apparent force. Every particle gets the same additional acceleration −w, whatever its mass.
- A uniform velocity of the frame cannot be detected at all (← Principle of relativity). Its acceleration can, but only as a force of this one kind; and a force of this kind, the same acceleration for all particles, can always be removed by a change of frame.

### Kinetic energy is a metric
- id: tv.metric
- kind: consequence
- tag: ← L = T in any coordinates; indices up, summed
- rests on: gi.free, lg.cov, hj.energy

in any coordinates q the kinetic energy of a free particle is a quadratic form in the velocities. Its coefficients g_ij(q) are a metric: they give the length of every path in the space of the coordinates, ds² = g_ij dq^i dq^j. The Euler–Lagrange equations of free motion are the equation of a geodesic.

```math
L = \tfrac12\,m\,g_{ij}(q)\,\dot q^i\dot q^j \;\Longrightarrow\; \ddot q^i + \Gamma^i_{jk}\,\dot q^j\dot q^k = 0, \qquad \Gamma^i_{jk} = \tfrac12\,g^{il}\big(\partial_j g_{lk} + \partial_k g_{lj} - \partial_l g_{jk}\big)
```

- The Γ terms are the apparent forces of the coordinates. They are proportional to the mass, so the mass drops out of the motion: all free particles move alike.
- With the energy fixed, W = ∫ Σ p_i dq^i = √(2mE) × the length of the path. The actual path makes its length stationary (← Conserved energy): free motion follows the straightest lines of the metric, at a constant speed.

### Small oscillations
- id: tv.osc
- kind: consequence
- tag: ← Taylor expansion of V near a minimum; masses scaled to equal m
- rests on: tv.H, hp.period

near a minimum of V the potential is quadratic in the displacements q_i, and the law is linear. A rotation of the coordinates to the eigenvectors of V_ij = ∂²V/∂q_i∂q_j (the normal modes) splits the motion into independent harmonic oscillators; ω_k² are the eigenvalues of V_ij/m.

```math
H \approx \sum_i \frac{p_i^2}{2m} + \frac12\sum_{i,j} V_{ij}\,q_i q_j = \sum_k \Big(\frac{P_k^2}{2m} + \frac{m\,\omega_k^2 Q_k^2}{2}\Big), \qquad Q_k(t) = A_k\cos(\omega_k t + \phi_k)
```

- Each mode turns in its own phase plane (Q_k, P_k) at the angular rate ω_k, whatever its energy. Its orbit of energy E encloses the area 2πE/ω_k, so the period dA/dE = 2π/ω_k is the same for all its orbits (← Period of a closed orbit), and the energy of a mode is its frequency times the area of its orbit, divided by 2π.
- Whatever the system, its small motions about a stable equilibrium are of this one kind. All that tells one system from another is the list of its frequencies.
