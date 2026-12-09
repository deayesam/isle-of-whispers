import * as THREE from 'three';
import { createPlayerVisual } from './ragdoll.js';

export class PlayerController {
  constructor(scene,camera,dom,world) {
    this.scene=scene; this.camera=camera; this.dom=dom; this.world=world;
    this.position=new THREE.Vector3(0,1,4); this.velocity=new THREE.Vector3();
    this.stamina=1; this.grounded=true; this.gliding=false; this.swimming=false;
    this.keys={}; this.touch={}; this.yaw=0; this.jumpQueued=false;
    this.visual=createPlayerVisual(); scene.add(this.visual.root);
    this.bindInput();
  }
  bindInput() {
    addEventListener('keydown',e=>{this.keys[e.code]=true; if(e.code==='Space')this.jumpQueued=true;});
    addEventListener('keyup',e=>this.keys[e.code]=false);
    this.dom.addEventListener('pointerdown',e=>{this.pointer={x:e.clientX,y:e.clientY};});
    this.dom.addEventListener('pointermove',e=>{
      if(!this.pointer || e.pointerType==='touch') return;
      this.yaw -= (e.clientX-this.pointer.x)*.004; this.pointer={x:e.clientX,y:e.clientY};
    });
    this.dom.addEventListener('pointerup',()=>this.pointer=null);
    document.querySelectorAll('[data-move]').forEach(b=>{
      const key=b.dataset.move;
      b.addEventListener('pointerdown',e=>{e.preventDefault();this.touch[key]=true;});
      ['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,()=>this.touch[key]=false));
    });
    document.querySelectorAll('[data-action]').forEach(b=>{
      b.addEventListener('pointerdown',e=>{e.preventDefault(); const a=b.dataset.action;
        if(a==='jump')this.jumpQueued=true;
        if(a==='glide')this.gliding=!this.gliding;
        if(a==='interact')this.interactQueued=true;
      });
    });
  }
  update(dt) {
    const forward=Number(this.keys.KeyW||this.keys.ArrowUp||this.touch.forward)-Number(this.keys.KeyS||this.keys.ArrowDown||this.touch.back);
    const side=Number(this.keys.KeyD||this.keys.ArrowRight||this.touch.right)-Number(this.keys.KeyA||this.keys.ArrowLeft||this.touch.left);
    const direction=new THREE.Vector3(side,0,-forward);
    if(direction.lengthSq()>0) direction.normalize().applyAxisAngle(new THREE.Vector3(0,1,0),this.yaw);
    const moving=direction.lengthSq()>.01;
    const sprint=this.keys.ShiftLeft && this.stamina>.05;
    const speed=sprint?8:5;
    this.velocity.x=THREE.MathUtils.damp(this.velocity.x,direction.x*speed,10,dt);
    this.velocity.z=THREE.MathUtils.damp(this.velocity.z,direction.z*speed,10,dt);
    if(sprint&&moving)this.stamina=Math.max(0,this.stamina-dt*.22); else this.stamina=Math.min(1,this.stamina+dt*.12);
    if(this.jumpQueued&&this.grounded){this.velocity.y=7.5;this.grounded=false;}
    this.jumpQueued=false;
    this.velocity.y-=18*dt;
    this.position.addScaledVector(this.velocity,dt);
    if(this.position.y<1){this.position.y=1;this.velocity.y=0;this.grounded=true;this.gliding=false;}
    if(this.gliding&&!this.grounded&&this.velocity.y<0)this.velocity.y=Math.max(this.velocity.y,-2.2);
    // Keep the player from walking too far below the ocean surface.
    if(this.position.y<-.7){this.swimming=true;this.velocity.y=Math.max(this.velocity.y,-1.5);} else this.swimming=false;
    this.visual.root.position.copy(this.position);
    if(moving)this.visual.root.rotation.y=Math.atan2(direction.x,direction.z);
    this.visual.update(dt,moving,this.grounded,this.gliding);
    const target=new THREE.Vector3(this.position.x, this.position.y+7, this.position.z+11).applyAxisAngle(new THREE.Vector3(0,1,0),this.yaw);
    this.camera.position.lerp(target,1-Math.exp(-5*dt));
    this.camera.lookAt(this.position.x,this.position.y+1,this.position.z);
  }
  get interactQueuedNow(){const q=!!this.interactQueued;this.interactQueued=false;return q;}
}