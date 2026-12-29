/* Clockwork, batch 3. A scrap crane moves along a rail. Its magnet carries the anvil as a kinematic body.
   Releasing the magnet returns it to normal physics, including any speed it has when it comes off. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./gears2.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, KIND, STEP } = Sim;
  KIND.trunk = { mat: 'wood', w: 2.6, h: 1.45, x: 1 };
  X.tools = [].concat(X.tools, (b, ctx) => {
    b.gantry = (left, right, height, empty) => {
      b.put('anvil', empty ? right : left, empty ? 4.05 : height - 1.35, { heavy: 3.2, strong: 20, with: { gantry: { left, right, height, empty } } });
      b.prop('bulkhead', (left + right) / 2, height + 1.52, right - left + 2.8, .3);
    };
  });
  const set = X.set, air = X.air, busy = X.busy, press = X.press.plunger;
  X.set = s => {
    const own = set(s), load = s.items.find(o => o.spec.gantry);
    if (!load) return own;
    const { left, right, height, empty } = load.spec.gantry;
    s.crane = { left, right, height, load, x: left, target: left, loaded: !empty, stock: !!empty };
    if (!empty) load.body.setType('kinematic');
    return true;
  };
  X.press.plunger = (s, o, t) => {
    const old = o.pressT;
    press(s, o, t);
    const c = s.crane;
    if (!c || o.pressT === old) return;
    if (o.spec.by === 'MOVE') {
      c.from = c.x; c.target = c.target === c.left ? c.right : c.left;
      c.start = t; c.duration = Math.max(.12, Math.abs(c.target - c.from) / 7.6);
      s.events.push({ e: 'traverse', x: c.x, y: c.height });
    } else if (o.spec.by === 'DROP' && c.loaded) {
      const b = c.load.body, v = b.getLinearVelocity().clone();
      c.loaded = false;
      b.setType('dynamic'); b.setLinearVelocity(v); b.setAwake(true);
      s.events.push({ e: 'letgo', x: c.x, y: c.height - .5 });
    }
  };
  const ease = u => u * u * (3 - 2 * u);
  X.air = (s, t, all) => {
    air(s, t, all);
    const c = s.crane;
    if (!c || s.held || c.load.dead) return;
    if (c.start != null) {
      const u = Math.min(1, (t - c.start) / c.duration);
      c.x = c.from + ease(u) * (c.target - c.from);
      if (u >= 1) {
        c.start = null; c.x = c.target;
        const p = c.load.body.getPosition();
        if (c.stock && Math.abs(p.x - c.x) < .6 && c.height - p.y < 2.6) {
          c.loaded = true; c.stock = false; c.lift = t; c.low = p.y;
          c.load.body.setType('kinematic');
          s.events.push({ e: 'grabIron', x: c.x, y: p.y });
        }
      }
    }
    if (c.loaded) {
      const b = c.load.body, p = b.getPosition(), top = c.height - .9;
      const y = c.lift ? c.low + ease(Math.min(1, (t - c.lift) / .34)) * (top - c.low) : top;
      b.setLinearVelocity(new pl.Vec2((c.x - p.x) / STEP, (y - p.y) / STEP));
    }
  };
  X.busy = s => busy(s) || !!(s.crane && !s.crane.load.dead && (s.crane.start != null || s.t - s.crane.lift < .4));
  return Sim;
});
