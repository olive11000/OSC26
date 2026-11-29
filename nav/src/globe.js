// Globe 3D (three.js) : la Terre texturée et une caméra qui glisse ; le reste est dessiné sur le calque 2D
import * as THREE from 'three';
import { D2R, lerp } from './util.js';

export const geo = (lat, lon) => {
  const c = Math.cos(lat * D2R);
  return [c * Math.cos(lon * D2R), Math.sin(lat * D2R), -c * Math.sin(lon * D2R)];
};

export class Globe {
  constructor(canvas, texUrl) {
    this.ok = false;
    try {
      this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch (e) { return; }
    this.ok = true;
    this.r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.r.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(28, 1, 0.05, 100);
    this.scene.add(this.cam);
    const tex = new THREE.TextureLoader().load(texUrl, () => { this.loaded = true; });
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    this.earth = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), new THREE.MeshPhongMaterial({ map: tex, color: 0xb8c4d6, shininess: 8, specular: 0x1a2233 }));
    this.scene.add(this.earth);
    this.scene.add(new THREE.AmbientLight(0xffffff, 1.35));
    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(-1.2, 1.4, 2.5);
    this.cam.add(key);
    this.view = { lat: 25, lon: 0, zoom: 1 };
    this.goal = { lat: 25, lon: 0, zoom: 1 };
    this.dist = 4;
    this.W = 1; this.H = 1;
    this._v = new THREE.Vector3();
  }
  resize(W, H, area) {
    if (!this.ok) return;
    this.W = W; this.H = H; this.area = area;
    this.r.setSize(W, H, false);
    this.cam.aspect = W / H;
    this.cam.setViewOffset(W, H, W / 2 - area.cx, H / 2 - area.cy, W, H);
    this.cam.updateProjectionMatrix();
  }
  look(lat, lon, zoom = 1) { this.goal = { lat: Math.max(-72, Math.min(72, lat)), lon, zoom }; }
  snap() { this.view = { ...this.goal }; }
  update(dt) {
    if (!this.ok) return;
    const k = 1 - Math.exp(-dt * 3.2);
    let dl = this.goal.lon - this.view.lon; dl = ((dl + 540) % 360) - 180;
    this.view.lon += dl * k;
    this.view.lat = lerp(this.view.lat, this.goal.lat, k);
    this.view.zoom = lerp(this.view.zoom, this.goal.zoom, k);
    // distance pour que le globe tienne dans la zone libre (rayon voulu en px)
    const a = this.area || { w: this.W, h: this.H };
    const rpx = 0.43 * Math.min(a.w, a.h) * this.view.zoom;
    const t = rpx * Math.tan(14 * D2R) / (this.H / 2);
    this.dist = Math.max(1.25, 1 / Math.sin(Math.atan(t)));
    const p = geo(this.view.lat, this.view.lon);
    this.cam.position.set(p[0] * this.dist, p[1] * this.dist, p[2] * this.dist);
    this.cam.up.set(0, 1, 0);
    this.cam.lookAt(0, 0, 0);
    this.cam.updateMatrixWorld();
    this.cp = [p[0] * this.dist, p[1] * this.dist, p[2] * this.dist];
  }
  render() { if (this.ok) this.r.render(this.scene, this.cam); }
  // projection d'un point (lat, lon, rayon r) -> écran ; vis = du côté visible
  P(lat, lon, r = 1) {
    const g = geo(lat, lon);
    const c = this.cp || [0, 0, 4];
    const vis = (g[0] * c[0] + g[1] * c[1] + g[2] * c[2]) * r > 1.0005;
    this._v.set(g[0] * r, g[1] * r, g[2] * r).project(this.cam);
    return { x: (this._v.x + 1) / 2 * this.W, y: (1 - this._v.y) / 2 * this.H, vis };
  }
  // rayon apparent du globe et centre à l'écran
  disk() {
    const o = this.P(0, 0, 0);
    const d = this.dist, rr = Math.tan(Math.asin(1 / d)) / Math.tan(14 * D2R) * (this.H / 2);
    return { x: o.x, y: o.y, r: rr };
  }
}
