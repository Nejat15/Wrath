// what lives under the Cult's islands. One head, used twice: peeking over the edge of the island (blood_fx.js), and coming up for the first time (pantheon_ults.js)
import * as THREE from 'three';
const V = (x, y, z) => new THREE.Vector3(x, y, z), { sin, cos, PI, min, max, abs } = Math, clamp = (v, a = 0, b = 1) => max(a, min(b, v)), ease = t => { t = clamp(t); return t * t * (3 - 2 * t); }, lerp = (a, b, t) => a + (b - a) * t;
// the great eye is painted onto a ball: it looks along g, and lid says how far it's open
const EYEV = 'varying vec3 n;void main(){n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', EYEF = `varying vec3 n;uniform vec3 g,u;uniform float lid,t,a;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 N=normalize(n),X=normalize(cross(u,g)),Y=cross(g,X);vec2 q=vec2(dot(N,X),dot(N,Y));float z=dot(N,g),l=length(q),an=atan(q.y,q.x);vec3 o=mix(vec3(1.,.97,.86),vec3(.93,.42,.40),smoothstep(.62,.7,ns(vec2(an*5.,l*5.)))*smoothstep(.5,.95,l)*.75);o*=.72+.4*N.y;
if(z>0.){float f=ns(vec2(an*9.,l*3.));vec3 ir=mix(vec3(1.,.86,.25),vec3(.98,.42,.08),smoothstep(.1,.52,l)+.3*(f-.5));ir*=.8+.45*f;o=mix(o,ir,smoothstep(.57,.53,l));o=mix(o,vec3(.30,.10,.05),smoothstep(.06,0.,abs(l-.55))*.85);o=mix(o,vec3(.03,.01,.04),smoothstep(1.06,.94,length(vec2(q.x/(.13+.03*sin(t*3.)),q.y/.47))));}
o+=vec3(1.)*smoothstep(.17,.10,length(q-vec2(.20,.24)));float up=dot(N,normalize(Y));if(abs(up)>lid){o=mix(vec3(.12,.40,.35),vec3(.22,.58,.50),ns(q*7.))*(.75+.4*N.y);o=mix(o,vec3(.05,.16,.14),smoothstep(.09,.0,abs(up)-lid));}
gl_FragColor=vec4(o,a);}`;
// M and mat: the stage's way to a model and what it's painted with
export function monster(M, mat, order = 0) {
  const g = new THREE.Group(), up = new THREE.Group(), jw = new THREE.Group(), h = M('deeph', mat), j = M('deepj', mat), U = { g: { value: V(0, 0, 1) }, u: { value: V(0, 1, 0) }, lid: { value: .9 }, t: { value: 0 }, a: { value: 1 } }, m = new THREE.ShaderMaterial({ vertexShader: EYEV, fragmentShader: EYEF, uniforms: U, transparent: true }), geo = new THREE.SphereGeometry(.43, 40, 28), eye = new THREE.Mesh(geo, m), HY = .08, HZ = -.5;
  up.position.set(0, HY, HZ); jw.position.set(0, HY, HZ); h.position.set(0, -HY, -HZ); j.position.set(0, -HY, -HZ); eye.position.set(0, .60 - HY, .47 - HZ); up.add(h, eye); jw.add(j); g.add(up, jw); g.traverse(o => { if (o.isMesh) { o.castShadow = o != eye; o.renderOrder = order; o.frustumCulled = false; } }); const q = new THREE.Quaternion(), look = V(0, .4, 1).normalize();
  // open: 0 to 1. at: the point in the world it looks at
  return { g, eye, mats: U, open(v) { up.rotation.x = -v * .62; jw.rotation.x = v * .42; }, gaze(at, k = 1) { eye.getWorldPosition(U.u.value); const d = at.clone().sub(U.u.value).normalize(); look.lerp(d, k).normalize(); g.getWorldQuaternion(q); const f = V(0, .1, 1).applyQuaternion(q).normalize(), c = look.dot(f); U.g.value.copy(c < .55 ? look.clone().addScaledVector(f, .55 - c).normalize() : look); U.u.value.set(0, 1, 0).applyQuaternion(q); }, off() { geo.dispose(); m.dispose(); } };
}
// where it is on its way to a bite and back: s seconds after it started, and the teeth meet at T. home and to are places, k how big it is
export function lunge(o, home, to, k, s, T) {
  const w = T * .36, back = s - T - .26; let p, tilt, open;
  if (s < w) { const u = ease(s / w); p = home.clone(); p.y += 1.5 * u * k * .5; p.z -= .5 * u; tilt = lerp(LEAN, -.42, u); open = .85 * u; }
  else if (s < T) { const u = clamp((s - w) / (T - w)), e = u * u * (1.8 - .8 * u), a = home.clone(); a.y += .75 * k; a.z -= .5; p = a.lerp(V(to.x, to.y + .80 * k, to.z), e); p.y += sin(u * PI) * .9; tilt = lerp(-.42, 1.2, ease(u)); open = .85 + .35 * sin(u * PI); if (u > .86) open *= (1 - u) / .14; }
  else { const u = ease(back / .75), c = back > 0 && back < 1.5 ? abs(sin(back * 11)) * .22 * (1 - back / 1.5) : 0; p = V(to.x, to.y + .80 * k, to.z).lerp(home, u); p.y += sin(u * PI) * 1.5; tilt = lerp(1.2, LEAN, u); open = c; if (s < T + .26) p.x += sin(s * 70) * .06; }
  o.g.position.copy(p); o.g.rotation.set(tilt, 0, 0); o.open(open); return back > 1.5;
}
// where it waits: behind the island, up to its lips in the sea
export const LEAN = -.2, den = N => ({ k: N * .285, p: V(0, -.34 + .10 * N * .285, -N / 2 - .55 - .42 * N * .285) });
