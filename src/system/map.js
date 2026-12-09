export class ExplorationMap {
  constructor(islands,canvas){this.islands=islands;this.canvas=canvas;this.ctx=canvas.getContext('2d');}
  update(playerPosition){
    for(const island of this.islands){
      const dx=playerPosition.x-island.x, dz=playerPosition.z-island.z;
      if(Math.hypot(dx,dz)<island.radius+5)island.discovered=true;
    }
    this.draw(playerPosition);
  }
  draw(player){
    const c=this.ctx,w=this.canvas.width,h=this.canvas.height;
    c.clearRect(0,0,w,h);c.fillStyle='#8fc9c2';c.fillRect(0,0,w,h);
    c.strokeStyle='#d5eee0';c.globalAlpha=.25;
    for(let x=0;x<w;x+=24){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}
    for(let y=0;y<h;y+=24){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
    c.globalAlpha=1;
    const scale=2.65, ox=w/2, oy=h/2;
    for(const island of this.islands){
      if(!island.discovered)continue;
      const x=ox+island.x*scale*.72,y=oy+island.z*scale*.72,r=island.radius*scale*.72;
      c.beginPath();c.ellipse(x,y,r,r*.72,0,0,Math.PI*2);c.fillStyle=island.color;c.fill();
      c.strokeStyle='#fff1c4';c.lineWidth=2;c.stroke();
      c.fillStyle='#284e4b';c.font='bold 10px system-ui';c.textAlign='center';
      c.fillText(island.name,x,y+3);
    }
    c.beginPath();c.arc(ox+player.x*scale*.72,oy+player.z*scale*.72,5,0,Math.PI*2);
    c.fillStyle='#f36f59';c.fill();c.strokeStyle='white';c.lineWidth=2;c.stroke();
  }
}