import * as THREE from 'three';
export class Raft {
  constructor(scene,player){
    this.player=player; this.group=new THREE.Group(); scene.add(this.group);
    const wood=new THREE.MeshStandardMaterial({color:'#9a7049',flatShading:true});
    for(let i=0;i<4;i++){const plank=new THREE.Mesh(new THREE.BoxGeometry(2.6,.18,.38),wood);plank.position.z=(i-1.5)*.42;plank.castShadow=true;this.group.add(plank);}
    this.group.visible=false; this.active=false; this.speed=0;
  }
  mount(){this.active=!this.active;this.group.visible=this.active;}
  update(dt){
    if(!this.active)return;
    this.group.position.set(this.player.position.x,this.player.position.y-.7,this.player.position.z);
    this.group.rotation.y=this.player.yaw;
    this.group.position.y+=Math.sin(performance.now()*.0018)*.06;
  }
}