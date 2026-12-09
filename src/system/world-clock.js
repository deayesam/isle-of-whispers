import * as THREE from 'three';
export class WorldClock {
  constructor(scene,sun,sky){this.scene=scene;this.sun=sun;this.sky=sky;this.time=0.25;this.weatherTimer=0;this.weather='Clear';this.weatherLabel='Clear skies';}
  update(dt){
    this.time=(this.time+dt*.003)%1;
    const angle=this.time*Math.PI*2;
    this.sun.position.set(Math.cos(angle)*60,Math.sin(angle)*65,25);
    this.sun.intensity=THREE.MathUtils.clamp(Math.sin(angle)*1.8+.35,.18,2.1);
    const night=THREE.MathUtils.clamp((.15-Math.sin(angle))*.8,0,.75);
    this.scene.background=new THREE.Color('#9bd5d0').lerp(new THREE.Color('#202e55'),night);
    this.scene.fog.color.copy(this.scene.background);
    this.weatherTimer+=dt;
    if(this.weatherTimer>95){this.weatherTimer=0;this.weather=['Clear','Breezy','Misty'][Math.floor(Math.random()*3)];}
    this.weatherLabel=this.weather==='Breezy'?'Breezy':this.weather==='Misty'?'Soft island mist':'Clear skies';
  }
}