/* Dust-Up: the order in which the levels of the first six campaigns are played (10.15). The owner wanted every place to get harder as it goes, and up to 10.14 it went up and down. So the levels changed places, inside their own twenty. None was rebuilt, and both rounds of a level moved together.
   How hard a level is was measured, not guessed: how often the automated player wins it without understanding it, in both rounds, and where the way to win is written beside it, how many tries somebody needs who has understood it. Round 1 counts for about two thirds. "How hard is it?" in README.md has the numbers and the rules; Reference/New order in 10.15.md says where every level went.
   What had to stay where it was: the bosses at 10 and 20, the six epics, the first level of most places, and the levels that introduce somebody, in front of all the others he is in.

   Each line is one place, 1 to 10 and then 11 to 20. To move a level, move its code. A place has to keep exactly the levels it has.
   n0      the number a level had in the list up to 10.14. Its brickwork is made from that number (build in levels.js), so it looks and breaks as it always did, wherever it stands now
   order0  the levels of each place as they stood up to 10.14. main.js needs it for saved games from before: whoever could play a level then can still play it */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./levels.js')); else make(root.Levels); })(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels) {
  'use strict';
  const ORDER = [
    'c1 c2 c3 c6 c17 c9 c7 c15 c16 c10   c18 c4 c5 c8 c14 c11 c19 c12 c13 c20',                                 // The Casting Couch
    'k1 k9 k14 k2 k3 k4 k13 k15 k7 k10   k11 k12 k6 k5 k17 k8 k18 k16 k19 k20',                                 // The Sticky Floor
    'a1 a16 a2 a7 a6 a9 a19 a4 a8 a10   a17 a14 a11 a3 a5 a18 a12 a13 a15 a20',                                 // The Attic
    'l1 l3 l17 l4 l2 l5 l12 l8 l9 l10   l11 l6 l7 l14 l15 l19 l18 l16 l13 l20',                                 // The Laundry Room
    'm1 m16 m12 m3 m15 m19 m7 m4 m17 m10   m8 m5 m18 m9 m2 m6 m13 m11 m14 m20',                                 // The Hairy Moon
    't1 t13 t3 t8 t19 t4 t14 t15 t9 t10   t2 t16 t12 t17 t6 t7 t18 t11 t5 t20',                                 // Tin Can Station
    'b1 b5 b7 b8 b9 b3 b2 b17 b14 b10   b13 b19 b4 b15 b11 b12 b6 b18 b16 b20',                                 // The Chastity Belt
    'p1 p3 p8 p7 p4 p13 p15 p9 p2 p10   p18 p11 p6 p14 p17 p12 p5 p16 p19 p20',                                 // Planet Sock
    'd1 d2 d7 d4 d3 d14 d17 d12 d6 d10   d13 d16 d18 d5 d19 d15 d9 d11 d8 d20',                                 // Floater Harbor
    'h1 h3 h9 h8 h7 h4 h2 h14 h5 h10   h16 h17 h13 h15 h18 h6 h12 h19 h11 h20',                                 // The Shityard
    'r1 r7 r3 r4 r9 r17 r14 r5 r8 r10   r6 r19 r2 r15 r16 r12 r13 r18 r11 r20',                                 // Queef Reef
    'e12 e11 e13 e2 e8 e15 e19 e3 e17 e10   e1 e9 e16 e14 e7 e6 e5 e18 e4 e20',                                 // Balls Deep
    'q1 q2 q4 q14 q17 q13 q8 q5 q9 q10   q11 q15 q18 q12 q16 q7 q3 q19 q6 q20',                                 // Saturday Smut
    'n1 n3 n7 n2 n14 n11 n9 n5 n19 n10   n13 n4 n8 n17 n18 n6 n16 n15 n12 n20',                                 // Reverse Cowgirl
    'x1 x13 x6 x3 x7 x14 x9 x2 x5 x10   x12 x18 x16 x19 x4 x8 x15 x17 x11 x20',                                 // The Skin Flick
    'g1 g7 g17 g9 g8 g5 g16 g14 g15 g10   g13 g3 g18 g12 g2 g4 g19 g6 g11 g20',                                 // Spin to Sin
    'o1 o3 o4 o12 o5 o6 o16 o7 o15 o10   o11 o18 o2 o9 o17 o13 o8 o19 o14 o20',                                 // The Patio
    'v1 v3 v13 v8 v4 v6 v9 v14 v16 v10   v18 v5 v17 v12 v2 v11 v15 v19 v7 v20',                                 // The Eggplant Patch
    'u1 u4 u18 u9 u13 u11 u12 u19 u5 u10   u17 u7 u8 u2 u15 u6 u3 u16 u14 u20',                                 // The Hard Wood
    'z1 z3 z8 z4 z11 z6 z2 z16 z14 z10   z18 z12 z5 z17 z19 z13 z7 z9 z15 z20',                                 // The Shit Heap
    'i1 i3 i8 i11 i2 i6 i12 i13 i14 i10   i4 i5 i19 i18 i9 i16 i17 i7 i15 i20',                                 // The Shit List
    'y8 y16 y18 y6 y13 y4 y5 y11 y7 y10   y1 y17 y2 y15 y14 y19 y3 y9 y12 y20',                                 // Four-Letter Town
    'f1 f19 f6 f7 f12 f3 f13 f8 f9 f10   f18 f14 f11 f4 f15 f16 f17 f5 f2 f20',                                 // Shrinkage
    'w9 w19 w6 w3 w14 w18 w2 w7 w8 w10   w5 w17 w1 w16 w4 w15 w11 w13 w12 w20',                                 // From Behind
  ];
  const D = Levels.defs, at = new Map(D.map((d, i) => [d.id, i])); Levels.order0 = {};
  for (const line of ORDER) {
    const ids = line.split(/\s+/), w = D[at.get(ids[0])].world, was = D.filter(d => d.world === w).map(d => d.id);
    if (was.length !== ids.length || new Set(ids).size !== ids.length || !ids.every(id => was.includes(id))) throw new Error('order.js: ' + Levels.WORLDS[w].name + ' does not have exactly its own levels');
    Levels.order0[w] = was; const first = at.get(was[0]), defs = ids.map(id => D[at.get(id)]); for (const id of was) D[at.get(id)].n0 = at.get(id); defs.forEach((d, k) => { D[first + k] = d; });
  }
  Levels.built[22] = [];          // the GAME number of this order. Nothing was rebuilt, but saved games from before it need a second look (moved in main.js)
  return Levels;
});
