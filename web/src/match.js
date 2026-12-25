// Match controller: owns the world, the turn order and the command queue.
// Every game-changing action goes through submitCommand() as a plain object, so online play
// only has to send these objects (see net.js) and both phones simulate the same game.
import { V, V3, Box3, Color, RNG, INF, PI, TAU, Y_UP, clamp, degToRad, radToDeg, posmod, roundi, hashString, dcos, dsin } from './util.js';
import { SpacePhysics, MAX_SPEED, UNIT_HIT_RADIUS } from './physics.js';
import * as Weapons from './weapons.js';
import { FLAT, STAGES, S } from './settings.js';
import { Terrain } from './terrain.js';
import { Unit } from './unit.js';
import { Projectile } from './projectile.js';
import { Crate, PICKUP_RADIUS } from './crate.js';
import { Explosion, SkyBeam, FloatingText, AimGuide, Starfield } from './fx.js';
import { t } from './i18n.js';

export const Phase = { AIMING: 0, FLYING: 1, SETTLING: 2, GAME_OVER: 3 };

export const TURN_TIME = 30.0;
export const UNITS_PER_TEAM = 3;
export const PLANET_COUNT = 5;
export const DRIFT_GRAVITY = 260.0;
export const ABYSS_HEIGHT = 30.0; // island stages: below this height a unit is lost in the gas giant
export const REFIRE_DELAY = 0.35;
export const MAX_WIND = 55.0;
export const CRATE_ROUNDS = 2; // a crate nobody picks up within this many rounds (from landing) disappears
export const MAX_CRATES = 6;
export const EVENT_CHANCE = 0.4;
export const EVENT_KINDS = ['dmg', 'time', 'blast'];
export const AMMO_LOOT = ['cluster', 'driller', 'double', 'triple', 'rage', 'snare', 'seeker', 'sky'];
export const TEAM_COLORS = [new Color(1.0, 0.82, 0.3), new Color(0.8, 0.5, 1.0)];
export const TEAM_NAMES = ['ผู้เล่น', 'บอท'];
export const UNIT_NAMES = [['Nova', 'Orion', 'Vega'], ['Zr-1', 'Zr-2', 'Zr-3']];
export const MIN_SPAWN_GAP = 250.0;
export const BUFF_KINDS = ['hp', 'dmg', 'double', 'teleport', 'poison', 'barrier'];
export const POISON_DAMAGE = 10;
export const POISON_TURNS = 3;
export const POISON_RADIUS = 140.0;
export const NET_GIVE_UP = 30.0;
export const NET_CATCHUP = 4;
export const NET_MERGE = ['walk', 'aim', 'charge'];
const TICK = 1 / 60;

const NULL_CAMERA = { follow() {}, shake: 0 };
const NULL_SFX = { play() {} };

export class Match {
  // opts: {stage, seed, autoplay, net, localTeam, headless, makeControllers(match) -> [c0, c1]}
  constructor(opts) {
    this.opts = opts;
    this.stage = STAGES[opts.stage] ? opts.stage : 'drift';
    this.headless = !!opts.headless;
    this.match_seed = opts.seed >>> 0;
    this.rng = new RNG(this.match_seed);
    this.physics = new SpacePhysics();
    this.terrain = null;
    this.stars = new Starfield();
    this.world_size = new V3(1500, 560, 1500);
    this.abyss_y = -INF; // island stages: below this a unit is lost in the gas giant
    this.units = [];
    this.projectiles = [];
    this.controllers = [];
    this.fx = []; // explosions, beams, floating texts (drawn and dropped by the renderer)
    this.carve_mult = 1.0;
    this.spawn_gap = MIN_SPAWN_GAP;
    this.planet_count = PLANET_COUNT;
    this.planet_radius = new V(70, 140);
    this.command_queue = [];
    this.phase = Phase.AIMING;
    this.current_team = 1;
    this.team_weapon = [0, 0];
    this.team_ammo = [{}, {}];
    this.shots_left = 0;
    this.refire_timer = 0;
    this.last_shot = {};
    this.shot_poison = false;
    this.crate_drops = 0;
    this.volley = [];
    this.crates = [];
    this.round_number = 0;
    this.round_queue = [];
    this.time_used = {};
    this.last_round_time = {};
    this.turn_start_time = TURN_TIME;
    this.round_event = null;
    this.team_boost = [0, 0];
    this.team_rally = [0, 0];
    this.team_curse = [0, 0];
    this.team_bloom = [0, 0];
    this.rally_caster = [-1, -1];
    this.shot_dmg_mult = 1;
    this.shot_radius_mult = 1;
    this.pending_strikes = [];
    this.last_power = {};
    this.active_unit = null;
    this.turn_time_left = TURN_TIME;
    this.settle_time = 0;
    this.turn_number = 0;
    this.winner = -1;
    this.autoplay = !!opts.autoplay;
    this.net = opts.net || null;
    this.local_team = opts.localTeam || 0;
    this.net_tick = 0;
    this.net_sent = 0;
    this.net_outbox = [];
    this.net_wait = 0;
    this.camera = NULL_CAMERA;
    this.sfx = NULL_SFX;
    this.aim_guide = new AimGuide();
    this.listeners = { turn_started: [], round_started: [], game_over: [] };
    this.log = opts.log || null;
  }

  on(name, fn) { this.listeners[name].push(fn); }
  emit(name, ...args) { for (const fn of this.listeners[name]) fn(...args); }

  start() {
    this._buildWorld();
    this._startTurn();
  }

  _buildWorld() {
    const cfg = STAGES[this.stage];
    this.spawn_gap = cfg.spawn_gap ?? MIN_SPAWN_GAP;
    this.planet_radius = cfg.planet_radius ?? new V(70, 140);
    this.planet_count = cfg.planet_count ?? PLANET_COUNT;
    this.world_size = cfg.size;
    this.carve_mult = cfg.carve_mult ?? 1.0;
    this.stars.generate(this.rng);
    this.terrain = new Terrain();
    this.terrain.setSize(this.world_size);
    const ws = this.world_size;
    this.physics.plane_z = FLAT ? ws.z / 2 : null;
    if (cfg.kind === 'islands') {
      this.abyss_y = ABYSS_HEIGHT;
      this.stars.abyss = true;
      this.stars.abyss_y = this.abyss_y;
      this.physics.uniform_gravity = new V3(0, -DRIFT_GRAVITY, 0);
      this.physics.bounds = new Box3(-400, this.abyss_y, -400, ws.x + 400, ws.y + 3000, ws.z + 400);
    } else {
      this.physics.bounds = new Box3(-250, -250, -250, ws.x + 250, ws.y + 250, ws.z + 250);
    }
    // Some maps leave no room to start everyone far enough apart; make a new map then.
    let spawns = [];
    for (let tries = 0; tries < 8; tries++) {
      if (tries > 0) this.terrain.setSize(this.world_size);
      if (cfg.kind === 'islands') {
        spawns = this._chooseSpawns(this._islandHomes(this.terrain.generateIslands(this.rng, cfg)));
      } else {
        this.physics.planets = [];
        this._generatePlanets();
        this.terrain.generate(this.physics, this.rng);
        spawns = this._chooseSpawns(this._planetHomes());
      }
      if (this._minPairGap(spawns) >= this.spawn_gap) break;
    }
    this._createUnits(spawns);
    for (let team = 0; team < 2; team++) {
      for (const id of Weapons.LIST) {
        const w = Weapons.getDef(id);
        if (w.ammo !== undefined && !this.debugTeam(team)) this.team_ammo[team][id] = Math.trunc(w.ammo);
      }
    }
    this.controllers = this.opts.makeControllers(this);
    for (let team = 0; team < this.controllers.length; team++) this.controllers[team].setup(this, team);
  }

  _generatePlanets() {
    const ws = this.world_size, rng = this.rng, pr = this.planet_radius;
    if (this.planet_count === 1) {
      const r = rng.randfRange(pr.x, pr.y);
      this.physics.addPlanet(new V3(ws.x * 0.5, ws.y * 0.5, ws.z * 0.5), r, r + (STAGES[this.stage].hold_height ?? 0));
      return;
    }
    let tries = 0;
    while ((this.physics.planets.length < this.planet_count && tries < 2000) || this.physics.planets.length < Math.min(3, this.planet_count)) {
      tries++;
      const r = rng.randfRange(pr.x, pr.y);
      const c = new V3(rng.randfRange(r + 50, ws.x - r - 50), rng.randfRange(r + 50, ws.y - r - 50), rng.randfRange(r + 50, ws.z - r - 50));
      if (this.physics.planets.every((p) => c.dist(p.center) >= r + p.radius + 110)) this.physics.addPlanet(c, r);
    }
  }

  // Spawn spots per team: team 0 on the -x side of the planets, team 1 on the +x side.
  _planetHomes() {
    const spots = this._planetSpots(this.physics.planets);
    const c = this.physics.planets[0].center;
    return [spots.filter((s) => s.x < c.x - 60), spots.filter((s) => s.x > c.x + 60)];
  }

  // Spawn spots per team: team 0 on the islands west of the middle, team 1 east of it.
  _islandHomes(islands) {
    const mid = this.world_size.x / 2;
    const left = [], right = [];
    for (const i of islands) {
      if (i.slab) { left.push({ ...i, half: 0 }); right.push({ ...i, half: 1 }); }
      else if (i.cx < mid) left.push(i); else right.push(i);
    }
    return [this._islandSpots(left), this._islandSpots(right)];
  }

  _islandSpots(islands) {
    const spots = [], rng = this.rng, ws = this.world_size;
    if (!islands.length) return spots;
    const tierSet = [];
    for (const i of islands) if (!tierSet.includes(i.tier ?? 0)) tierSet.push(i.tier ?? 0);
    const down = new V3(0, -1, 0);
    for (let attempt = 0; attempt < 160; attempt++) {
      // Pick a row first, so every unit lands on a random row (Sky Tiers).
      const row = tierSet[rng.randi() % tierSet.length];
      const onRow = islands.filter((i) => (i.tier ?? 0) === row);
      const island = onRow[rng.randi() % onRow.length];
      let x, z;
      if (island.slab) {
        x = rng.randfRange(ws.x * (island.half ? 0.56 : 0.06), ws.x * (island.half ? 0.94 : 0.44));
        z = FLAT ? ws.z / 2 : rng.randfRange(ws.z * 0.06, ws.z * 0.94);
      } else {
        const a = rng.randf() * TAU, d = Math.sqrt(rng.randf()) * island.r * 0.75;
        x = island.cx + dcos(a) * d; z = island.cz + dsin(a) * d;
        if (FLAT) { x = island.cx + rng.randfRange(-0.8, 0.8) * island.r; z = ws.z / 2; }
      }
      // Scan down from just above this island's top (rocks or rows higher up are skipped).
      const startY = island.top + (island.max_lift ?? 0) + 70;
      const hit = this.terrain.raycast(new V3(x, startY, z), down, startY - this.abyss_y, 1);
      if (hit && hit.y > this.abyss_y) spots.push(new V3(x, hit.y + 1, z));
    }
    return spots;
  }

  // Picks every unit's start: random sets, then moves one unit of the closest pair while that helps.
  _chooseSpawns(teamSpots) {
    const ws = this.world_size, rng = this.rng;
    for (let team = 0; team < 2; team++) {
      if (!teamSpots[team].length) teamSpots[team] = [new V3(ws.x * (0.25 + 0.5 * team), ws.y, ws.z / 2)];
    }
    let best = [];
    for (let team = 0; team < 2; team++) {
      for (let i = 0; i < UNITS_PER_TEAM; i++) best.push(teamSpots[team][rng.randi() % teamSpots[team].length]);
    }
    let bestGap = this._minPairGap(best);
    for (let attempt = 0; attempt < 3000; attempt++) {
      if (bestGap >= this.spawn_gap) break;
      const k = this._closestUnitIndex(best);
      const trial = best.slice();
      const team = Math.trunc(k / UNITS_PER_TEAM);
      trial[k] = teamSpots[team][rng.randi() % teamSpots[team].length];
      const gap = this._minPairGap(trial);
      if (gap >= bestGap) { best = trial; bestGap = gap; }
    }
    return best;
  }

  _createUnits(spawns) {
    let id = 0;
    for (let team = 0; team < 2; team++) {
      for (let i = 0; i < UNITS_PER_TEAM; i++) {
        const u = new Unit();
        u.position = spawns[id].clone();
        u.onFell = (unit) => this._onUnitFell(unit);
        u.facing = new V3(team === 0 ? 1 : -1, 0, 0);
        u.setup(id, team, UNIT_NAMES[team][i], TEAM_COLORS[team], this.physics, this.terrain);
        u.setElement(Weapons.ELEMENTS[i % Weapons.ELEMENTS.length]);
        u.grounded = true;
        this.units.push(u);
        id++;
      }
    }
  }

  _minPairGap(points) {
    let gap = INF;
    for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) gap = Math.min(gap, points[i].dist(points[j]));
    return gap;
  }

  _closestUnitIndex(points) {
    let pair = [0, 1], gap = INF;
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const d = points[i].dist(points[j]);
        if (d < gap) { gap = d; pair = [i, j]; }
      }
    }
    return pair[this.rng.randi() % 2];
  }

  _planetSpots(planets) {
    const spots = [];
    for (let attempt = 0; attempt < 200; attempt++) {
      const planet = planets[this.rng.randi() % planets.length];
      const center = planet.center, radius = planet.radius;
      // Upper half of the planet, which reads best with the camera above it.
      const z = this.rng.randfRange(0.15, 1), a = this.rng.randf() * TAU, r = Math.sqrt(1 - z * z);
      let dir = new V3(r * dcos(a), z, r * dsin(a));
      if (FLAT) { const b = this.rng.randfRange(0.1, PI - 0.1); dir = new V3(dcos(b), dsin(b), 0); }
      const hit = this.terrain.raycast(center.add(dir.mul(radius * 1.4)), dir.neg(), radius * 1.4, 1);
      if (!hit) continue;
      const pos = hit.add(dir.mul(1));
      if (this.physics.upAt(pos).dot(dir) < 0.9) continue; // another planet pulls harder here
      spots.push(pos);
    }
    return spots;
  }

  // --- Commands -----------------------------------------------------------------------
  // {type: walk|face|aim|charge|weapon|skip|fire, team, ...}
  submitCommand(cmd) {
    if (this.net === null) { this.command_queue.push(cmd); return; }
    // Online: commands wait in the outbox and go out with the next tick we send.
    if ((cmd.team ?? -1) !== this.local_team) return;
    if (NET_MERGE.includes(cmd.type)) {
      for (let i = 0; i < this.net_outbox.length; i++) {
        if (this.net_outbox[i].type === cmd.type) { this.net_outbox[i] = cmd; return; }
      }
    }
    this.net_outbox.push(cmd);
  }

  isTurnOf(team) { return this.phase === Phase.AIMING && this.current_team === team && this.active_unit !== null; }

  currentWeaponId(team = -1) {
    if (team < 0) team = this.current_team;
    let id = Weapons.LIST[this.team_weapon[team]];
    if (this.active_unit && this.active_unit.team === team) id = Weapons.forElement(id, this.active_unit.element);
    return id;
  }

  weaponFor(id, unit) { return unit ? Weapons.forElement(id, unit.element) : id; }

  // Uses left for a team, or -1 when unlimited.
  ammoLeft(team, id) { return this.team_ammo[team][id] ?? -1; }

  debugTeam(team) { return S.debug && team === 0 && !this.net; }

  weaponAvailable(team, id) {
    if (this.ammoLeft(team, id) === 0) return false;
    const w = Weapons.getDef(id);
    if (w.special) return this.active_unit !== null && this.active_unit.team === team && !this.active_unit.special_used;
    if (this.round_number < (w.min_round ?? 0) && !this.debugTeam(team)) return false;
    if (w.hp_ratio_max !== undefined && !this.debugTeam(team)) {
      if (this.active_unit === null || this.active_unit.team !== team) return false;
      return this.active_unit.hp / this.active_unit.MAX_HP <= w.hp_ratio_max;
    }
    return true;
  }

  isOver() { return this.phase === Phase.GAME_OVER; }

  _applyCommand(cmd) {
    if (!this.isTurnOf(cmd.team ?? -1)) return;
    const u = this.active_unit;
    switch (cmd.type) {
      case 'walk':
        u.walk(Math.sign(Number(cmd.dir)), TICK, !!cmd.safe);
        break;
      case 'aim':
        if (u.rooted_turns === 0) this._aim(u, cmd); // the net locks the barrel
        break;
      case 'charge':
        u.charge = clamp(Number(cmd.value), 0, 1);
        break;
      case 'weapon': {
        const index = posmod(Math.trunc(cmd.index), Weapons.LIST.length);
        if (Weapons.LIST[index] === 'special') this._useSpecial();
        else if (this.weaponAvailable(this.current_team, Weapons.LIST[index])) this.team_weapon[this.current_team] = index;
        break;
      }
      case 'skip':
        u.charge = 0; // skipping mid-charge drops the shot
        this.controllers[this.current_team].endTurn();
        this.aim_guide.clear();
        this._beginSettling();
        break;
      case 'fire':
        if (!(u.rooted_turns > 0 || cmd.current)) this._aim(u, cmd);
        this._fire(clamp(Number(cmd.power), 0.05, 1.0));
        break;
    }
  }

  // Heading (a vector along the ground) and pitch from a command.
  _aim(u, cmd) {
    if (Array.isArray(cmd.facing) && cmd.facing.length === 3) {
      let f = V3.from(cmd.facing);
      if (FLAT) f = new V3(f.x, f.y, 0);
      if (f.lenSq() > 1e-9 && Number.isFinite(f.x + f.y + f.z)) u.setFacing(f.norm());
    }
    if (cmd.pitch !== undefined && Number.isFinite(Number(cmd.pitch))) u.pitch = this.clampPitch(Number(cmd.pitch));
  }

  _fire(power) {
    const u = this.active_unit;
    let weapon = this.currentWeaponId();
    const buffs = u.buffs;
    if (buffs.teleport) {
      weapon = 'teleport'; // the teleport crate replaces this shot, whatever was picked
      delete buffs.teleport;
    } else if (!this.weaponAvailable(this.current_team, weapon)) {
      this.team_weapon[this.current_team] = 0;
      weapon = this.currentWeaponId();
    }
    if (this.team_ammo[this.current_team][weapon] !== undefined) this.team_ammo[this.current_team][weapon] -= 1;
    const w = Weapons.getDef(weapon);
    u.pitch = this.clampPitch(u.pitch, weapon);
    u.charge = 0;
    this.last_power[u.unit_id] = power;
    this.last_shot = { facing: u.facing, pitch: u.pitch, power, weapon };
    this.shots_left = Math.trunc(w.shots ?? 1) - 1;
    this.shot_dmg_mult = 1 + this._eventValue('dmg') / 100;
    if (this.team_boost[this.current_team] > 0 && w.boost === undefined) {
      this.shot_dmg_mult *= 1 + this.team_boost[this.current_team];
      this.team_boost[this.current_team] = 0;
    }
    this.shot_dmg_mult *= 1 + this.powerBonus(u);
    this.shot_radius_mult = 1 + this._eventValue('blast') / 100;
    this.shot_dmg_mult *= 1 + Number(buffs.dmg ?? 0);
    if (buffs.double) this.shots_left += 1;
    this.shot_poison = !!buffs.poison;
    delete buffs.dmg; delete buffs.double; delete buffs.poison;
    this._launch(this.last_shot);
    this.team_weapon[this.current_team] = 0; // special weapons are one-off picks
    this.phase = Phase.FLYING;
    this.aim_guide.clear();
    this.controllers[this.current_team].endTurn();
  }

  _launch(shot) {
    const w = Weapons.getDef(shot.weapon);
    const count = Math.trunc(w.spread ?? 1);
    const step = degToRad(w.spread_deg ?? 0);
    const gap = w.volley_gap ?? 0;
    for (let k = 0; k < count; k++) {
      const offset = (k - (count - 1) / 2) * step;
      if (gap > 0 && k > 0) this.volley.push([gap * k, offset]); // Trident: one shell at a time
      else this._launchOne(shot, offset);
    }
  }

  // `offset` turns the shell sideways (radians around local up): Trident's fan.
  _launchOne(shot, offset) {
    const u = this.active_unit;
    this.sfx.play('fire');
    // 2.5D: the fan opens up/down in the play plane instead of sideways.
    const facing = offset !== 0 && !FLAT ? shot.facing.rotatedAround(u.up, offset).onPlane(u.up) : shot.facing;
    const dir = u.dirFor(facing, FLAT ? shot.pitch + radToDeg(offset) : shot.pitch);
    const muzzle = u.position.add(u.up.mul(10)).add(dir.mul(14));
    const p = this._spawnProjectile(muzzle, dir.mul(shot.power * MAX_SPEED), shot.weapon);
    if (offset !== 0) p.wind_mult = Weapons.getDef(shot.weapon).side_wind_mult ?? 1.0;
  }

  _tickVolley(delta) {
    for (const v of this.volley.slice()) {
      v[0] -= delta;
      if (v[0] <= 0) {
        this.volley.splice(this.volley.indexOf(v), 1);
        if (this.active_unit.alive) this._launchOne(this.last_shot, v[1]);
      }
    }
  }

  _spawnProjectile(pos, vel, weapon, ignoreTime = 0.15) {
    const p = new Projectile(this, pos, vel, weapon, ignoreTime);
    this.projectiles.push(p);
    return p;
  }

  // --- Simulation ---------------------------------------------------------------------

  // One fixed 1/60 s tick: queued commands first, then the world, then the controllers.
  physicsTick() {
    if (this.net) { this._netTick(); return; }
    while (this.command_queue.length) this._applyCommand(this.command_queue.shift());
    this._step(TICK);
    for (const c of this.controllers) c.physicsTick(TICK);
  }

  // Online: send our pending commands, then simulate the ticks both phones have sent.
  _netTick() {
    const net = this.net;
    if (!net.connected()) return;
    while (this.net_sent < this.net_tick + net.DELAY) {
      net.sendTick(this.net_sent, this.net_outbox);
      this.net_outbox = [];
      this.net_sent++;
    }
    let steps = 0;
    while (steps < NET_CATCHUP && net.hasTick(this.net_tick)) {
      for (const cmd of net.takeTick(this.net_tick)) this._applyCommand(cmd);
      this._step(TICK);
      this.net_tick++;
      steps++;
      if (this.net_tick % 60 === 0) net.sendSum(this.net_tick, this.checksum());
    }
    this.net_wait = steps > 0 ? 0 : this.net_wait + TICK;
    if (this.net_wait > NET_GIVE_UP) net.drop(); // the other phone is gone
    for (const c of this.controllers) c.physicsTick(TICK);
  }

  // Fingerprint of the game state; both phones compare it to catch a split.
  checksum() {
    let s = `${this.turn_number}|${this.rng.state}|${this.phase}|`;
    for (const u of this.units) s += `${u.position.x.toFixed(2)},${u.position.y.toFixed(2)},${u.hp};`;
    return hashString(s);
  }

  _step(delta) {
    for (const u of this.units) u.tick(delta);
    this._tickCrates(delta);
    const u = this.active_unit;
    if (this.phase === Phase.AIMING && u && u.alive) {
      // Weapon switches can change the allowed range; the barrel snaps into it.
      if (u.grounded) u.tilt = u.groundTilt();
      u.aim_range = this.levelRange();
      if (u.rooted_turns === 0) u.pitch = this.clampPitch(u.pitch);
    }
    switch (this.phase) {
      case Phase.AIMING:
        this.turn_time_left -= delta;
        if (this.turn_time_left <= 0 || !u.alive) {
          this.controllers[this.current_team].endTurn();
          this._beginSettling();
        }
        break;
      case Phase.FLYING:
        for (const p of this.projectiles.slice()) {
          p.tick(delta);
          if (p.done) this.projectiles.splice(this.projectiles.indexOf(p), 1);
        }
        this._tickStrikes(delta);
        this._tickVolley(delta);
        if (!this.projectiles.length && !this.pending_strikes.length && !this.volley.length) {
          if (this.shots_left > 0 && this.active_unit.alive) {
            this.refire_timer += delta;
            if (this.refire_timer >= REFIRE_DELAY) {
              this.refire_timer = 0;
              this.shots_left -= 1;
              this._launch(this.last_shot);
            }
          } else this._beginSettling();
        }
        break;
      case Phase.SETTLING:
        this.settle_time -= delta;
        if ((this.settle_time <= 0 && this._allGrounded()) || this.settle_time < -4) this._endTurn();
        break;
    }
    if (this.headless) this.fx.length = 0;
  }

  // Per rendered frame: where the camera looks, and the aim guide.
  frameUpdate(guideTime) {
    if (this.phase === Phase.FLYING && this.projectiles.length) this.camera.follow(this.projectiles[0].position, this.projectiles[0]);
    else if (this.phase === Phase.FLYING && this.pending_strikes.length) this.camera.follow(this.pending_strikes[0].pos, null);
    else if (this.active_unit) this.camera.follow(this.active_unit.bodyCenter(), this.active_unit);
    this._updateAimGuide(guideTime);
    const g = this.aim_guide;
    this.camera.focus = g.charging;
  }

  _updateAimGuide(guideTime) {
    if (guideTime <= 0 || this.autoplay || !this.isTurnOf(this.local_team)) { this.aim_guide.clear(); return; }
    const u = this.active_unit;
    const power = u.charge > 0 ? u.charge : (this.last_power[u.unit_id] ?? 0.6);
    const vel = u.aimDir().mul(power * MAX_SPEED);
    const w = Weapons.getDef(this.currentWeaponId());
    const path = this.physics.simulatePath(u.muzzle(), vel, this.terrain, guideTime);
    this.aim_guide.showPath(path, w.color);
    // Where the shell would come down (only when the guide reaches that far): a big marker.
    const end = path[path.length - 1];
    const g = this.aim_guide;
    const hit = path.length > 1 && this.terrain.isSolid(end);
    const gone = path.length > 1 && !this.physics.bounds.has(end); // falls off the map
    g.landing = hit || gone ? end : null;
    g.miss = gone && !hit;
    g.radius = (w.radius ?? 30) * (1 + this._eventValue('blast') / 100);
    g.charging = u.charge > 0;
  }

  _beginSettling() { this.phase = Phase.SETTLING; this.settle_time = 0.8; }

  _allGrounded() {
    for (const u of this.units) if (u.alive && !u.grounded) return false;
    return true;
  }

  unitAt(pos) {
    const rSq = UNIT_HIT_RADIUS * UNIT_HIT_RADIUS;
    for (const u of this.units) if (u.alive && u.bodyCenter().distSq(pos) < rSq) return u;
    return null;
  }

  nearestEnemy(pos, team) {
    let best = null, bestD = INF;
    for (const u of this.units) {
      if (u.alive && u.team !== team) {
        const d = u.bodyCenter().distSq(pos);
        if (d < bestD) { bestD = d; best = u; }
      }
    }
    return best;
  }

  unitHitPoints() { return this.units.filter((u) => u.alive).map((u) => u.bodyCenter()); }

  onDetonation(pos, weaponId, vel, direct = false) {
    const w = Weapons.getDef(weaponId);
    if (this.shot_poison) this._spreadPoison(pos);
    if (w.teleport) { this._teleport(pos); return; }
    if (w.strike_width) { this._callSkyStrike(pos, weaponId); return; }
    const radius = w.radius * this.shot_radius_mult;
    if (w.heal) this.sfx.play('heal');
    else if (w.root_radius) this.sfx.play('zap');
    else if (radius > 0) this.sfx.play('boom', radius / 40);
    const shooterTeam = this.current_team;
    if (radius > 0) {
      let crater = w.carve ?? w.radius;
      if (!direct && w.miss_carve !== undefined) crater = w.miss_carve;
      this.terrain.carve(pos, crater * this.shot_radius_mult * this.carve_mult);
    }
    if (w.boost !== undefined) {
      this.team_boost[shooterTeam] = w.boost;
      this._floatText(this._above(pos, 60), t('นัดถัดไปแรงขึ้น %d%%', Math.trunc(w.boost * 100)), new Color(0.5, 1.0, 0.6));
    }
    const reach = Math.max(radius * 1.5, w.heal_radius ?? 0);
    for (const u of this.units) {
      if (!u.alive) continue;
      const c = u.bodyCenter();
      const d = c.dist(pos);
      if (w.root_radius && u.team !== shooterTeam && d < w.root_radius && u.rooted_turns > 0) {
        // Netted again while still netted: its next turn is skipped and it goes last next round.
        if (!u.skip_next) {
          u.skip_next = true;
          this._floatText(this._above(c, 46), t('โดนข้ามตาถัดไป!'), new Color(0.6, 0.85, 1.0));
        }
      } else if (w.root_radius && u.team !== shooterTeam && d < w.root_radius) {
        u.rooted_turns = 1;
        // The net also spins the barrel: a random heading and angle, kept until the net wears off.
        if (FLAT) u.setFacing(u.facing.mul(this.rng.randf() < 0.5 ? -1 : 1));
        else u.setFacing(u.facing.rotatedAround(u.up, this.rng.randf() * TAU));
        u.pitch = 90 - this.rng.randfRange(0, 160);
        this._floatText(this._above(c, 46), t('ติดตาข่าย!'), new Color(0.6, 0.85, 1.0));
      }
      if (d >= reach) continue;
      if (w.friendly_safe && u.team === shooterTeam) continue;
      if (w.heal && u.team === shooterTeam) {
        const healed = u.heal(Math.trunc(w.heal));
        if (healed > 0) this._floatText(this._above(c, 30), `+${healed}`, new Color(0.5, 1.0, 0.55));
        continue;
      }
      const f = 1 - d / reach;
      let base = w.damage;
      if (direct && u === this.unitAt(pos)) base += w.direct_bonus ?? 0;
      let edge = 1;
      let shotElement = w.element ?? '';
      if (w.elemental && this.active_unit) shotElement = this.active_unit.element;
      if (shotElement && u.element) {
        if (Weapons.ELEMENT_INFO[shotElement].beats === u.element) edge += Weapons.ELEMENT_EDGE;
        else if (Weapons.ELEMENT_INFO[u.element].beats === shotElement) edge -= Weapons.ELEMENT_EDGE;
      }
      const dmg = roundi(base * f * this.shot_dmg_mult * edge);
      if (dmg <= 0) continue;
      this._hurt(u, dmg, new Color(1, 0.85, 0.4));
    }
    if (w.bomblets) {
      const back = vel.lenSq() > 1 ? vel.norm().neg() : this.physics.upAt(pos);
      const count = direct ? Math.trunc(w.direct_bomblets ?? w.bomblets) : Math.trunc(w.bomblets);
      const speed = direct ? (w.direct_bomblet_speed ?? new V(180, 300)) : new V(180, 300);
      const side0 = back.onPlane(back).cross(back).norm();
      for (let i = 0; i < count; i++) {
        // Somewhere in a cone of 1.1 rad around "back".
        const axis = FLAT ? new V3(0, 0, 1) : side0.rotatedAround(back, this.rng.randf() * TAU);
        const dir = (FLAT ? new V3(back.x, back.y, 0).norm() : back).rotatedAround(axis, this.rng.randfRange(-1.1, 1.1));
        this._spawnProjectile(pos.add(dir.mul(6)), dir.mul(this.rng.randfRange(speed.x, speed.y)), 'bomblet', 0.05);
      }
    }
    this._addFx(new Explosion(pos, Math.max(radius, (w.root_radius ?? (w.heal_radius ?? 0)) * 0.7), w.color));
    this.camera.shake = Math.max(this.camera.shake, radius * 0.3);
  }

  _addFx(fx) { if (!this.headless) this.fx.push(fx); }

  // All shell damage goes through here so a barrier can stop it (once, then it pops).
  _hurt(u, dmg, color) {
    if (dmg <= 0 || !u.alive) return;
    if (u.barrier) {
      u.barrier = false;
      this.sfx.play('zap');
      this._floatText(this._above(u.bodyCenter(), 30), t('บาเรียกันไว้!'), new Color(0.55, 0.9, 1.0));
      return;
    }
    u.takeDamage(dmg);
    this.sfx.play('hit');
    this._floatText(this._above(u.bodyCenter(), 30), `-${dmg}`, color);
  }

  // Poison crate: enemies near the burst lose POISON_DAMAGE at the start of their next 3 turns.
  _spreadPoison(pos) {
    this._addFx(new Explosion(pos, POISON_RADIUS * 0.7, new Color(0.4, 1.0, 0.35)));
    for (const u of this.units) {
      if (u.alive && u.team !== this.current_team && u.bodyCenter().dist(pos) < POISON_RADIUS) {
        u.poison_turns = POISON_TURNS;
        this._floatText(this._above(u.bodyCenter(), 62), t('ติดพิษ!'), new Color(0.5, 1.0, 0.4));
      }
    }
  }

  // Teleport crate: the shooter appears where the shell landed, if there is room to stand.
  _teleport(pos) {
    const u = this.active_unit;
    if (!u || !u.alive) return;
    const up = this.physics.upAt(pos);
    let spot = null;
    for (let k = 0; k < 48; k++) {
      const p = pos.add(up.mul(k));
      if (!this.terrain.isSolid(p)) {
        if (this.terrain.isSolid(p.sub(up)) && this._roomToStand(p, up)) spot = p;
        break;
      }
    }
    if (spot === null || spot.y < this.abyss_y + 20) {
      this._floatText(pos.add(up.mul(30)), t('วาร์ปพลาด!'), new Color(0.8, 0.6, 1.0));
      return;
    }
    u.position = spot;
    u.velocity = new V3();
    u.grounded = true;
    u.up = up;
    this.sfx.play('zap');
    this._addFx(new Explosion(spot, 40, new Color(0.75, 0.55, 1.0)));
    this._floatText(spot.add(up.mul(50)), t('วาร์ป!'), new Color(0.8, 0.65, 1.0));
  }

  _roomToStand(p, up) {
    for (let k = 1; k < 20; k++) if (this.terrain.isSolid(p.add(up.mul(k)))) return false;
    return true;
  }

  _callSkyStrike(pos, weaponId) {
    const w = Weapons.getDef(weaponId);
    const axis = this.physics.upAt(pos);
    this.pending_strikes.push({ pos, axis, weapon: weaponId, time: w.strike_delay });
    this.sfx.play('beam');
    this._addFx(new SkyBeam(pos, axis, w.strike_width, w.strike_delay, w.color));
  }

  _tickStrikes(delta) {
    for (const s of this.pending_strikes.slice()) {
      s.time -= delta;
      if (s.time <= 0) {
        this.pending_strikes.splice(this.pending_strikes.indexOf(s), 1);
        this._skyStrike(s.pos, s.axis, Weapons.getDef(s.weapon));
      }
    }
  }

  // The beam hits a round area `strike_width` in radius, along the local "up" axis.
  _skyStrike(pos, axis, w) {
    const width = w.strike_width * this.shot_radius_mult;
    const carve = w.strike_carve * this.shot_radius_mult * this.carve_mult;
    const side = axis.onPlane(axis).cross(axis).norm();
    const base = pos.sub(axis.mul(10));
    this.terrain.carve(base, carve);
    for (let k = 0; k < 6; k++) {
      const d = side.rotatedAround(axis, k * TAU / 6);
      this.terrain.carve(base.add(d.mul(width * 0.55)), carve);
    }
    for (const u of this.units) {
      if (!u.alive) continue;
      const rel = u.bodyCenter().sub(pos);
      const along = rel.dot(axis);
      const across = rel.sub(axis.mul(along)).len();
      if (across >= width || along < -90) continue;
      const dmg = roundi(w.damage * (1 - 0.6 * across / width) * this.shot_dmg_mult);
      this._hurt(u, dmg, new Color(1, 0.9, 0.5));
    }
    this.camera.shake = Math.max(this.camera.shake, 22);
  }

  // --- Supply crates ------------------------------------------------------------------

  _dropCrate(kind = '') {
    this.crates = this.crates.filter((c) => !c.gone);
    if (this.crates.length >= MAX_CRATES) return;
    if (kind === '') {
      kind = this.crate_drops % 2 === 0 ? 'ammo' : 'buff'; // the two kinds take turns
      this.crate_drops++;
    }
    const rng = this.rng, ws = this.world_size;
    let pos = null;
    const spots = this._reachableSpots();
    if (kind === 'warp') {
      // Warp crates pop up right on ground someone can walk to, away from the units.
      const free = spots.filter((sp) => !this.units.some((u) => u.alive && u.position.dist(sp) < 60));
      if (free.length) {
        const at = free[rng.randi() % free.length];
        const c = new Crate(at, kind, this.physics, this.terrain);
        c.landed = true;
        this.crates.push(c);
        this._floatText(this._above(at, 40), t('กล่องวาร์ปโผล่ขึ้นมา!'), new Color(0.5, 1.0, 0.95));
        return;
      }
    }
    // Aim at ground someone can walk to, and check the crate really lands there.
    for (let attempt = 0; attempt < 12; attempt++) {
      if (!spots.length) break;
      const target = spots[rng.randi() % spots.length];
      const start = this._crateStart(target);
      if (this._crateLandsNear(start, target)) { pos = start; break; }
    }
    if (pos === null) {
      if (!this.physics.planets.length) pos = new V3(rng.randfRange(80, ws.x - 80), ws.y + 200, FLAT ? ws.z / 2 : rng.randfRange(80, ws.z - 80));
      else {
        const p = this.physics.planets[rng.randi() % this.physics.planets.length];
        const z = rng.randfRange(0.2, 1), a = rng.randf() * TAU, r = Math.sqrt(1 - z * z);
        pos = p.center.add((FLAT ? new V3(dcos(a), Math.abs(dsin(a)), 0) : new V3(r * dcos(a), z, r * dsin(a))).mul(p.radius + 260));
      }
    }
    this.crates.push(new Crate(pos, kind, this.physics, this.terrain));
    const text = kind === 'ammo' ? t('กล่องเสบียงกำลังตก!') : (kind === 'buff' ? t('กล่องพลังกำลังตก!') : t('กล่องวาร์ปกำลังตก!'));
    this._floatText(pos, text, new Color(1, 0.85, 0.5));
  }

  // Ground spots a living unit can walk to, one every ~24 units along walks in 8 directions.
  _reachableSpots() {
    const spots = [];
    const ghost = new Unit();
    ghost.setup(-1, 0, '', new Color(1, 1, 1), this.physics, this.terrain);
    for (const u of this.units) {
      if (!u.alive || !u.grounded) continue;
      for (let k = 0; k < 8; k += FLAT ? 4 : 1) {
        ghost.position = u.position;
        ghost.up = this.physics.upAt(u.position);
        ghost.facing = u.facing.rotatedAround(ghost.up, k * TAU / 8).onPlane(ghost.up);
        ghost.grounded = true;
        let walked = 0;
        for (let step = 0; step < 900; step++) {
          ghost.up = this.physics.upAt(ghost.position);
          ghost.facing = ghost.facing.onPlane(ghost.up);
          const before = ghost.position;
          ghost.walk(1, TICK, true);
          if (ghost.position.equals(before)) break; // wall or a drop too deep
          walked += before.dist(ghost.position);
          if (walked >= 24) { spots.push(ghost.position); walked = 0; }
        }
      }
    }
    return spots;
  }

  // Where a crate must start to fall onto `target`.
  _crateStart(target) {
    return target.add(this.physics.upAt(target).mul(260));
  }

  // Drops a test crate (same physics) and checks it comes to rest near `target`.
  _crateLandsNear(start, target) {
    const test = new Crate(start, 'ammo', this.physics, this.terrain);
    for (let step = 0; step < 60 * 40; step++) {
      test.tick(TICK);
      if (test.gone) return false;
      if (test.landed) return test.position.dist(target) < 40;
    }
    return false;
  }

  _tickCrates(delta) {
    for (const crate of this.crates.slice()) {
      crate.tick(delta);
      if (crate.landed && crate.expire_round < 0) crate.expire_round = this.round_number + CRATE_ROUNDS;
      if (crate.landed) crate.rounds_left = Math.max(0, crate.expire_round - this.round_number);
      if (crate.gone) { this._removeCrate(crate); continue; }
      for (const u of this.units) {
        if (u.alive && u.bodyCenter().dist(this._above(crate.position, 10)) < PICKUP_RADIUS + 10) {
          this._collect(crate, u);
          break;
        }
      }
    }
  }

  _removeCrate(c) {
    const i = this.crates.indexOf(c);
    if (i >= 0) this.crates.splice(i, 1);
  }

  // Every crate lives CRATE_ROUNDS rounds from landing; one nobody took disappears at round start.
  _expireCrates() {
    for (const c of this.crates.slice()) {
      if (c.gone || c.expire_round < 0 || this.round_number < c.expire_round) continue;
      this._floatText(this._above(c.position, 40), c.kind === 'warp' ? t('กล่องวาร์ปหายไป') : t('กล่องหายไป'), new Color(1, 0.85, 0.5));
      this._removeCrate(c);
    }
  }

  // Slot 0: the active unit's element power, once per unit per match. Using it ends the turn.
  _useSpecial() {
    if (!this.weaponAvailable(this.current_team, 'special')) return;
    const u = this.active_unit;
    u.special_used = true;
    const w = Weapons.getDef(Weapons.forElement('special', u.element));
    const team = u.team;
    this.sfx.play(w.special === 'bloom' ? 'heal' : 'zap');
    this._addFx(new Explosion(u.bodyCenter(), 90, w.color));
    this._floatText(this._above(u.bodyCenter(), 60), w.name, w.color);
    if (w.special === 'rally') { this.team_rally[team] = Weapons.SPECIAL_ROUNDS; this.rally_caster[team] = u.unit_id; }
    else if (w.special === 'curse') this.team_curse[1 - team] = Weapons.SPECIAL_ROUNDS;
    else if (w.special === 'bloom') {
      this.team_bloom[team] = Weapons.SPECIAL_ROUNDS;
      for (const v of this.units) if (v.alive && v.team === team) this._healText(v, v === u ? Weapons.BLOOM_SELF : Weapons.BLOOM_MATES);
    }
    this._refreshPowerMarks();
    u.charge = 0;
    this.controllers[this.current_team].endTurn();
    this.aim_guide.clear();
    this._beginSettling();
  }

  _healText(v, amount) {
    const healed = v.heal(amount);
    if (healed > 0) this._floatText(this._above(v.bodyCenter(), 30), `+${healed}`, new Color(0.5, 1.0, 0.55));
  }

  // Element power stage this round: 1 = the round it was used, 2 = the next one, 0 = not active.
  powerStage(roundsLeft) { return roundsLeft > 0 ? Weapons.SPECIAL_ROUNDS - roundsLeft + 1 : 0; }

  powerBonus(u) {
    let bonus = 0;
    const rally = this.powerStage(this.team_rally[u.team]);
    if (rally === 1 && u.unit_id !== this.rally_caster[u.team]) bonus += Weapons.RALLY_DMG[0];
    else if (rally === 2) bonus += Weapons.RALLY_DMG[1];
    const curse = this.powerStage(this.team_curse[u.team]);
    if (curse > 0) bonus -= Weapons.CURSE_DMG[curse - 1];
    return bonus;
  }

  _refreshPowerMarks() {
    for (const u of this.units) {
      u.power_bonus = this.powerBonus(u);
      u.bloom_next = this.powerStage(this.team_bloom[u.team]) === 1;
    }
  }

  _tickElementPowers() {
    for (let team = 0; team < 2; team++) {
      this.team_rally[team] = Math.max(0, this.team_rally[team] - 1);
      this.team_curse[team] = Math.max(0, this.team_curse[team] - 1);
      if (this.team_bloom[team] > 0) {
        this.team_bloom[team] -= 1;
        if (this.team_bloom[team] === Weapons.SPECIAL_ROUNDS - 1) {
          for (const v of this.units) if (v.alive && v.team === team) this._healText(v, Weapons.BLOOM_ALL);
        }
      }
    }
    this._refreshPowerMarks();
  }

  _collect(crate, unit) {
    this.sfx.play('pickup');
    this._removeCrate(crate);
    if (crate.kind === 'buff' || crate.kind === 'warp') {
      this._collectBuff(unit, crate.kind === 'warp' ? 'teleport' : '');
      return;
    }
    const id = AMMO_LOOT[this.rng.randi() % AMMO_LOOT.length];
    if (this.team_ammo[unit.team][id] !== undefined) this.team_ammo[unit.team][id] += 1;
    const text = t('+1 นัด เบอร์ %d %s', (Weapons.LIST.indexOf(id) + 1) % 10, Weapons.getDef(id).name);
    this._floatText(this._above(unit.bodyCenter(), 50), text, new Color(0.6, 1.0, 0.6));
  }

  // Buff crate: works at once. Shot buffs last until the end of the unit's turn.
  _collectBuff(unit, kind = '') {
    const rng = this.rng;
    if (kind === '') kind = BUFF_KINDS[rng.randi() % BUFF_KINDS.length];
    let text = '';
    switch (kind) {
      case 'hp': text = t('+%d HP', unit.heal(rng.randiRange(15, 40))); break;
      case 'dmg': { const pct = rng.randiRange(10, 50); unit.buffs.dmg = pct / 100; text = t('นัดถัดไปดาเมจ +%d%%', pct); break; }
      case 'double': unit.buffs.double = true; text = t('นัดถัดไปยิงซ้ำอัตโนมัติ'); break;
      case 'teleport': unit.buffs.teleport = true; text = t('นัดถัดไปเป็นกระสุนวาร์ป'); break;
      case 'poison': unit.buffs.poison = true; text = t('นัดถัดไปมีพิษ'); break;
      case 'barrier': unit.barrier = true; text = t('บาเรีย! กันดาเมจได้ 1 ครั้ง'); break;
    }
    if (unit === this.active_unit && this.phase !== Phase.AIMING) unit.buff_keep = true;
    this._floatText(this._above(unit.bodyCenter(), 50), text, new Color(1.0, 0.8, 0.35));
  }

  _onUnitFell(unit) {
    this.sfx.play('fall');
    const pos = new V3(unit.position.x, Math.max(unit.position.y, this.abyss_y + 60), unit.position.z);
    const msg = unit.fell_into_core ? t('%s ตกลงไปในแกนดาว!', unit.unit_name) : t('%s หายไปในอวกาศ!', unit.unit_name);
    this._floatText(pos, msg, new Color(1, 0.5, 0.5));
  }

  // A point `dist` above `pos` (along local up), for messages.
  _above(pos, dist) { return pos.add(this.physics.upAt(pos).mul(dist)); }

  _floatText(pos, text, color) { this._addFx(new FloatingText(pos, text, color)); }

  // --- Turns --------------------------------------------------------------------------

  aliveCount(team) { return this.units.filter((u) => u.alive && u.team === team).length; }

  _endTurn() {
    const u = this.active_unit;
    if (u) {
      u.is_active = false;
      u.charge = 0;
      u.rooted_turns = Math.max(0, u.rooted_turns - 1);
      this.time_used[u.unit_id] = this.turn_start_time - Math.max(this.turn_time_left, 0);
      if (u.buff_keep) u.buff_keep = false; else u.buffs = {};
    }
    if (!this._checkGameOver()) this._startTurn();
  }

  _checkGameOver() {
    const a = this.aliveCount(0), b = this.aliveCount(1);
    if (a === 0 || b === 0) {
      this.phase = Phase.GAME_OVER;
      this.winner = a === b ? -1 : (a > 0 ? 0 : 1);
      this.active_unit = null;
      if (this.log) this.log(`game over after ${this.turn_number} turns (${this.round_number} rounds), winner: ${this.winner}`);
      this.sfx.play(this.winner === this.local_team ? 'win' : 'lose');
      this.emit('game_over', this.winner);
      return true;
    }
    return false;
  }

  _used(u) { return this.time_used[u.unit_id] ?? TURN_TIME; }

  _startRound() {
    this.round_number++;
    const coinToss = this.round_number === 1;
    const queues = [[], []];
    for (const u of this.units) if (u.alive) queues[u.team].push(u);
    let first;
    if (coinToss) first = this.rng.randi() % 2;
    else {
      // Fastest unit of last round first; inside a team, faster units play earlier.
      for (let team = 0; team < 2; team++) {
        queues[team].sort((x, y) => (this._used(x) - this._used(y)) || (x.unit_id - y.unit_id));
      }
      const t0 = this._used(queues[0][0]), t1 = this._used(queues[1][0]);
      first = t0 < t1 ? 0 : (t1 < t0 ? 1 : this.rng.randi() % 2);
    }
    this.round_queue = [];
    let team = first;
    while (queues[0].length || queues[1].length) {
      if (queues[team].length) this.round_queue.push(queues[team].shift());
      team = 1 - team;
    }
    this.last_round_time = Object.assign({}, this.time_used);
    this.time_used = {};
    for (const u of this.units) { u.order_num = 0; u.order_done = false; }
    this.round_queue.forEach((u, i) => { u.order_num = i + 1; });
    this._tickElementPowers();
    this._expireCrates();
    if (this.round_number > 1) {
      this._dropCrate();
      if (STAGES[this.stage].warp_crates) this._dropCrate('warp');
    }
    this.round_event = null;
    if (this.rng.randf() < EVENT_CHANCE) {
      const kind = EVENT_KINDS[this.rng.randi() % EVENT_KINDS.length];
      let value = 0;
      while (value === 0) value = kind === 'time' ? this.rng.randiRange(-10, 10) : this.rng.randiRange(-4, 4) * 5;
      this.round_event = { kind, value };
    }
    if (this.log) this.log(`round ${this.round_number} first team ${first} order ${this.round_queue.map((u) => u.unit_name).join(',')} event ${JSON.stringify(this.round_event)}`);
    this.emit('round_started', this.round_number, first, coinToss);
  }

  _eventValue(kind) {
    return this.round_event && this.round_event.kind === kind ? Math.trunc(this.round_event.value) : 0;
  }

  _startTurn() {
    this.turn_number++;
    this.active_unit = null;
    while (this.active_unit === null) {
      while (!this.round_queue.length) this._startRound();
      const u = this.round_queue.shift();
      u.order_done = true;
      u.barrier = false; // a barrier covers until this unit's own next turn
      if (u.alive && u.skip_next) {
        // Double Stasis Net: this turn is lost, counted as the slowest possible.
        u.skip_next = false;
        u.rooted_turns = 0;
        this.time_used[u.unit_id] = TURN_TIME + 60;
        this._floatText(this._above(u.bodyCenter(), 46), t('ข้ามตา (ตาข่ายซ้อน)'), new Color(0.6, 0.85, 1.0));
        continue;
      }
      if (u.alive && u.poison_turns > 0) {
        u.poison_turns -= 1;
        u.takeDamage(POISON_DAMAGE);
        this._floatText(this._above(u.bodyCenter(), 30), t('พิษ -%d', POISON_DAMAGE), new Color(0.5, 1.0, 0.4));
        if (!u.alive && this._checkGameOver()) return;
      }
      if (u.alive) this.active_unit = u;
    }
    const u = this.active_unit;
    this.current_team = u.team;
    const wa = this.rng.randf() * TAU;
    this.physics.wind = new V3(dcos(wa), 0, FLAT ? 0 : dsin(wa)).mul(this.rng.randfRange(0, MAX_WIND));
    u.is_active = true;
    this.sfx.play('turn');
    u.tilt = u.groundTilt();
    if (u.rooted_turns === 0) u.pitch = this.clampPitch(u.pitch);
    if (!this.weaponAvailable(this.current_team, this.currentWeaponId())) this.team_weapon[this.current_team] = 0;
    this.shots_left = 0;
    this.volley = [];
    this.refire_timer = 0;
    this.camera.follow(u.bodyCenter(), u, true);
    this.turn_start_time = TURN_TIME + this._eventValue('time');
    this.turn_time_left = this.turn_start_time;
    this.command_queue = [];
    this.phase = Phase.AIMING;
    this.controllers[this.current_team].beginTurn(u);
    if (this.log) this.log(`turn ${this.turn_number} team ${this.current_team} ${u.unit_name} alive=${this.aliveCount(0)}/${this.aliveCount(1)}`);
    this.emit('turn_started', this.current_team, u);
  }

  upcomingUnits() { return this.round_queue.filter((u) => u.alive); }

  aimRange(weaponId = '') {
    if (weaponId === '') {
      weaponId = this.currentWeaponId();
      if (this.active_unit && this.active_unit.buffs.teleport) weaponId = 'teleport';
    }
    return Weapons.getDef(weaponId).elev ?? new V(-70, 90);
  }

  // The weapon's pitch range measured from the ground ahead, in degrees above level:
  // on a slope rising 20 degrees ahead, 0-45 becomes 20-65.
  levelRange(weaponId = '') {
    const r = this.aimRange(weaponId);
    const tl = this.active_unit ? this.active_unit.tilt : 0;
    return new V(Math.max(r.x + tl, -70), Math.min(r.y + tl, 90));
  }

  clampPitch(pitch, weaponId = '') {
    const r = this.levelRange(weaponId);
    return clamp(pitch, r.x, r.y);
  }

  teamName(team) {
    if (this.net) return team === this.local_team ? t('คุณ') : t('อีกฝ่าย');
    return t(TEAM_NAMES[team]);
  }

  eventText() {
    const e = this.round_event;
    if (!e) return '';
    const v = Math.abs(this._eventValue(e.kind));
    switch (e.kind) {
      case 'dmg': return t(e.value > 0 ? 'รอบนี้อาวุธแรงขึ้น %d%%' : 'รอบนี้อาวุธเบาลง %d%%', v);
      case 'time': return t(e.value > 0 ? 'รอบนี้เวลาต่อตาเพิ่มขึ้น %d วินาที' : 'รอบนี้เวลาต่อตาลดลง %d วินาที', v);
      case 'blast': return t(e.value > 0 ? 'รอบนี้วงระเบิดกว้างขึ้น %d%%' : 'รอบนี้วงระเบิดแคบลง %d%%', v);
    }
    return '';
  }
}
