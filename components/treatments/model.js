/* A mouth built in code. TreatmentExplorer chooses the treatment with show(); a tap on the model answers with onPick().
   It is an illustration, not a diagnosis. Without WebGL the treatments still read as text. */
import * as THREE from "three";

/**
 * @param {{ stage: HTMLElement, names: Record<string, string>, onPick: (id: string) => void }} options
 * @returns {{ show: (id: string) => void, dispose: () => void }}
 */
export function createMouth({ stage, names, onPick }) {
  var T = THREE, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* phones and low-core devices get a lighter build of the same model: fewer pixels, a smaller shadow map and coarser teeth */
  var lite = matchMedia("(max-width: 959px)").matches || (navigator.hardwareConcurrency || 8) <= 4;
  var tip = stage.querySelector(".tip"), canvas = document.createElement("canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "A 3D illustration of the mouth showing the chosen treatment. The same information is in the list.");
  stage.prepend(canvas);
  var renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2));
  var scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, 0.1, 60);

  renderer.outputEncoding = T.sRGBEncoding;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.97;
  function col(hex) { return new T.Color(hex).convertSRGBToLinear(); }
  (function () {
    var studio = new T.Scene();
    studio.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: col(0x6d625c), side: T.BackSide })));
    function panel(x, y, z, w, h, hex, power) {
      var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: col(hex).multiplyScalar(power), side: T.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m);
    }
    panel(6, 5, 7, 7, 4, 0xfff6ec, 3.2); panel(-8, 2, 5, 2.2, 9, 0xffffff, 2.4); panel(0, 10, 0, 10, 10, 0xfff2e4, 1.1);
    panel(0, -9, 3, 12, 6, 0xe9c3ae, 0.7); panel(7, 1, -7, 3, 8, 0xffffff, 1.8);
    var pm = new T.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(studio, 0.03).texture; pm.dispose();
  })();
  scene.add(new T.HemisphereLight(col(0xfff4ea), col(0x4a3430), 0.35));
  var key = new T.DirectionalLight(col(0xfff1e2), 1.15); key.position.set(3, 4, 6); scene.add(key);
  key.castShadow = true; key.shadow.mapSize.set(lite ? 1024 : 2048, lite ? 1024 : 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.025; key.shadow.radius = 4;
  var sc = key.shadow.camera; sc.left = -4; sc.right = 4; sc.top = 4; sc.bottom = -4; sc.near = 1; sc.far = 16;
  var fill = new T.DirectionalLight(col(0xffe6d8), 0.35); fill.position.set(-5, -1, 3); scene.add(fill);
  var rim = new T.DirectionalLight(col(0xd8e6ee), 0.7); rim.position.set(2, 2, -5); scene.add(rim);

  /* surface grain, drawn once: fine upright ridges for enamel, soft stippling for the gums */
  function grain(draw) {
    var c = document.createElement("canvas"); c.width = c.height = 512;
    var g = c.getContext("2d"); g.fillStyle = "#808080"; g.fillRect(0, 0, 512, 512); draw(g);
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; return t;
  }
  var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var ridges = grain(function (g) {
    for (var i = 0; i < 420; i++) { var v = rnd() < 0.5 ? 255 : 0; g.fillStyle = "rgba(" + v + "," + v + "," + v + "," + (0.03 + rnd() * 0.12) + ")"; g.fillRect(rnd() * 512, rnd() * 300 - 40, 1 + rnd() * 3, 120 + rnd() * 380); }
    for (var j = 0; j < 90; j++) { var vv = rnd() < 0.5 ? 255 : 0; g.fillStyle = "rgba(" + vv + "," + vv + "," + vv + "," + (0.04 + rnd() * 0.07) + ")"; g.fillRect(0, rnd() * 512, 512, 1 + rnd() * 1.5); }
    for (var m = 0; m < 160; m++) { g.fillStyle = "rgba(255,255,255,0.05)"; g.fillRect(rnd() * 512, rnd() * 512, 2 + rnd() * 6, 1); }
  });
  var stipple = grain(function (g) {
    for (var i = 0; i < 2600; i++) {
      var x = rnd() * 512, y = rnd() * 512, r = 1.5 + rnd() * 7, v = rnd() < 0.55 ? 255 : 0, f = g.createRadialGradient(x, y, 0, x, y, r);
      f.addColorStop(0, "rgba(" + v + "," + v + "," + v + ",0.22)"); f.addColorStop(1, "rgba(" + v + "," + v + "," + v + ",0)");
      g.fillStyle = f; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
  });
  stipple.repeat.set(7, 2);
  function mix(stops, v) {
    for (var i = 1; i < stops.length; i++) if (v <= stops[i][0]) return col(stops[i - 1][1]).lerp(col(stops[i][1]), (v - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]));
    return col(stops[stops.length - 1][1]);
  }
  var sweep = new T.PointLight(0xffffff, 0, 5); scene.add(sweep);

  var mouth = new T.Group(); scene.add(mouth);
  var upper = new T.Group(), lowerPivot = new T.Group(), lower = new T.Group();
  lowerPivot.position.set(0, 0.35, -1.3); lower.position.set(0, -0.35, 1.3);
  lowerPivot.add(lower); mouth.add(upper, lowerPivot);

  /* the dental arch, and positions along it by tooth width */
  function arch(a) { return new T.Vector3(2.05 * Math.sin(a), 0, 2.45 * Math.cos(a) - 1.05); }
  var widths = [0.56, 0.43, 0.46, 0.43, 0.43, 0.58, 0.54];
  var heights = [0.94, 0.84, 0.97, 0.79, 0.76, 0.68, 0.64];
  var types = ["incisor", "incisor", "canine", "premolar", "premolar", "molar", "molar"];
  function depthOf(i) { var t = types[i]; return t === "molar" ? 0.56 : t === "premolar" ? 0.46 : t === "canine" ? 0.4 : 0.31; }
  var slots = [], a = 0, len = 0, prev = arch(0), want = 0;
  widths.forEach(function (w) {
    var mid = want + w / 2;
    while (len < mid) { a += 0.002; var n = arch(a); len += n.distanceTo(prev); prev = n; }
    slots.push(a); want += w + 0.012;
  });
  var archEnd = a + 0.2;

  /* the biting edge sits at the same height whatever the length of the crown */
  function toothGeometry(i, w, h) {
    var type = types[i], d = depthOf(i);
    var rnd2 = rnd(), shade = col(rnd() < 0.5 ? 0xf1e4c8 : 0xefe6d4);
    var g = new T.SphereGeometry(1, lite ? 36 : 56, lite ? 28 : 44), p = g.attributes.position, colours = [];
    var pow = function (v, e) { return Math.sign(v) * Math.pow(Math.abs(v), e); };
    var front = type === "incisor" || type === "canine";
    for (var k = 0; k < p.count; k++) {
      var x = pow(p.getX(k), front ? 0.58 : 0.64), y = pow(p.getY(k), front ? 0.5 : 0.62), z = pow(p.getZ(k), 0.72);
      var neck = Math.max(0, -y), bite = Math.max(0, y), up = y;
      var tx = 1 - 0.36 * Math.pow(neck, 1.7), tz = 1 - 0.2 * neck * neck;
      if (type === "incisor") { y -= 0.018 * Math.pow(bite, 4) * (0.5 + 0.5 * Math.cos(x * 15)); tz *= 1 - 0.74 * Math.pow(bite, 2); tx *= 1 - 0.05 * Math.pow(bite, 8); }
      if (type === "canine") { tz *= 1 - 0.52 * bite * bite; y += 0.1 * Math.pow(bite, 3) * Math.max(0, 1 - Math.abs(x) * 1.1) - 0.075 * Math.pow(bite, 3); tx *= 1 - 0.1 * bite * bite; }
      if (type === "molar" || type === "premolar") {
        var cusp = Math.cos(x * 3.4) * Math.cos(z * 3.4);
        y += Math.pow(bite, 6) * (type === "molar" ? -0.17 * cusp : -0.11 * Math.cos(z * 3.6));
        tx *= 1 + 0.03 * Math.cos(z * 5);
      }
      var face = Math.max(0, z);
      if (front) z += face * (0.07 * Math.cos(x * 7.5) * (0.35 + bite) - 0.05) * (1 - Math.abs(x));
      else z += face * 0.06 * Math.cos(x * 5.5) * (0.4 + bite);
      p.setXYZ(k, x * tx * w / 2, y * h / 2 - (h / 2 - 0.38), z * tz * d / 2);
      var c = mix([[-1, 0xbd864c], [-0.55, 0xd9b27e], [-0.05, 0xe8d0a6], [0.5, 0xf0e2c6], [0.82, 0xf4eee0], [1, 0xd2cbc0]], up);
      c.lerp(col(0xdfd6c8), Math.max(0, Math.abs(p.getX(k)) - 0.72) * 1.3 * bite);
      /* incisal edges of front teeth are thin enamel: cooler, greyer, slightly see-through */
      if (front) c.lerp(col(0xc9d3da), Math.pow(bite, 5) * 0.55 * (1 - 0.5 * Math.abs(x)));
      /* contact points and gum line sit in shade; the neck is warmer and more yellow */
      c.multiplyScalar(1 - 0.3 * Math.pow(Math.abs(x), 3.2) * (0.5 + 0.5 * Math.max(0, 1 - Math.abs(y - 0.1))) - 0.18 * Math.pow(neck, 2));
      if (type === "molar" || type === "premolar") c.multiplyScalar(1 - 0.32 * Math.pow(bite, 6) * Math.max(0, 0.15 - Math.cos(x * 3.4) * Math.cos(z * 3.4)) * 2.2);
      c.lerp(shade, 0.5).multiplyScalar(0.97 + 0.06 * rnd2);
      var turn = Math.atan2(p.getZ(k), p.getX(k));
      c.multiplyScalar(1 + (0.028 * Math.sin(turn * 31 + i) + 0.022 * Math.sin(turn * 17 + 2 * i) + 0.015 * Math.sin(turn * 53)) * (0.4 + bite) - 0.015);
      colours.push(c.r, c.g, c.b);
    }
    g.setAttribute("color", new T.Float32BufferAttribute(colours, 3));
    g.computeVertexNormals();
    return g;
  }

  var teeth = [];
  function makeArch(group, up) {
    [-1, 1].forEach(function (side) {
      slots.forEach(function (at, i) {
        var type = types[i], scale = up ? 1 : 0.9;
        var mat = new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.26, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.09, bumpMap: ridges, bumpScale: 0.016, sheen: col(0xffe9d2), emissive: col(0x9c8466), emissiveIntensity: 0, envMapIntensity: 0.85, transparent: true });
        var mesh = new T.Mesh(toothGeometry(i, widths[i] * scale * 1.025, heights[i] * scale), mat);
        var ang = side * at, pos = arch(ang);
        var holder = new T.Group();
        holder.position.set(pos.x * (up ? 1 : 0.95), up ? 0.4 : -0.4, pos.z * (up ? 1 : 0.95) - (up ? 0 : 0.05));
        holder.rotation.y = Math.atan2(pos.x / 4.2, (pos.z + 1.05) / 6) + (rnd() - 0.5) * (type === "incisor" ? 0.07 : 0.03);
        holder.position.z += (rnd() - 0.5) * 0.025; holder.rotation.z = (rnd() - 0.5) * 0.04;
        var flip = new T.Group(); if (up) flip.rotation.x = Math.PI;
        flip.add(mesh); holder.add(flip); group.add(holder);
        var t = { mesh: mesh, mat: mat, flip: flip, holder: holder, up: up, side: side, i: i, ang: ang, front: i < 3, lift: 0, glow: 0, op: 1 };
        mesh.userData.tooth = t; mesh.castShadow = mesh.receiveShadow = true; teeth.push(t);
      });
    });
  }
  makeArch(upper, true); makeArch(lower, false);

  var centres = [], run = 0;
  widths.forEach(function (w) { centres.push(run + w / 2); run += w + 0.012; });
  var reach = run + 0.12, table = [{ s: 0, a: 0 }];
  (function () { var at = 0, d = 0, last = arch(0); while (d < reach + 0.1) { at += 0.002; var n = arch(at); d += n.distanceTo(last); last = n; table.push({ s: d, a: at }); } })();
  function angleAt(d) { var i = 1; while (i < table.length - 1 && table[i].s < d) i++; var q = table[i - 1], r = table[i]; return q.a + (r.a - q.a) * Math.min(1, (d - q.s) / (r.s - q.s)); }
  /* at distance d along the arch: which crown, how far from its middle, and its blended size */
  function crown(d) {
    var i = 0; while (i < 6 && d > centres[i] + widths[i] / 2 + 0.006) i++;
    var off = Math.min(1, Math.abs(d - centres[i]) / (widths[i] / 2 + 0.006));
    var j = 1; while (j < 6 && centres[j] < d) j++;
    var f = Math.max(0, Math.min(1, (d - centres[j - 1]) / (centres[j] - centres[j - 1])));
    f = f * f * (3 - 2 * f);
    function blend(list) { return list[j - 1] + (list[j] - list[j - 1]) * f; }
    return { off: off, h: blend(heights), d: blend(widths.map(function (w, n) { return depthOf(n); })) };
  }
  function gumGeometry(up) {
    var cols = 340, rows = 56, pos = [], uv = [], colours = [], index = [];
    var kx = up ? 1 : 0.95, kz = up ? 0 : -0.05, scale = up ? 1 : 0.9, sign = up ? 1 : -1;
    for (var c = 0; c <= cols; c++) {
      var u = c / cols * 2 - 1, d = Math.abs(u) * reach, m = crown(d), ang = (u < 0 ? -1 : 1) * angleAt(d);
      var v = arch(ang), n = new T.Vector3(v.x / 4.2, 0, (v.z + 1.05) / 6).normalize();
      var h = m.h * scale, depth = m.d / 2, swell = Math.sqrt(Math.max(0, 1 - m.off * m.off));
      var past = Math.max(0, (d - (reach - 0.36)) / 0.36), end = Math.sqrt(Math.max(0, 1 - past * past));
      var edge = 0.02 + h * (0.51 + 0.25 * Math.pow(swell, 1.05)), top = 1.11 * (up ? 1 : 0.97);
      edge = edge + (1 - end) * 0.15;
      var mid = (edge + top) / 2;
      for (var r = 0; r <= rows; r++) {
        var q = r / rows, radial, y;
        if (q < 0.5) {            /* outer face, from the margin up and over */
          var w = q / 0.5; y = edge + (top - edge) * Math.sin(w * Math.PI / 2);
          var roll = Math.exp(-Math.pow((w - 0.07) / 0.07, 2)) * 0.026;
          var root = Math.pow(swell, 2) * 0.045 * Math.sin(Math.min(1, w * 1.25) * Math.PI);
          radial = (depth * (0.9 + 0.1 * swell) + 0.012 + roll + root + 0.075 * Math.sin(w * Math.PI)) * Math.sqrt(Math.max(0, 1 - Math.pow(w, 5)));
        } else if (q < 0.88) {    /* inner face, back down to the margin */
          var b = (q - 0.5) / 0.38; y = top - (top - edge) * (1 - Math.cos(b * Math.PI / 2));
          radial = -(depth * 0.9 + 0.012 + 0.06 * Math.sin(b * Math.PI)) * Math.sqrt(Math.max(0, 1 - Math.pow(1 - b, 5)));
        } else {                  /* underneath, behind the crowns */
          var o = (q - 0.88) / 0.12; y = edge + Math.sin(o * Math.PI) * 0.09;
          radial = (o * 2 - 1) * (depth * 0.9 + 0.012);
        }
        radial *= end; y = mid + (y - mid) * (0.25 + 0.75 * end);
        var ripple = 0.006 * Math.sin(d * 23 + y * 11) * Math.sin(y * 29 - d * 7);
        pos.push(v.x * kx + n.x * (radial + ripple), sign * y, v.z * kx + kz + n.z * (radial + ripple));
        uv.push(u, y);
        var rise = Math.max(0, Math.min(1, (y - edge) / (top - edge)));
        var tint = mix([[0, 0xe2948b], [0.07, 0xd67a75], [0.45, 0xcb6a69], [1, 0xa94f55]], rise);
        tint.lerp(col(0xe49a90), Math.pow(swell, 3) * 0.3 * Math.sin(rise * Math.PI));
        colours.push(tint.r, tint.g, tint.b);
      }
    }
    for (var a1 = 0; a1 < cols; a1++) for (var b1 = 0; b1 < rows; b1++) {
      var i0 = a1 * (rows + 1) + b1, i1 = i0 + rows + 1;
      if (up) index.push(i0, i1, i0 + 1, i1, i1 + 1, i0 + 1); else index.push(i0, i0 + 1, i1, i1, i0 + 1, i1 + 1);
    }
    var g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(colours, 3));
    g.setIndex(index); g.computeVertexNormals();
    return g;
  }
  var gums = [];
  function makeGum(group, up) {
    var mat = new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, metalness: 0, clearcoat: 0.85, clearcoatRoughness: 0.2, bumpMap: stipple, bumpScale: 0.016, emissive: col(0xd9877d), emissiveIntensity: 0, envMapIntensity: 0.55, transparent: true });
    var mesh = new T.Mesh(gumGeometry(up), mat); mesh.userData.gum = true; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
    gums.push({ mat: mat, up: up });
  }
  makeGum(upper, true); makeGum(lower, false);

  /* inside the mouth: a palate and a dark throat, so the teeth sit in a mouth rather than in empty space */
  var wet = stipple.clone(); wet.needsUpdate = true; wet.repeat.set(6, 6);
  function soft(geo, hex, rough) {
    var m = new T.MeshPhysicalMaterial({ color: col(hex), roughness: rough, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.28, bumpMap: wet, bumpScale: 0.03, emissive: col(0xd9877d), emissiveIntensity: 0, envMapIntensity: 0.5, transparent: true });
    var mesh = new T.Mesh(geo, m); mesh.castShadow = mesh.receiveShadow = true; return { mesh: mesh, mat: m };
  }
  var palate = soft(new T.SphereGeometry(1, 48, 32), 0xc5686a, 0.5);
  palate.mesh.scale.set(1.3, 0.24, 1.2); palate.mesh.position.set(0, 0.62, -0.15); upper.add(palate.mesh); gums.push({ mat: palate.mat, up: true });
  var cavity = new T.Mesh(new T.SphereGeometry(2.0, 40, 24, Math.PI, Math.PI, 0.18 * Math.PI, 0.64 * Math.PI), new T.MeshStandardMaterial({ color: col(0x3a1216), roughness: 0.9, side: T.BackSide }));
  cavity.position.set(0, 0, -0.35); cavity.scale.set(0.88, 0.5, 1); mouth.add(cavity);

  var gold = new T.MeshStandardMaterial({ color: col(0xd2b078), metalness: 0.85, roughness: 0.26 });
  var steel = new T.MeshStandardMaterial({ color: col(0xc3cbd2), metalness: 0.9, roughness: 0.22, envMapIntensity: 1.8 });
  function find(up, side, i) { return teeth.filter(function (t) { return t.up === up && t.side === side && t.i === i; })[0]; }

  /* implant: screw and abutment where a lower molar stood; the crown above has no roots */
  var pick = find(false, 1, 5), implant = new T.Group();
  var screw = new T.Mesh(new T.CylinderGeometry(0.13, 0.085, 0.62, 24), steel); screw.position.y = -0.52; implant.add(screw);
  for (var r = 0; r < 7; r++) { var ring = new T.Mesh(new T.TorusGeometry(0.135 - r * 0.0065, 0.018, 10, 32), gold); ring.rotation.x = Math.PI / 2; ring.position.y = -0.27 - r * 0.082; implant.add(ring); }
  var abut = new T.Mesh(new T.CylinderGeometry(0.075, 0.12, 0.24, 24), steel); abut.position.y = -0.09; implant.add(abut);
  pick.holder.add(implant);

  /* root canal: the canals inside one lower molar */
  var rc = find(false, -1, 5), canals = new T.Group();
  [-0.11, 0.11].forEach(function (x) {
    var path = new T.CatmullRomCurve3([new T.Vector3(0, 0.1, 0), new T.Vector3(x * 0.7, -0.15, 0), new T.Vector3(x, -0.45, 0), new T.Vector3(x * 1.4, -0.78, 0)]);
    canals.add(new T.Mesh(new T.TubeGeometry(path, 40, 0.036, 10, false), new T.MeshBasicMaterial({ color: col(0xf0a850), toneMapped: false })));
  });
  var pulp = new T.Mesh(new T.SphereGeometry(0.09, 20, 16), new T.MeshBasicMaterial({ color: col(0xf0a850), toneMapped: false })); pulp.position.y = 0.1; canals.add(pulp);
  rc.holder.add(canals);

  /* braces: a bracket on each front-facing tooth and a wire along each arch */
  var braces = [];
  teeth.forEach(function (t) {
    if (t.i > 4) return;
    var b = new T.Mesh(new T.BoxGeometry(0.105, 0.095, 0.07), steel);
    b.position.z = (t.i < 2 ? 0.13 : t.i === 2 ? 0.17 : 0.22);
    t.holder.add(b); braces.push(b);
  });
  [[upper, 0.4, 1, 0.19], [lower, -0.4, 0.95, 0.17]].forEach(function (w) {
    var pts = [];
    for (var k = -30; k <= 30; k++) { var ang = slots[4] * k / 30, v = arch(ang), n = new T.Vector3(v.x / 4.2, 0, (v.z + 1.05) / 6).normalize(); var push = w[3] + Math.min(0.08, Math.abs(ang) * 0.07); pts.push(new T.Vector3(v.x * w[2] + n.x * push, w[1], v.z * w[2] + n.z * push)); }
    var wire = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 140, 0.017, 8, false), gold);
    w[0].add(wire); braces.push(wire);
  });

  /* bridge: a gold connector over three upper teeth */
  var span = [find(true, 1, 3), find(true, 1, 4), find(true, 1, 5)], bridge;
  (function () {
    var pts = span.map(function (t) { return new T.Vector3(t.holder.position.x, t.holder.position.y + 0.06, t.holder.position.z); });
    bridge = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 40, 0.07, 12, false), gold); upper.add(bridge);
  })();

  /* jaw joints and the rising branch of the lower jaw */
  var bone = new T.MeshStandardMaterial({ color: col(0xe6dcc6), roughness: 0.6, transparent: true, opacity: 0 });
  var joint = new T.MeshBasicMaterial({ color: col(0xf0a850), toneMapped: false, transparent: true, opacity: 0 });
  var bones = [], joints = [];
  [-1, 1].forEach(function (s) {
    var end = arch(s * archEnd);
    var path = new T.CatmullRomCurve3([new T.Vector3(end.x * 0.93, -0.9, end.z * 0.93), new T.Vector3(end.x * 1.02, -0.75, end.z - 0.5), new T.Vector3(end.x * 1.05, -0.1, end.z - 0.72), new T.Vector3(end.x * 1.06, 0.55, end.z - 0.68)]);
    var m = new T.Mesh(new T.TubeGeometry(path, 40, 0.13, 14, false), bone); lower.add(m); bones.push(m);
    var j = new T.Mesh(new T.SphereGeometry(0.2, 24, 18), joint); j.position.set(end.x * 1.06, 0.62, end.z - 0.68); lower.add(j); joints.push(j);
  });


  /* ---- the other ten treatments ---- */
  /* clear aligner: a thin glassy shell over every tooth */
  var alignerMat = new T.MeshPhysicalMaterial({ color: col(0xe4f2fa), roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, transparent: true, opacity: 0, depthWrite: false, envMapIntensity: 1.4 });
  var aligners = teeth.map(function (t) {
    var m = new T.Mesh(t.mesh.geometry, alignerMat); m.scale.setScalar(1.075); m.visible = false; t.flip.add(m); return m;
  });

  /* veneers: thin porcelain shells that settle onto the six upper front teeth */
  var veneerMat = new T.MeshPhysicalMaterial({ color: col(0xfffaf2), roughness: 0.14, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, emissive: col(0xffffff), emissiveIntensity: 0.18, transparent: true, opacity: 0, envMapIntensity: 1 });
  var veneers = [];
  teeth.forEach(function (t) {
    if (!t.up || t.i > 2) return;
    var h = heights[t.i], shell = new T.Mesh(new T.SphereGeometry(1, 28, 18), veneerMat);
    shell.scale.set(widths[t.i] * 0.47, h * 0.4, 0.045);
    shell.userData.base = { y: 0.3 * h - 0.38, z: t.i === 2 ? 0.2 : 0.17 };
    shell.visible = false; t.holder.add(shell); veneers.push(shell);
  });

  /* whitening and the wedding: sparkles on the smile, and a ring above it */
  var starMap = (function () {
    var c = document.createElement("canvas"); c.width = c.height = 64;
    var g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.2, "rgba(255,246,222,0.55)"); r.addColorStop(1, "rgba(255,240,210,0)");
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    g.fillStyle = "rgba(255,255,255,0.95)"; g.fillRect(31, 2, 2, 60); g.fillRect(2, 31, 60, 2);
    return new T.CanvasTexture(c);
  })();
  var sparkles = [[-1.15, 0.95, 1.9], [-0.62, 1.2, 1.95], [-0.15, 0.7, 2.0], [0.35, 1.15, 1.98], [0.85, 0.82, 1.92], [1.3, 1.1, 1.8], [0.1, 1.5, 1.9]].map(function (at, n) {
    var sp = new T.Sprite(new T.SpriteMaterial({ map: starMap, blending: T.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false, opacity: 0 }));
    sp.position.set(at[0], at[1], at[2]); sp.userData.phase = n * 1.7; sp.visible = false; mouth.add(sp); return sp;
  });
  var wedding = new T.Group(), band = new T.Mesh(new T.TorusGeometry(0.34, 0.05, 16, 48), gold), gem = new T.Mesh(new T.OctahedronGeometry(0.11), new T.MeshStandardMaterial({ color: col(0xf6fbff), metalness: 0.1, roughness: 0.04, emissive: col(0xbfe3ff), emissiveIntensity: 0.5 }));
  gem.position.y = 0.43; wedding.add(band, gem); wedding.rotation.x = 0.5; wedding.position.set(0, 1.95, 2.05); wedding.visible = false; mouth.add(wedding);

  /* laser and microscope: a handpiece with a beam on the gum, seen through a lens */
  var laser = new T.Group(), beamMat = new T.MeshBasicMaterial({ color: col(0x8feaff), toneMapped: false, transparent: true, opacity: 0.8, blending: T.AdditiveBlending, depthWrite: false });
  (function () {
    var rod = new T.Mesh(new T.CylinderGeometry(0.075, 0.1, 2.1, 20), steel); rod.rotation.x = Math.PI / 2; rod.position.z = 1.95; laser.add(rod);
    var collar = new T.Mesh(new T.TorusGeometry(0.1, 0.022, 10, 24), gold); collar.position.z = 1.1; laser.add(collar);
    var beam = new T.Mesh(new T.CylinderGeometry(0.018, 0.045, 0.85, 14), beamMat); beam.rotation.x = Math.PI / 2; beam.position.z = 0.5; beam.name = "beam"; laser.add(beam);
    var spot = new T.Mesh(new T.SphereGeometry(0.075, 16, 12), beamMat); spot.name = "spot"; laser.add(spot);
  })();
  laser.position.set(0.55, 0.82, 1.7); laser.lookAt(2.2, 0.1, 4.6); laser.visible = false; mouth.add(laser);
  var lens = new T.Group();
  lens.add(new T.Mesh(new T.TorusGeometry(0.85, 0.035, 12, 64), gold));
  lens.add(new T.Mesh(new T.CircleGeometry(0.85, 48), new T.MeshBasicMaterial({ color: col(0xdff4ff), transparent: true, opacity: 0.1, depthWrite: false, toneMapped: false })));
  lens.position.set(0.4, 0.75, 2.75); lens.visible = false; mouth.add(lens);

  /* wisdom teeth: the nerve that runs below the lower jaw, the thing a 3D scan lets us avoid */
  var nerveMat = new T.MeshBasicMaterial({ color: col(0xf0a850), toneMapped: false }), nerves = [];
  [-1, 1].forEach(function (s) {
    var pts = [];
    for (var k = 0; k <= 24; k++) { var ang = s * (slots[1] + (slots[6] + 0.14 - slots[1]) * k / 24), v = arch(ang), n = new T.Vector3(v.x / 4.2, 0, (v.z + 1.05) / 6).normalize(); pts.push(new T.Vector3(v.x * 0.95 - n.x * 0.04, -1.08 + 0.12 * k / 24, v.z * 0.95 - 0.05 - n.z * 0.04)); }
    var m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 60, 0.034, 8, false), nerveMat); m.visible = false; lower.add(m); nerves.push(m);
  });

  /* PRF: an amber clot in the place of a lower premolar, with droplets of the concentrate above it */
  var socket = find(false, 1, 4), prf = new T.Group(), amber = new T.MeshPhysicalMaterial({ color: col(0xe9a824), roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08, emissive: col(0xb86e00), emissiveIntensity: 0.4, transparent: true, opacity: 0.88 }), drops = [];
  (function () {
    var clot = new T.Mesh(new T.SphereGeometry(1, 28, 18), amber); clot.scale.set(0.2, 0.11, 0.17); clot.position.y = 0.03; prf.add(clot);
    var sheet = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 0.025, 32), amber); sheet.position.y = 0.12; prf.add(sheet);
    [[-0.12, 0.42, 0.04], [0.1, 0.62, -0.05], [0.0, 0.84, 0.08], [0.16, 0.5, 0.1]].forEach(function (d, n) {
      var drop = new T.Mesh(new T.SphereGeometry(0.045 - n * 0.004, 14, 10), amber); drop.position.set(d[0], d[1], d[2]); drop.userData.y = d[1]; drop.userData.n = n; prf.add(drop); drops.push(drop);
    });
  })();
  prf.position.copy(socket.holder.position); prf.position.y += 0.05; prf.visible = false; lower.add(prf);

  var VIEWS = {
    "general-dentistry": { yaw: 0, pitch: 0.08, dist: 9.8, at: [0, 0, 0.2], open: 0.12 },
    "teeth-cleaning": { yaw: -0.35, pitch: 0.12, dist: 9, at: [-0.2, 0, 0.7], open: 0.16 },
    "gum-periodontal": { yaw: 0.28, pitch: 0.05, dist: 10, at: [0, 0, 0.5], open: 0.22 },
    "root-canal": { yaw: -0.95, pitch: 0.3, dist: 8, at: [-1.55, -0.85, 0.1], open: 0.36 },
    "dental-implants": { yaw: 1.0, pitch: 0.34, dist: 8.1, at: [1.55, -0.65, 0.1], open: 0.38 },
    "cosmetic-dentistry": { yaw: 0, pitch: 0.02, dist: 8, at: [0, 0.25, 1.2], open: 0.14 },
    "crowns-bridges": { yaw: 0.9, pitch: -0.18, dist: 8.4, at: [1.45, 0.4, 0.35], open: 0.34 },
    "orthodontics": { yaw: 0.3, pitch: 0.06, dist: 9, at: [0, 0, 0.7], open: 0.1 },
    "pediatric-dentistry": { yaw: -0.25, pitch: 0.22, dist: 11.8, at: [0, 0, 0.2], open: 0.26 },
    "tmj-facial-pain": { yaw: 1.5, pitch: 0.06, dist: 11, at: [0.3, 0, -0.4], open: 0.2 },
    "dentofacial-care": { yaw: 0.75, pitch: 0.14, dist: 12, at: [0, 0, -0.1], open: 0.14 },
    "invisalign": { yaw: 0.25, pitch: 0.06, dist: 8.6, at: [0, 0, 0.9], open: 0.1 },
    "tooth-extraction": { yaw: -0.9, pitch: 0.32, dist: 8.2, at: [-1.55, -0.6, 0.1], open: 0.4 },
    "wisdom-tooth-extraction": { yaw: 1.2, pitch: 0.24, dist: 9.2, at: [1.75, -0.35, -0.45], open: 0.42 },
    "teeth-whitening": { yaw: 0, pitch: 0.03, dist: 8.4, at: [0, 0.35, 1.2], open: 0.16 },
    "veneers": { yaw: 0.12, pitch: 0.0, dist: 7.6, at: [0, 0.6, 1.4], open: 0.2 },
    "full-mouth-rehabilitation": { yaw: 0.5, pitch: 0.16, dist: 11.5, at: [0.4, -0.1, 0.2], open: 0.34 },
    "pre-wedding-smile": { yaw: 0, pitch: 0.04, dist: 8.6, at: [0, 0.6, 1.3], open: 0.14 },
    "laser-microscopic-dentistry": { yaw: 0.3, pitch: 0.04, dist: 8.2, at: [0.45, 0.5, 1.7], open: 0.28 },
    "prp-prf-therapy": { yaw: 0.9, pitch: 0.34, dist: 7.8, at: [1.3, -0.55, 0.5], open: 0.4 },
    "family-dental-care": { yaw: 0, pitch: 0.1, dist: 10.6, at: [0, 0, 0.2], open: 0.18 }
  };

  var now = { yaw: 0.6, pitch: 0.3, dist: 15, x: 0, y: 0, z: 0, open: 0.5, scale: 1, lift: 0, canal: 0, braces: 0, bridge: 0, bone: 0, joint: 0, aligner: 0, veneer: 0, shine: 0, ring: 0, laser: 0, nerve: 0, prf: 0 };
  var goal = {}, id = "", drag = { yaw: 0, pitch: 0 }, snap = false;

  var extract = find(false, -1, 4);
  function toothGoal(t) {
    var g = { glow: 0, op: 1, lift: 0 };
    if (id === "cosmetic-dentistry") { if (t.up && t.front) g.glow = 0.34; else g.op = 0.5; }
    if (id === "crowns-bridges") { if (span.indexOf(t) > -1) { g.glow = 0.4; g.lift = 0.07; } else g.op = 0.45; }
    if (id === "dental-implants") { if (t === pick) { g.lift = 0.56; g.glow = 0.04; } else g.op = 0.5; }
    if (id === "root-canal") { if (t === rc) { g.op = 0.52; } else g.op = 0.4; }
    if (id === "gum-periodontal") g.op = 0.75;
    if (id === "pediatric-dentistry" && t.i > 4) g.op = 0;
    if (id === "invisalign") g.glow = 0.05;
    if (id === "tooth-extraction") { if (t === extract) { g.lift = 0.95; g.glow = 0.12; } else g.op = 0.5; }
    if (id === "wisdom-tooth-extraction") { if (t.i === 6) { g.glow = 0.4; g.lift = t.up ? -0.3 : 0.35; } else g.op = 0.38; }
    if (id === "teeth-whitening") g.glow = 0.62;
    if (id === "veneers") { if (t.up && t.i < 3) g.op = 0.55; else g.op = 0.6; }
    if (id === "full-mouth-rehabilitation") { if (span.indexOf(t) > -1 || t === pick) { g.glow = 0.34; g.lift = t === pick ? 0.5 : 0.05; } else g.glow = 0.12; }
    if (id === "pre-wedding-smile") { if (t.front) g.glow = 0.55; else g.op = 0.55; }
    if (id === "laser-microscopic-dentistry") g.op = 0.8;
    if (id === "prp-prf-therapy") { if (t === socket) g.op = 0; else g.op = 0.55; }
    return g;
  }
  function gumGoal(g) {
    var o = { glow: 0, op: 1 };
    if (id === "gum-periodontal") o.glow = 0.22;
    if (!g.up && (id === "dental-implants" || id === "root-canal")) o.op = 0.3;
    if (id === "cosmetic-dentistry" || id === "crowns-bridges") o.op = 1;
    if (id === "laser-microscopic-dentistry") o.glow = 0.12;
    if (id === "full-mouth-rehabilitation" && !g.up) o.op = 0.55;
    if (id === "wisdom-tooth-extraction" && !g.up) o.op = 0.3;
    if (id === "tmj-facial-pain") o.op = 0.65;
    return o;
  }

  function show(next) {
    id = next;
    var v = VIEWS[id];
    goal = { yaw: v.yaw, pitch: v.pitch, dist: v.dist, x: v.at[0], y: v.at[1], z: v.at[2], open: v.open,
      scale: id === "pediatric-dentistry" ? 0.82 : 1, canal: id === "root-canal" ? 1 : 0, braces: id === "orthodontics" ? 1 : 0,
      bridge: id === "crowns-bridges" ? 1 : 0, lift: id === "dental-implants" ? 1 : 0,
      bone: id === "tmj-facial-pain" || id === "dentofacial-care" ? 0.78 : id === "wisdom-tooth-extraction" ? 0.3 : id === "full-mouth-rehabilitation" ? 0.45 : 0, joint: id === "tmj-facial-pain" ? 0.95 : 0,
      aligner: id === "invisalign" ? 1 : 0, veneer: id === "veneers" ? 1 : 0, shine: id === "teeth-whitening" || id === "pre-wedding-smile" ? 1 : 0, ring: id === "pre-wedding-smile" ? 1 : 0,
      laser: id === "laser-microscopic-dentistry" ? 1 : 0, nerve: id === "wisdom-tooth-extraction" ? 1 : 0, prf: id === "prp-prf-therapy" ? 1 : 0 };
    goal.lift = id === "dental-implants" || id === "full-mouth-rehabilitation" ? 1 : 0;
    goal.bridge = id === "crowns-bridges" || id === "full-mouth-rehabilitation" ? 1 : 0;
    var bright = id === "teeth-whitening" || id === "pre-wedding-smile";
    teeth.forEach(function (t) { t.mat.emissive.copy(bright ? col(0xffffff) : col(0x9c8466)); });
    drag.yaw = drag.pitch = 0;
    snap = reduce;
    wake();
  }

  /* drag to turn; a click on the model picks the part touched */
  var down = null, ray = new T.Raycaster(), pointer = new T.Vector2();
  function hit(e) {
    var r = canvas.getBoundingClientRect();
    pointer.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(pointer, camera);
    var h = ray.intersectObjects(mouth.children, true).filter(function (x) { return x.object.visible && (x.object.userData.tooth || x.object.userData.gum); })[0];
    if (!h) return null;
    if (h.object.userData.gum) return "gum-periodontal";
    var t = h.object.userData.tooth;
    return t.front ? "cosmetic-dentistry" : t.i > 4 ? "dental-implants" : "crowns-bridges";
  }
  canvas.addEventListener("pointerdown", function (e) { down = { x: e.clientX, y: e.clientY, yaw: drag.yaw, pitch: drag.pitch, moved: false }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", function (e) {
    if (down) {
      var dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) down.moved = true;
      drag.yaw = Math.max(-1.6, Math.min(1.6, down.yaw - dx * 0.006));
      if (e.pointerType === "mouse") drag.pitch = Math.max(-0.5, Math.min(0.6, down.pitch + dy * 0.004));
      tip.classList.remove("on"); wake();
    } else if (e.pointerType === "mouse") {
      var h = hit(e);
      canvas.style.cursor = h ? "pointer" : "grab";
      if (h) { var r = stage.getBoundingClientRect(); tip.textContent = names[h]; tip.style.transform = "translate(" + (e.clientX - r.left + 14) + "px," + (e.clientY - r.top + 14) + "px)"; }
      tip.classList.toggle("on", !!h);
    }
  });
  canvas.addEventListener("pointerup", function (e) { if (down && !down.moved) { var h = hit(e); if (h) onPick(h); } down = null; });
  canvas.addEventListener("pointercancel", function () { down = null; });
  canvas.addEventListener("pointerleave", function () { tip.classList.remove("on"); });

  var raf = 0, visible = true, last = 0, clock = 0;
  function resize() {
    var w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix(); wake();
  }
  function frame(time) {
    raf = 0;
    var dt = last ? Math.min(0.05, (time - last) / 1000) : 0.016; last = time; clock += dt;
    var k = snap ? 1 : 1 - Math.exp(-dt * 4.2);
    for (var p in goal) now[p] += (goal[p] - now[p]) * k;
    teeth.forEach(function (t) {
      var g = toothGoal(t);
      t.glow += (g.glow - t.glow) * k; t.op += (g.op - t.op) * k; t.lift += (g.lift - t.lift) * k;
      t.mat.emissiveIntensity = t.glow * 0.55; t.mat.opacity = t.op; t.mat.depthWrite = t.op > 0.6; t.mat.transparent = t.op < 0.995; t.mesh.visible = t.op > 0.02;
      t.mesh.position.y = t.lift;
    });
    gums.forEach(function (g) {
      var o = gumGoal(g);
      g.glow = (g.glow || 0) + (o.glow - (g.glow || 0)) * k; g.op = (g.op === undefined ? 1 : g.op) + (o.op - (g.op === undefined ? 1 : g.op)) * k;
      g.mat.emissiveIntensity = g.glow * 0.5; g.mat.opacity = g.op; g.mat.depthWrite = g.op > 0.6; g.mat.transparent = g.op < 0.995;
    });
    implant.visible = now.lift > 0.02; implant.scale.setScalar(0.6 + 0.4 * now.lift);
    canals.visible = now.canal > 0.02; canals.scale.setScalar(0.5 + 0.5 * now.canal);
    braces.forEach(function (b) { b.visible = now.braces > 0.03; });
    if (now.braces > 0.03) braces.forEach(function (b) { if (b.geometry.type === "BoxGeometry") b.scale.setScalar(now.braces); });
    bridge.visible = now.bridge > 0.05; bridge.position.y = 0.2 * (1 - now.bridge) - 0.04;
    cavity.visible = now.bone < 0.05;
    alignerMat.opacity = 0.3 * now.aligner; aligners.forEach(function (m) { m.visible = now.aligner > 0.02; });
    veneerMat.opacity = Math.min(1, now.veneer * 1.4); veneers.forEach(function (m) { m.visible = now.veneer > 0.03; m.position.set(0, m.userData.base.y, m.userData.base.z + 0.5 * (1 - now.veneer)); });
    sparkles.forEach(function (sp) { var tw = reduce ? 0.7 : 0.5 + 0.5 * Math.sin(clock * 2.6 + sp.userData.phase); sp.visible = now.shine > 0.03; sp.material.opacity = now.shine * tw; sp.scale.setScalar(0.1 + 0.34 * tw * now.shine); });
    wedding.visible = now.ring > 0.03; wedding.scale.setScalar(0.4 + 0.6 * now.ring); wedding.rotation.y = reduce ? 0.5 : clock * 0.9; wedding.position.y = 1.95 + (reduce ? 0 : 0.05 * Math.sin(clock * 1.7));
    laser.visible = lens.visible = now.laser > 0.03; laser.scale.setScalar(0.6 + 0.4 * now.laser); lens.scale.setScalar(0.7 + 0.3 * now.laser);
    beamMat.opacity = 0.55 + (reduce ? 0.2 : 0.25 * Math.sin(clock * 14));
    nerves.forEach(function (m) { m.visible = now.nerve > 0.03; });
    prf.visible = now.prf > 0.03; prf.scale.setScalar(0.5 + 0.5 * now.prf);
    drops.forEach(function (d) { d.position.y = d.userData.y + (reduce ? 0 : 0.05 * Math.sin(clock * 2 + d.userData.n * 1.3)); });
    bone.opacity = now.bone; joint.opacity = now.joint; bones.forEach(function (b) { b.visible = now.bone > 0.02; }); joints.forEach(function (j) { j.visible = now.joint > 0.02; j.scale.setScalar(1 + (reduce ? 0 : 0.12 * Math.sin(clock * 3.2))); });

    var breathe = reduce ? 0 : id === "dentofacial-care" || id === "tmj-facial-pain" ? 0.09 * (0.5 + 0.5 * Math.sin(clock * 1.6)) : 0.012 * Math.sin(clock * 1.1);
    lowerPivot.rotation.x = now.open + breathe;
    mouth.scale.setScalar(now.scale);
    sweep.intensity = id === "teeth-cleaning" ? 1.6 : 0;
    sweep.position.set(reduce ? 0 : Math.sin(clock * 1.3) * 2.2, 0.1, 2.4);

    var sway = reduce || down ? 0 : Math.sin(clock * 0.45) * 0.07;
    var yaw = now.yaw + drag.yaw + sway, pitch = now.pitch + drag.pitch;
    var fit = camera.aspect < 1.1 ? Math.min(1.75, 1.1 / camera.aspect) : 1, dist = now.dist * fit * 1.07;
    camera.position.set(now.x + dist * Math.sin(yaw) * Math.cos(pitch), now.y + dist * Math.sin(pitch), now.z + dist * Math.cos(yaw) * Math.cos(pitch));
    camera.lookAt(now.x, now.y, now.z);
    renderer.render(scene, camera);
    snap = false;
    if (visible && !reduce) wake();
    else if (reduce && Math.abs(goal.dist - now.dist) > 0.001) wake();
  }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }
  var seen = new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) { last = 0; wake(); } });
  seen.observe(stage);
  var sized = new ResizeObserver(resize);
  sized.observe(canvas);
  resize();
  function dispose() {
    cancelAnimationFrame(raf); raf = -1;
    seen.disconnect(); sized.disconnect();
    wet.dispose();
    scene.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    ridges.dispose(); stipple.dispose(); starMap.dispose(); scene.environment.dispose();
    renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    tip.classList.remove("on");
  }
  return { show: show, dispose: dispose };
}
