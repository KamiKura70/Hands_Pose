class Particle {
  constructor(x, y) {
    this.position = createVector(x, y);
    this.acceleration = createVector(0, 0);
    this.velocity = p5.Vector.random2D();
    this.lifespan = 255.0;
    this.size = random(4, 10);
  }

  run() {
    this.update();
    this.show();
  }

  applyForce(force) {
    this.acceleration.add(force);
  }

  update() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.lifespan -= 8;
    this.acceleration.mult(0);
  }

  show() {
    noStroke();
    fill(180, 80, 255, this.lifespan); // morado
    ellipse(this.position.x, this.position.y, this.size);
  }

  isDead() {
    return this.lifespan < 0.0;
  }
}
