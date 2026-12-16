import * as T from "./three.module.js";
class Trefoil extends T.Curve {
  getPoint(u, p = new T.Vector3()) {
    const t = 2 * Math.PI * u,
      a = 2 * t + 0.28,
      d = 2.09 + 1.01 * Math.cos(3 * t);
    const x = d * Math.cos(a),
      y = d * Math.sin(a),
      z = 1.13 * Math.sin(3 * t);
    return p.set(
      0.96 * x + 0.28 * z,
      0.98 * y + 0.2 * z,
      0.94 * z - 0.28 * x - 0.2 * y,
    );
  }
}
export function animate(art, control) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const curve = new Trefoil();
  curve.arcLengthDivisions = 1500;
  const geometry = new T.TubeGeometry(curve, 600, 0.815, 56, true);
  const { position, normal, uv } = geometry.attributes;
  const tangents = [],
    shadows = [],
    samples = curve.getPoints(45).slice(0, -1);
  const p = new T.Vector3(),
    n = new T.Vector3(),
    delta = new T.Vector3();
  for (let i = 0; i < position.count; i++) {
    const u = uv.getX(i);
    const v = geometry.tangents[Math.round(u * 600)];
    tangents.push(v.x, v.y, v.z);
    p.fromBufferAttribute(position, i);
    n.fromBufferAttribute(normal, i);
    let shade = 1;
    for (const center of samples) {
      delta.subVectors(center, p);
      const d = delta.lengthSq();
      if (d < 4) shade *= 1 - (0.38 * Math.max(0, n.dot(delta))) / d;
    }
    shadows.push(0.25 + 0.75 * shade);
  }
  geometry.setAttribute("axis", new T.Float32BufferAttribute(tangents, 3));
  geometry.setAttribute("shade", new T.Float32BufferAttribute(shadows, 1));
  geometry.center();
  const material = new T.ShaderMaterial({
    vertexShader: `
 attribute vec3 axis;
 attribute float shade;
 varying vec3 N,A,P;
 varying float phase,ao;
 void main(){
 N=normalMatrix*normal;
 A=normalMatrix*axis;
 phase=uv.x*6.2831853*186.;
 ao=shade;
 vec4 pos=modelViewMatrix*vec4(position,1.);
 P=pos.xyz;
 gl_Position=projectionMatrix*pos;
 }`,
    fragmentShader: `
 varying vec3 N,A,P;
 varying float phase,ao;
 float band(float x,float w){return exp(-x*x/w);}
 void main(){
 float strength=1.-smoothstep(1.5,5.,fwidth(phase));
 vec3 n=normalize(N+A*.35*sin(phase)*strength);
 vec3 r=reflect(vec3(0.,0.,-1.),n);
 float h=r.y+.28*r.x+.19*sin(3.*r.x+P.y);
 float m=band(h-.62,.065)+.75*band(h+.73,.014)+.34*band(r.x+.82,.022);
 float s=.83*band(h-.66,.006)+.86*band(h+.76,.002)+.64*band(r.x+.84,.002)+.28*band(h-.39,.002);
 float f=pow(1.-max(0.,n.z),3.);
 float l=clamp(.47+.34*n.y-.17*n.x+.14*(P.z+12.)+.13*cos(phase)*strength,0.,1.);
 vec3 color=vec3(2.,5.,48.)+vec3(16.,43.,209.)*l+vec3(32.,74.,122.)*m+vec3(170.,169.,120.)*s+vec3(80.,113.,135.)*f;
 gl_FragColor=vec4(color*ao/255.,1.);
 }`,
  });
  const mesh = new T.Mesh(geometry, material),
    scene = new T.Scene(),
    camera = new T.OrthographicCamera(-4.65, 4.65, 4.65, -4.65, 0.1, 30);
  camera.position.z = 12;
  scene.add(mesh);
  canvas.setAttribute("aria-hidden", "true");
  art.prepend(canvas);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let tx = 0,
    ty = 0,
    x = 0,
    y = 0,
    t = 0,
    last = 0,
    frame = 0,
    visible = false,
    paused = reduced.matches,
    lost = false;
  function draw(now) {
    frame = 0;
    if (now - last < 1000 / 40) {
      frame = requestAnimationFrame(draw);
      return;
    }
    const dt = Math.min(0.06, (now - last) / 1000);
    last = now;
    t += dt;
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    const scroll = Math.min(
      1,
      scrollY / Math.max(1, art.parentElement.offsetHeight),
    );
    mesh.rotation.set(
      0.22 * Math.sin(t * 0.51) + y,
      0.38 * Math.sin(t * 0.36) + x + 0.55 * scroll,
      -0.244 - t * 0.115 - 0.5 * scroll,
    );
    mesh.position.y = 0.105 * Math.sin(t * 1.2);
    renderer.render(scene, camera);
    art.classList.add("ready");
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (!lost && !paused && visible && !document.hidden)
      frame = requestAnimationFrame(draw);
    control.classList.toggle("paused", paused);
    control.setAttribute(
      "aria-label",
      document.documentElement.lang === "en"
        ? paused
          ? "Play animation"
          : "Pause animation"
        : paused
          ? "Reproduzir animação"
          : "Pausar animação",
    );
  }
  control.hidden = false;
  control.onclick = () => {
    paused = !paused;
    sync();
  };
  new MutationObserver(sync).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  reduced.onchange = (e) => {
    paused = e.matches;
    sync();
  };
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    sync();
  }).observe(art);
  new ResizeObserver(() => {
    const size = Math.min(
      1100,
      Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)),
    );
    renderer.setSize(size, size, false);
    if (paused) art.classList.remove("ready");
  }).observe(art);
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") {
      tx = (e.clientX / innerWidth - 0.5) * 0.52;
      ty = (e.clientY / innerHeight - 0.5) * 0.45;
    }
  });
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    lost = true;
    art.classList.remove("ready");
    sync();
  });
  canvas.addEventListener("webglcontextrestored", () => {
    lost = false;
    sync();
  });
  sync();
}
