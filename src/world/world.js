import * as THREE from 'three';

const islandData = [
  { id:'starter', name:'Sunlit Meadow', x:0, z:0, radius:19, color:'#83c978', beacon:false, trees:8 },
  { id:'woods', name:'Whispering Woods', x:-43, z:-12, radius:17, color:'#4e9b70', beacon:true, trees:23 },
  { id:'peaks', name:'Craggy Peaks', x:40, z:-25, radius:17, color:'#b5a88e', beacon:true, trees:4 },
  { id:'atoll', name:'Tidepool Atoll', x:-28, z:43, radius:16, color:'#e6c77e', beacon:true, trees:3 },
  { id:'sanctum', name:'Starlight Sanctum', x:35, z:43, radius:18, color:'#a99bd8', beacon:true, trees:7 }
];

function material(color, roughness=1) { return new THREE.MeshStandardMaterial({ color, roughness, flatShading:true }); }
function makeTree(x,z,scale=1, color='#39845c') {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.22*scale,.35*scale,2*scale,5), material('#916744'));
  trunk.position.y=scale;
  const crown = new THREE.Mesh(new THREE.ConeGeometry(1.25*scale,2.5*scale,6), material(color));
  crown.position.y=2.65*scale;
  group.add(trunk,crown); group.position.set(x,0,z); group.castShadow=true;
  return group;
}
function makeIsland(data) {
  const group = new THREE.Group(); group.position.set(data.x,0,data.z);
  const sand = new THREE.Mesh(new THREE.CylinderGeometry(data.radius,data.radius*1.12,2.2,12), material('#d9c18a'));
  sand.position.y=-.9; sand.receiveShadow=true; group.add(sand);
  const grass = new THREE.Mesh(new THREE.CylinderGeometry(data.radius*.91,data.radius*.98,.65,12), material(data.color));
  grass.position.y=.12; grass.receiveShadow=true; group.add(grass);
  for(let i=0;i<data.trees;i++) {
    const a=(i/data.trees)*Math.PI*2 + .4, r=data.radius*(.35 + (i%3)*.13);
    group.add(makeTree(Math.cos(a)*r,Math.sin(a)*r,.7+(i%4)*.12, data.id==='woods'?'#327c58':'#39845c'));
  }
  for(let i=0;i<5;i++) {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(.55+(i%2)*.35,0),material(data.id==='peaks'?'#8f8b85':'#aaa18c'));
    rock.position.set(Math.sin(i*8)*data.radius*.55,.4,Math.cos(i*8)*data.radius*.55);
    rock.scale.y=.7; group.add(rock);
  }
  return group;
}
export function createWorld(scene) {
  scene.add(new THREE.HemisphereLight('#d8f5ff','#6a8863',2.0));
  const sun = new THREE.DirectionalLight('#fff0c2',2.2);
  sun.position.set(-35,55,25); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024);
  sun.shadow.camera.left=-100; sun.shadow.camera.right=100; sun.shadow.camera.top=100; sun.shadow.camera.bottom=-100;
  scene.add(sun);
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(500,500,32,32), new THREE.MeshStandardMaterial({color:'#5faeb5',roughness:.35,metalness:.05}));
  ocean.rotation.x=-Math.PI/2; ocean.position.y=-2.15; scene.add(ocean);
  const islands=[];
  for(const data of islandData) {
    const group=makeIsland(data); scene.add(group);
    islands.push({...data, group, discovered:data.id==='starter', beaconActive:false});
  }
  // A welcoming starting marker.
  const marker = new THREE.Mesh(new THREE.TorusGeometry(1.1,.12,6,16),material('#f8e7a0'));
  marker.rotation.x=Math.PI/2; marker.position.set(0,1.1,0); scene.add(marker);
  return { islands, sun, sky:scene, marker };
}