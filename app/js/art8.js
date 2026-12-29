/* Clockwork, batch 3. A cast iron trolley and its lifting magnet, in world units. */
(function () {
  'use strict';
  const A = window.Art, { fill, ink, box, oval } = A.cel, { line } = A.big;
  A.kit.paint.trunk = A.kit.props.suitcase;
  A.gantry = (g, c, flat, clock) => {
    flat(); g.save(); g.translate(c.x, -c.height);
    const dark = '#251d32', gold = '#ffb334';
    const plate = (x,y,w,h,r,top,low) => {
      const path = box(x,y,w,h,r);
      fill(g,path,A.lin(g,0,y,0,y+h,top,low)); ink(g,path,dark,.055);
    };
    for (const e of [-1,1]) {
      const x = e * .48;
      fill(g,oval(x,-1.46,.22),dark); fill(g,oval(x,-1.46,.154),'#bec5d7');
      const a = c.x * 4;
      line(g,dark,.044,x-.105*Math.cos(a),-1.46-.105*Math.sin(a),x+.105*Math.cos(a),-1.46+.105*Math.sin(a));
      line(g,dark,.104,x,-1.25,e*.27,-.25); line(g,'#bfc6d7',.045,x,-1.25,e*.27,-.25);
    }
    plate(-.86,-1.41,1.72,.45,.09,'#ffda61','#d86b1f');
    for(let i=-2; i<=2; i++) line(g,dark,.115,i*.28-.097,-1.35,i*.28+.097,-1.025);
    plate(-.32,-.97,.64,.31,.06,'#6c7486','#27243e');
    fill(g,oval(0,-.818,.107),c.loaded ? '#8dff78' : gold);
    plate(-.45,-.32,.9,.25,.06,'#f67762','#b51537');
    plate(-.75,-.11,1.5,.48,.1,'#ff7763','#be1532');
    plate(-.76,.24,1.52,.19,.04,'#e8f0fa','#74758c');
    for(const e of [-1,1]) {
      fill(g,oval(e*.58,.08,.067),dark); fill(g,oval(e*.58,.065,.034),'#f7eedd');
      if (c.loaded || c.stock) {
        g.globalAlpha=.55+.25*Math.sin(7*clock);
        for(let i=0;i<2;i++) {
          g.strokeStyle='#91f5ff'; g.lineWidth=.055; g.beginPath();
          g.arc(e*.76,.42,.19+i*.14,e===1?-.52:1.67,e===1?1.47:3.66); g.stroke();
        }
        g.globalAlpha=1;
      }
    }
    A.txt(g,'N    S',0,.078,.27,'#ffefc5');
    g.restore();
  };
})();
