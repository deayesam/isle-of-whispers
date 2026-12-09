import * as THREE from 'three';
export class InteractionSystem {
  constructor(scene,player,world,quests){this.scene=scene;this.player=player;this.world=world;this.quests=quests;this.objects=[];this.createBeacons();}
  createBeacons(){
    const beaconIsles=this.world.islands.filter(i=>i.beacon);
    beaconIsles.forEach((isle,index)=>{
      const group=new THREE.Group();group.position.set(isle.x,isle.id==='peaks'?2:1,isle.z);
      const stone=new THREE.Mesh(new THREE.CylinderGeometry(.7,.95,2,6),new THREE.MeshStandardMaterial({color:'#817b91',flatShading:true}));
      const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(.55),new THREE.MeshStandardMaterial({color:'#a7e8df',emissive:'#235b5a',emissiveIntensity:.4}));
      crystal.position.y=1.5;group.add(stone,crystal);this.scene.add(group);
      this.objects.push({group,isle,crystal,active:false});
    });
    // A few collectible wind feathers around the starter island.
    for(let i=0;i<5;i++){
      const feather=new THREE.Mesh(new THREE.SphereGeometry(.22,6,5),new THREE.MeshStandardMaterial({color:'#fff0a6',emissive:'#8b6820'}));
      feather.position.set(Math.sin(i*4)*8,1,Math.cos(i*4)*8);this.scene.add(feather);
      this.objects.push({group:feather,feather:true,active:false});
    }
  }
  update(){
    const p=this.player.position;
    for(const obj of this.objects){
      if(obj.active)continue;
      const dx=p.x-obj.group.position.x,dz=p.z-obj.group.position.z;
      const dist=Math.hypot(dx,dz);
      if(obj.feather && dist<1.5){obj.active=true;obj.group.visible=false;this.quests.feathers++;continue;}
      if(obj.isle && dist<3){
        document.querySelector('#hint').textContent='A wind beacon hums softly. Press E or ACT to awaken it.';
        if((this.player.keys.KeyE||this.player.interactQueuedNow)&&!obj.active){
          obj.active=true;obj.crystal.material.emissive.set('#55ffbd');obj.crystal.material.emissiveIntensity=1.8;
          obj.isle.beaconActive=true;this.quests.activateBeacon(obj.isle.id);
          document.querySelector('#hint').textContent='The wind remembers. A beacon has awakened!';
        }
      }
    }
  }
}