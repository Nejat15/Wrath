// The light of the ultimates. While one is playing, the picture is first drawn with room for light that's brighter than white. Then the bright parts glow,
// too much light keeps its colour instead of burning out, shock waves bend what's behind them, and the edges get darker. With amt = 0 it's exactly the ordinary picture
import * as THREE from 'three';
const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', RIP = 5;
const pass = (fs, un) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 u;' + fs, uniforms: Object.fromEntries(Object.entries(un).map(([k, v]) => [k, { value: v }])), depthTest: false, depthWrite: false, blending: THREE.NoBlending, toneMapped: false });
export default function post(ren) {
  const gl = ren.getContext(); if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;
  const sc = new THREE.Scene(), cam = new THREE.Camera(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); q.frustumCulled = false; sc.add(q);
  const bright = pass('uniform sampler2D a;uniform vec2 d;void main(){vec3 s=vec3(0.);for(int k=0;k<4;k++){vec2 o=vec2(k==0||k==2?-1.:1.,k<2?-1.:1.);vec3 g=min(texture2D(a,u+o*d).rgb,vec3(9.));float m=max(g.r,max(g.g,g.b));s+=g*smoothstep(1.02,2.1,m)/(1.+m*.12);}gl_FragColor=vec4(s*.25,1.);}', { a: null, d: new THREE.Vector2() });
  const blur = pass('uniform sampler2D a;uniform vec2 d;void main(){vec3 s=texture2D(a,u).rgb*.227;s+=(texture2D(a,u+d*1.385).rgb+texture2D(a,u-d*1.385).rgb)*.316;s+=(texture2D(a,u+d*3.231).rgb+texture2D(a,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(s,1.);}', { a: null, d: new THREE.Vector2() });
  const last = pass(`uniform sampler2D a,b0,b1,b2,b3;uniform float amt,ca,asp,seed;uniform vec4 w[${RIP}];void main(){vec2 p=u;for(int k=0;k<${RIP};k++){if(w[k].w>0.){vec2 d=(u-w[k].xy)*vec2(asp,1.25);float r=length(d)+1e-4,e=(r-w[k].z)/.045;p-=d/r/vec2(asp,1.25)*exp(-e*e)*w[k].w;}}
vec2 o=(p-.5)*ca;vec3 c=vec3(texture2D(a,p+o).r,texture2D(a,p).g,texture2D(a,p-o).b),g=texture2D(b0,p).rgb*.3+texture2D(b1,p).rgb*.24+texture2D(b2,p).rgb*.17+texture2D(b3,p).rgb*.12,x=c+g;
float m=max(x.r,max(x.g,x.b));vec3 y=x;if(m>.78){float n=.78+.22*(1.-exp(-(m-.78)*.8));y=x*n/m;y=mix(y,vec3(n),smoothstep(1.5,5.4,m)*.9);}
float l=dot(y,vec3(.3,.59,.11));y=mix(vec3(l),y,1.2);y+=(y-.4)*.12;vec2 v=(u-vec2(.5,.52))*vec2(asp<1.?1.25:1.1,1.05);y*=1.-.42*smoothstep(.38,.86,length(v));
y+=(fract(sin(dot(u+seed,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;gl_FragColor=vec4(mix(min(c,vec3(1.)),clamp(y,0.,1.),amt),1.);}`, { a: null, b0: null, b1: null, b2: null, b3: null, amt: 0, ca: 0, asp: 1, seed: 0, w: Array.from({ length: RIP }, () => new THREE.Vector4()) });
  let big = null, L = [], W = 0, H = 0, S = -1; const size = new THREE.Vector2(), rips = [], v = new THREE.Vector3(), v2 = new THREE.Vector3();
  const free = () => { big?.dispose(); L.flat().forEach(t => t.dispose()); big = null; L = []; W = 0; };
  function fit(samples) { ren.getDrawingBufferSize(size); if (size.x == W && size.y == H && S == samples) return; free(); W = size.x; H = size.y; S = samples; const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
    big = new THREE.WebGLRenderTarget(W, H, { ...o, depthBuffer: true, samples, colorSpace: THREE.SRGBColorSpace }); big.isXRRenderTarget = true;       // so that everything is drawn exactly as it would be on the screen
    for (const k of [4, 8, 16, 32]) L.push([0, 1].map(() => new THREE.WebGLRenderTarget(Math.max(2, W / k | 0), Math.max(2, H / k | 0), o))); }
  const draw = (m, to) => { q.material = m; ren.setRenderTarget(to); ren.render(sc, cam); };
  return { free, size: () => W,
    // a wave that bends the picture: from (x, y, z) out to r in d seconds
    ripple(x, y, z, r, d, k = 1) { if (rips.length >= RIP) rips.shift(); rips.push({ x, y, z, r, d, k, t: 0 }); },
    render(scene, camera, dt, amt, ca, samples) {
      fit(samples); const U = last.uniforms; U.asp.value = W / H; U.amt.value = amt; U.ca.value = ca * amt; U.seed.value = Math.random();
      for (let k = rips.length - 1; k >= 0; k--) if ((rips[k].t += dt / rips[k].d) >= 1) rips.splice(k, 1);
      U.w.value.forEach((w, k) => { const p = rips[k]; if (!p) return w.set(0, 0, 0, 0); const e = 1 - (1 - p.t) ** 2.4; v.set(p.x, p.y, p.z).project(camera); v2.set(p.x + p.r * e, p.y, p.z).project(camera); w.set(v.x * .5 + .5, v.y * .5 + .5, Math.abs(v2.x - v.x) * .5 * W / H, .02 * p.k * Math.min(1, p.t * 7) * (1 - p.t) ** 1.3 * amt); });
      const au = ren.shadowMap.autoUpdate; ren.setRenderTarget(big); ren.render(scene, camera); ren.shadowMap.autoUpdate = false;
      bright.uniforms.a.value = big.texture; bright.uniforms.d.value.set(1.1 / W, 1.1 / H); draw(bright, L[0][0]);
      L.forEach(([a, b], k) => { if (k) { blur.uniforms.a.value = L[k - 1][0].texture; blur.uniforms.d.value.set(.6 / a.width, 0); draw(blur, a); } blur.uniforms.a.value = a.texture; blur.uniforms.d.value.set(1 / a.width, 0); draw(blur, b); blur.uniforms.a.value = b.texture; blur.uniforms.d.value.set(0, 1 / a.height); draw(blur, a); U['b' + k].value = a.texture; });
      U.a.value = big.texture; draw(last, null); ren.shadowMap.autoUpdate = au; } };
}
