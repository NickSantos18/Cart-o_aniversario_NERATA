const canvas = document.createElement('canvas');
document.body.appendChild(canvas);
canvas.id = "fireworksCanvas";
canvas.style.position = 'fixed';
canvas.style.top = 0;
canvas.style.left = 0;
canvas.style.width = '100%';
canvas.style.height = '100%';
canvas.style.zIndex = -2;
canvas.style.pointerEvents = 'none';

const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// ==== Estrelas de fundo ====
const stars = [];
const STAR_COUNT = 100;
for(let i=0; i<STAR_COUNT; i++){
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random()*2 + 1,
    speed: Math.random()*0.05 + 0.01
  });
};

class Particle {
  constructor(x, y, color, dx, dy) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.dx = dx;
    this.dy = dy;
    this.alpha = 1;
    this.size = Math.random() * 3 + 2;
  }
  update() {
    this.x += this.dx;
    this.y += this.dy;
    this.dy += 0.02; // gravidade suave
    this.alpha -= 0.02;
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
    ctx.fill();
    ctx.restore();
  }
}

class Firework {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + 20;
    this.targetY = Math.random() * canvas.height * 0.5 + canvas.height * 0.2;
    this.color = `hsl(${Math.random()*360},100%,60%)`;
    this.speed = - (4 + Math.random()*2);
    this.particles = [];
    this.exploded = false;
  }
  update() {
    if (!this.exploded) {
      this.y += this.speed;
      if (this.y <= this.targetY) {
        this.explode();
        this.exploded = true;
      }
    }
    this.particles.forEach((p,i)=>{
      p.update();
      if (p.alpha <= 0) this.particles.splice(i,1);
    });
  }
  explode() {
    const count = 50 + Math.random()*30;
    for(let i=0;i<count;i++){
      const angle = Math.random()*Math.PI*2;
      const speed = Math.random()*5 + 2;
      const dx = Math.cos(angle)*speed;
      const dy = Math.sin(angle)*speed;
      this.particles.push(new Particle(this.x,this.y,this.color,dx,dy));
    }
  }
  draw() {
    if(!this.exploded){
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x,this.y,5,0,Math.PI*2);
      ctx.fill();
    }
    this.particles.forEach(p=>p.draw());
  }
}

const fireworks = [];

function animate(){
  requestAnimationFrame(animate);

  // Fundo com rastro leve
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.fillRect(0,0,canvas.width,canvas.height);

  // Atualiza e desenha estrelas
  stars.forEach(star=>{
    star.y -= star.speed;
    if(star.y < 0) star.y = canvas.height;
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI*2);
    ctx.fill();
  });

  // Adiciona novos fogos
  if(Math.random()<0.05){
    fireworks.push(new Firework());
  }

  // Atualiza e desenha fogos
  fireworks.forEach((f,i)=>{
    f.update();
    f.draw();
    if(f.exploded && f.particles.length===0) fireworks.splice(i,1);
  });
}

animate();
