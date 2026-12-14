/* ==========================================================================
   GABRIEL RODRIGUEZ — scroll-morphing particle background
   One cloud of glowing particles re-forms into a new 3D shape for each
   section as you scroll: halo → globe → double helix → wave → knot →
   galaxy → lattice → the GR logo at the contact section.
   Needs three.js r128. If WebGL is missing it adds nothing.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.THREE) return;
  var T = window.THREE;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = innerWidth < 760;
  var lowEnd = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  var N = small || lowEnd ? 3000 : 6000;

  var canvas = document.createElement('canvas');
  canvas.id = 'scene3d'; canvas.setAttribute('aria-hidden', 'true');
  var R;
  try { R = new T.WebGLRenderer({ canvas: canvas, antialias: false, alpha: false, powerPreference: 'high-performance' }); } catch (e) { return; }
  var PR = Math.min(devicePixelRatio || 1, 1); // soft glowing points don't need retina resolution
  R.setPixelRatio(PR);
  R.setClearColor(0x050818, 1);
  document.body.insertBefore(canvas, document.body.firstChild);
  document.documentElement.classList.add('has-3d');

  var scene = new T.Scene(), cam = new T.PerspectiveCamera(42, 1, .1, 100);
  cam.position.set(0, 0, 13);

  function rng(s) { var a = s >>> 0; return function () { a |= 0; a = a + 0x6d2b79f5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var rand = rng(7771), TAU = Math.PI * 2;
  var gauss = function () { return (rand() + rand() + rand() - 1.5) / 1.5; };

  /* ---------------- shapes (each returns N xyz points) ---------------- */
  function make(fn) { var a = new Float32Array(N * 3); for (var i = 0; i < N; i++) { var p = fn(i, i / N); a[i * 3] = p[0]; a[i * 3 + 1] = p[1]; a[i * 3 + 2] = p[2]; } return a; }
  var SH = {
    halo: make(function () { var a = rand() * TAU, r = 4.6 + gauss() * .35, h = gauss() * .25; return [Math.cos(a) * r, Math.sin(a) * r * .62 + h, Math.sin(a) * r * .5 + gauss() * .2]; }),
    globe: make(function (i) { var y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), th = i * 2.399963, R0 = 3.1 + (rand() < .12 ? gauss() * .4 : 0); return [Math.cos(th) * r * R0, y * R0, Math.sin(th) * r * R0]; }),
    helix: make(function (i, u) { var strand = i % 3, t = (u - .5) * 9, a = t * 1.25 + (strand === 1 ? Math.PI : 0);
      if (strand === 2) { var k = Math.floor(u * 40) / 40, tt = (k - .5) * 9, aa = tt * 1.25, m = rand(); return [Math.cos(aa) * 1.6 * (1 - 2 * m), tt, Math.sin(aa) * 1.6 * (1 - 2 * m)]; }
      return [Math.cos(a) * 1.6 + gauss() * .08, t + gauss() * .05, Math.sin(a) * 1.6 + gauss() * .08]; }),
    wave: make(function () { var x = (rand() - .5) * 16, z = (rand() - .5) * 9; return [x, Math.sin(x * .55) * .9 + Math.cos(z * .7 + x * .2) * .6 - 1.2, z]; }),
    knot: make(function (i, u) { var t = u * TAU, p = 2, q = 3, r = 1.6 + .6 * Math.cos(q * t), j = gauss() * .14;
      return [r * Math.cos(p * t) * 1.25 + j, r * Math.sin(p * t) * 1.25 + gauss() * .14, -.6 * Math.sin(q * t) * 1.6 + gauss() * .14]; }),
    galaxy: make(function () { var arm = Math.floor(rand() * 3), d = Math.pow(rand(), .7) * 5, a = d * .9 + arm * TAU / 3 + gauss() * .35 / (d * .4 + .4);
      return [Math.cos(a) * d, gauss() * .18 * (1.2 - d / 5), Math.sin(a) * d]; }),
    lattice: make(function () { var s = 6, g = 1.2, ax = Math.floor(rand() * 3), c = [Math.round((rand() - .5) * s) * g / 1.2 * .9, Math.round((rand() - .5) * s) * g / 1.2 * .9, Math.round((rand() - .5) * s) * g / 1.2 * .9];
      c[ax] = (rand() - .5) * s * .9; return c; }),
    logo: null
  };
  SH.logo = SH.halo; // replaced when the logo image is sampled

  /* sample the logo into points */
  (function () {
    var img = new Image();
    img.onload = function () {
      try {
        var w = 160, h = Math.round(160 * img.height / img.width), c = document.createElement('canvas'); c.width = w; c.height = h;
        var x = c.getContext('2d'); x.drawImage(img, 0, 0, w, h);
        var d = x.getImageData(0, 0, w, h).data, pts = [];
        for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) if (d[(yy * w + xx) * 4 + 3] > 140) pts.push([xx, yy]);
        if (pts.length < 50) return;
        var sc = 7.5 / w;
        SH.logo = make(function () { var p = pts[Math.floor(rand() * pts.length)]; return [(p[0] - w / 2 + rand() - .5) * sc, -(p[1] - h / 2 + rand() - .5) * sc, gauss() * .12]; });
        if (curB === 7 || curA === 7) setPair(curA, curB, true);
      } catch (e) {}
    };
    img.src = 'assets/logo.png';
  })();

  /* ---------------- sections → shapes ---------------- */
  var STOPS = [
    { sel: '#top', s: 'halo', x: 2.6, y: -.3, sc: 1, ry: 0, a: .9, fy: -.35, rx: .15 },
    { sel: '#volterra', s: 'globe', x: 3.6, y: .2, sc: 1, ry: .12, a: .75 },
    { sel: '#valle', s: 'helix', x: 4, y: 0, sc: 1, ry: .25, a: .7 },
    { sel: '#onboarding', s: 'wave', x: 0, y: -.8, sc: 1, ry: .04, a: .6 },
    { sel: '#systems', s: 'knot', x: 3.4, y: .3, sc: 1, ry: .18, a: .7 },
    { sel: '#work', s: 'galaxy', x: 1.6, y: -1.6, sc: 1.1, ry: .1, a: .85 },
    { sel: '#services', s: 'lattice', x: 3.6, y: 0, sc: .9, ry: .14, a: .6 },
    { sel: '#contact', s: 'logo', x: 0, y: .4, sc: 1.25, ry: 0, a: .6, fy: 0, rx: 0 }
  ];
  var els = STOPS.map(function (s) { return document.querySelector(s.sel); });

  /* ---------------- geometry + shader ---------------- */
  var g = new T.BufferGeometry(), seed = new Float32Array(N);
  for (var i = 0; i < N; i++) seed[i] = rand();
  var aA = new T.BufferAttribute(new Float32Array(N * 3), 3), aB = new T.BufferAttribute(new Float32Array(N * 3), 3);
  g.setAttribute('position', aA); g.setAttribute('aB', aB); g.setAttribute('aS', new T.BufferAttribute(seed, 1));
  var U = { uT: { value: 0 }, uMix: { value: 0 }, uPx: { value: 1 }, uA: { value: 1 }, uM: { value: new T.Vector2() } };
  var mat = new T.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader:
      'uniform float uT;uniform float uMix;uniform float uPx;uniform vec2 uM;attribute vec3 aB;attribute float aS;varying float vS;varying float vK;varying float vD;' +
      'void main(){float m=smoothstep(0.,1.,clamp((uMix-aS*.35)/.65,0.,1.));vec3 p=mix(position,aB,m);' +
      'float burst=sin(m*3.14159);vec3 dir=normalize(vec3(sin(aS*91.),cos(aS*57.),sin(aS*23.))+.001);p+=dir*burst*(1.2+aS*1.4);' +
      'p+=.06*vec3(sin(uT*.8+aS*40.),cos(uT*.7+aS*30.),sin(uT*.6+aS*20.));' +
      'vec4 mv=modelViewMatrix*vec4(p,1.);vec2 sp=mv.xy/(-mv.z);float md=length(sp-uM*vec2(.9,.6));mv.xy+=normalize(sp-uM+.0001)*.5*exp(-md*6.)*(-mv.z)*.05;' +
      'vD=-mv.z;vS=aS;vK=clamp((p.x+5.)/10.,0.,1.);gl_PointSize=uPx*(1.4+aS*2.2)*(14./vD);gl_Position=projectionMatrix*mv;}',
    fragmentShader:
      'uniform float uT;uniform float uA;varying float vS;varying float vK;varying float vD;' +
      'void main(){float d=length(gl_PointCoord-.5);float g=smoothstep(.5,0.,d);vec3 c=mix(vec3(.184,.435,.9),vec3(.173,.765,.682),vK);' +
      'float tw=step(.985,fract(vS*97.+uT*.12));c=mix(c,vec3(.9,1.,.98),tw*.8+g*g*.25);float a=g*(.55+tw*.45)*uA*smoothstep(25.,9.,vD);gl_FragColor=vec4(c,a);}'
  });
  var cloud = new T.Points(g, mat); scene.add(cloud);

  /* faint background stars for depth */
  (function () { var n = small ? 400 : 900, p = new Float32Array(n * 3); for (var k = 0; k < n; k++) { p[k * 3] = (rand() - .5) * 60; p[k * 3 + 1] = (rand() - .5) * 36; p[k * 3 + 2] = -10 - rand() * 30; }
    var sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(p, 3));
    scene.add(new T.Points(sg, new T.PointsMaterial({ color: 0x9fb8ff, size: .06, transparent: true, opacity: .55, depthWrite: false }))); })();

  var curA = -1, curB = -1;
  function setPair(a, b, force) {
    if (!force && a === curA && b === curB) return;
    curA = a; curB = b; aA.array.set(SH[STOPS[a].s]); aB.array.set(SH[STOPS[b].s]); aA.needsUpdate = aB.needsUpdate = true;
  }

  /* ---------------- scroll position → stop index ---------------- */
  /* section positions are measured once and on layout changes, never during scrolling */
  var tops = [];
  function absTop(el) { var y = 0; for (var e = el; e; e = e.offsetParent) y += e.offsetTop; return y; }
  function measure() { tops = els.map(function (e) { return e ? absTop(e) : null; }); }
  addEventListener('resize', measure); if (window.ResizeObserver) new ResizeObserver(measure).observe(document.body);
  measure();
  function stopF() {
    var mid = scrollY + innerHeight * .5, f = 0;
    for (var k = 0; k < tops.length; k++) {
      if (tops[k] === null) continue;
      var top = tops[k], next = tops[k + 1] != null ? tops[k + 1] : top + innerHeight;
      if (mid >= top) f = k + Math.min(1, Math.max(0, (mid - top) / Math.max(1, next - top)));
    }
    return Math.min(f, els.length - 1);
  }

  function size() { var w = innerWidth, h = innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < 760 ? 58 : 42; cam.updateProjectionMatrix(); U.uPx.value = R.getPixelRatio() * (h / 900) * 2.2; small = w < 760; }
  addEventListener('resize', size); size();

  var mx = 0, my = 0, tmx = 0, tmy = 0;
  addEventListener('pointermove', function (e) { tmx = e.clientX / innerWidth * 2 - 1; tmy = -(e.clientY / innerHeight * 2 - 1); }, { passive: true });

  var sf = 0, last = performance.now(), running = true, rotY = 0, slowAcc = 16, fc = 0, quality = 2, skipN = 0;
  document.addEventListener('visibilitychange', function () { running = !document.hidden; if (running) { last = performance.now(); requestAnimationFrame(frame); } });
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  function frame(now) {
    if (!running) return;
    var raw = now - last, dt = Math.min(.05, raw / 1000); last = now;
    // auto quality: if frames are slow for ~1.5s, draw fewer particles at a lower resolution
    if (raw < 200) { slowAcc = slowAcc * .97 + raw * .03; if (++fc > 90 && slowAcc > 22 && quality > 0) { quality--; fc = 0;
      g.setDrawRange(0, Math.floor(N * (quality === 1 ? .65 : .4))); PR = Math.max(.6, PR * .8); R.setPixelRatio(PR); size(); } }
    var tf = stopF(); sf += (tf - sf) * (RM ? 1 : .06);
    var a = Math.floor(sf), b = Math.min(STOPS.length - 1, a + 1), k = sf - a;
    // hold each shape through most of its section, morph near the boundary
    var m = Math.min(1, Math.max(0, (k - .55) / .4));
    setPair(a, b); U.uMix.value = m;
    var A = STOPS[a], B = STOPS[b], e = m * m * (3 - 2 * m);
    var x = small ? 0 : lerp(A.x, B.x, e), y = lerp(A.y, B.y, e) + (small ? 1.4 : 0);
    cloud.position.set(x, y, 0); cloud.scale.setScalar(lerp(A.sc, B.sc, e) * (small ? .75 : 1));
    U.uA.value = lerp(A.a, B.a, e) * (small ? .7 : 1);
    rotY += dt * lerp(A.ry, B.ry, e) * (RM ? 0 : 1);
    mx += (tmx - mx) * .05; my += (tmy - my) * .05;
    var rA = A.fy !== undefined ? A.fy : rotY, rB = B.fy !== undefined ? B.fy : rotY;
    var xA = A.rx !== undefined ? A.rx : .25, xB = B.rx !== undefined ? B.rx : .25;
    if (A.fy !== undefined && B.fy === undefined && e < .01) rotY = A.fy;
    cloud.rotation.set(my * .15 + lerp(xA, xB, e), lerp(rA, rB, e) + mx * .3, 0);
    U.uM.value.set(mx, my); U.uT.value += dt;
    // while idle (not scrolling, mouse still) the slow drift only needs ~30 fps
    var idle = Math.abs(tf - sf) < .0005 && Math.abs(tmx - mx) < .002 && Math.abs(tmy - my) < .002;
    if (idle && (++skipN & 1)) { if (!RM) requestAnimationFrame(frame); return; }
    R.render(scene, cam);
    if (!RM || Math.abs(tf - sf) > .001) requestAnimationFrame(frame);
  }
  if (RM) addEventListener('scroll', function () { requestAnimationFrame(frame); }, { passive: true });
  requestAnimationFrame(frame);
})();
