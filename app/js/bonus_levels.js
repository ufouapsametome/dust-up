/* Dust-Up, the bonus levels: where they live and how they get into the game. The levels themselves are in bonus_levels1.js and up, eight to a file.
   A bonus level has one round. It is won like any other level, but its hairy balls and its star count for nobody's trophy: they are what the trophies open.
   They stand at the very end of the list of levels, whatever place they belong to, so that no other level gets another number. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./bonus_rules.js'); module.exports = make(require('./sim.js'), require('./levels.js')); for (const n of [1, 2, 3, 4, 5, 6]) try { require(`./bonus_levels${n}.js`); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND' || !String(e.message).includes(`bonus_levels${n}.js`)) throw e; } }
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  /* one place for each campaign, at the end of it. The first two have had theirs all along */
  const PLACES = [4, 9], NEW = [['cabinet13', 'The Medicine Cabinet'], ['scrambled13', 'Scrambled Channels'], ['shed13', 'Behind the Shed'], ['tupper13', 'Mystery Tupperware'], ['glove13', 'The Glove Box'], ['baggage13', 'Unclaimed Baggage'], ['coats13', 'The Coat Pile']];
  NEW.forEach(([key, name], i) => { PLACES.push(Levels.WORLDS.length); Levels.WORLDS.push({ key, name, camp: i + 2, bonus13: 1 }); });
  const ALL = [], D = Levels.DATA, put = (k, id, v) => { if (v) (D[k] = D[k] || {})[id] = v; };
  /* c: the campaign, counted from 0. by: what opens it (bonus.js reads this): ['pom'] or ['star'], everything in the campaign; ['pom', place] or ['star', place], everything in one place; ['egg', name] */
  const add = list => { for (const d of list) { const n = +d.id.slice(2); Object.assign(d, { world: PLACES[d.c], room: Sim.BONUS13.room + n, bonus13: n, n9: 5000 + n, tough: d.tough || 1, settle: d.settle || 0 }); ALL.push(d); Levels.defs.push(d); put('CHAL', d.id, d.star); put('GOALS', d.id, d.pom); } };
  { const two = Levels.round2; Levels.round2 = id => { const i = Levels.index(id), d = Levels.defs[i]; return d && d.bonus13 ? Levels.get(i) : two(id); }; }          // nobody gets to a second round of these, but a script may ask
  return (Levels.bonus13 = { PLACES, ALL, add });
});
