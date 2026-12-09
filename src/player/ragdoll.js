import * as THREE from 'three';

// Lightweight procedural body response. This is deliberately not a full rigid-body ragdoll.
export function createPlayerVisual() {
  const root=new THREE.Group();
  const bodyMat=new THREE.MeshStandardMaterial({color:'#e8a86d',flatShading:true});
  const shirtMat=new THREE.MeshStandardMaterial({color:'#e9dfad',flatShading:true});
  const legs=[];
  const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.65,3,6),shirtMat); torso.position.y=1.15; torso.castShadow=true;
  const head=new THREE.Mesh(new THREE.IcosahedronGeometry(.34,1),bodyMat); head.position.y=1.9; head.castShadow=true;
  const nose=new THREE.Mesh(new THREE.ConeGeometry(.11,.24,5),bodyMat); nose.rotation.x=Math.PI/2; nose.position.set(0,1.88,-.31);
  root.add(torso,head,nose);
  for(let i=0;i<2;i++){
    const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.48,2,5),new THREE.MeshStandardMaterial({color:'#536b7a',flatShading:true}));
    leg.position.set(i===0?-.19:.19,.43,0); root.add(leg); legs.push(leg);
  }
  const arms=[];
  for(let i=0;i<2;i++){
    const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.105,.43,2,5),bodyMat);
    arm.position.set(i===0?-.43:.43,1.25,0); root.add(arm); arms.push(arm);
  }
  let t=0;
  return {root,update(dt,moving,grounded,gliding){
    t+=dt* (moving?10:3);
    const bounce=moving&&grounded?Math.abs(Math.sin(t))*.09:0;
    torso.position.y=1.15+bounce; torso.rotation.z=gliding?-.18:Math.sin(t)*.035;
    legs[0].rotation.x=moving?Math.sin(t)*.65:0; legs[1].rotation.x=moving?Math.sin(t+Math.PI)*.65:0;
    arms[0].rotation.x=gliding?-.9:(moving?Math.sin(t+Math.PI)*.45:0);
    arms[1].rotation.x=gliding?-.9:(moving?Math.sin(t)*.45:0);
    head.rotation.z=Math.sin(t*.5)*.025;
  }};
}