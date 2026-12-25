// Third-person camera. While aiming it sits behind the active unit and swings with its heading;
// shells are followed from the same side. Drag (right mouse / one finger) orbits, wheel / pinch /
// +- zoom. On a planet the camera's "up" follows the planet's surface.
import * as THREE from 'three';
import { V3, Y_UP, clamp, lerp } from './util.js';
import { FLAT } from './settings.js';

export const MIN_DIST = 50;
export const MAX_DIST = 2200;

export class CameraRig {
  constructor(camera) {
    this.camera = camera;
    this.target = new V3();
    this.look = new V3();
    this.up = Y_UP.clone();
    // 2.5D: a side view looking along -z (screen right = +x), up stays world up.
    this.heading = FLAT ? new V3(0, 0, -1) : new V3(1, 0, 0);
    this.subject = null; // the unit being aimed with, or a shell
    this.elev = FLAT ? 16 : 24; // degrees above the subject's horizon
    this.dist = FLAT ? 520 : 200;
    this.distGoal = this.dist;
    this.orbitYaw = 0;
    this.shake = 0;
    this.physics = null;
    this.terrain = null;
    this.pos = new V3(0, 300, -300);
    this.overview = null; // {center, radius}: zoomed far out shows the whole map
    this.focus = false; // while charging
    this.focusBlend = 0;
  }

  setup(physics, terrain, overview) {
    this.physics = physics;
    this.terrain = terrain;
    this.overview = overview;
  }

  // Called by the match each frame with what to look at.
  follow(pos, subject = null, reset = false) {
    this.target = pos;
    this.subject = subject;
    if (reset && !FLAT) { this.orbitYaw = 0; this.elev = 24; }
  }

  zoomStep(f) { this.distGoal = clamp(this.distGoal / f, MIN_DIST, MAX_DIST); }
  drag(dx, dy) {
    this.orbitYaw -= dx * 0.006;
    this.elev = clamp(this.elev + dy * 0.25, -8, 85);
    if (FLAT) { this.orbitYaw = clamp(this.orbitYaw, -0.7, 0.7); this.elev = clamp(this.elev, -20, 50); }
  }

  // Heading of the view on the ground plane (for the wind arrow).
  viewHeading() { return this.heading.rotatedAround(this.up, this.orbitYaw); }

  update(delta) {
    const ph = this.physics;
    if (!ph) return;
    const k = Math.min(1, delta * 5);
    // Charging: rise a little and pull back so the landing marker ahead is easier to read.
    const aiming = this.focus && this.subject && this.subject.facing && !FLAT;
    this.focusBlend = clamp(this.focusBlend + (aiming ? delta * 2 : -delta * 2), 0, 1);
    const target = this.target;
    this.look = this.look.lerp(target, this.subject && !this.subject.facing ? Math.min(1, delta * 9) : k);
    const wantUp = FLAT ? Y_UP : ph.upAt(this.look);
    this.up = this.up.lerp(wantUp, Math.min(1, delta * 3)).norm();
    if (FLAT) this.heading = new V3(0, 0, -1);
    else if (this.subject && this.subject.facing) {
      const f = this.subject.facing.onPlane(this.up, this.heading);
      const ang = this.heading.onPlane(this.up, f).signedAngle(f, this.up);
      this.heading = this.heading.onPlane(this.up, f).rotatedAround(this.up, ang * Math.min(1, delta * 4));
    } else this.heading = this.heading.onPlane(this.up);
    this.dist = lerp(this.dist, this.distGoal, Math.min(1, delta * 6));
    // While a shell flies, pull back a little so its arc stays on screen.
    const flying = this.subject && !this.subject.facing;
    let dist = flying ? Math.max(this.dist, 320) : this.dist;
    const fbs = this.focusBlend * this.focusBlend * (3 - 2 * this.focusBlend);
    dist = lerp(dist, Math.max(dist, 340), fbs);
    const view = this.viewHeading();
    const e = lerp(this.elev, Math.max(this.elev, 36), fbs) * Math.PI / 180;
    let back = view.mul(-Math.cos(e)).add(this.up.mul(Math.sin(e))).norm();
    const center = this.look.add(this.up.mul(12));
    // Keep the camera out of the rock: stop in front of the first solid point.
    let d = dist;
    if (this.terrain && FLAT) {
      // Side view: rock between the camera and the unit must not pull the camera in (that
      // locked the zoom). Only keep the camera itself out of the rock.
      while (d < MAX_DIST && this.terrain.isSolid(center.add(back.mul(d)))) d += 10;
    } else if (this.terrain) {
      for (let t = 12; t < dist; t += 6) {
        const p = center.add(back.mul(t));
        if (this.terrain.isSolid(p)) { d = Math.max(24, t - 10); break; }
      }
    }
    this.pos = center.add(back.mul(d));
    this.shake = Math.max(0, this.shake - delta * 30);
    const s = this.shake * 0.4;
    const cam = this.camera;
    cam.position.set(this.pos.x + (Math.random() - 0.5) * s, this.pos.y + (Math.random() - 0.5) * s, this.pos.z + (Math.random() - 0.5) * s);
    cam.up.set(this.up.x, this.up.y, this.up.z);
    cam.lookAt(new THREE.Vector3(center.x, center.y, center.z));
    cam.near = Math.max(1, d * 0.05);
    cam.far = 40000;
    cam.updateProjectionMatrix();
  }
}
