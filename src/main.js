import * as THREE from 'three';
import './style.css';
import { createWorld } from './world/world.js';
import { PlayerController } from './player/controller.js';
import { Raft } from './systems/raft.js';
import { ExplorationMap } from './systems/map.js';
import { WorldClock } from './systems/world-clock.js';
import { InteractionSystem } from './systems/interactions.js';
import { QuestSystem } from './systems/quests.js';

const mount = document.querySelector('#game');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#9bd5d0');
scene.fog = new THREE.Fog('#9bd5d0', 45, 180);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 400);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
renderer.domElement.className = 'webgl';
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
mount.appendChild(renderer.domElement);

const world = createWorld(scene);
const player = new PlayerController(scene, camera, renderer.domElement, world);
const raft = new Raft(scene, player);
const map = new ExplorationMap(world.islands, document.querySelector('#mapCanvas'));
const clock = new WorldClock(scene, world.sun, world.sky);
const quests = new QuestSystem();
const interactions = new InteractionSystem(scene, player, world, quests);

document.querySelector('#mapButton').onclick = () => document.querySelector('#mapPanel').classList.toggle('hidden');
document.querySelector('#closeMap').onclick = () => document.querySelector('#mapPanel').classList.add('hidden');

const clockTimer = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clockTimer.getDelta(), 0.04);
  player.update(dt);
  raft.update(dt);
  interactions.update(dt);
  clock.update(dt);
  map.update(player.position);
  document.querySelector('#staminaFill').style.width = `${player.stamina * 100}%`;
  document.querySelector('#feathers').textContent = quests.feathers;
  document.querySelector('#weather').textContent = clock.weatherLabel;
  renderer.render(scene, camera);
}
animate();

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

if (import.meta.env.DEV) console.info('Isle of Whispers ready. Explore gently.');
