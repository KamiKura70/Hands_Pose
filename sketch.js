let video;
let handPose;
let connections;
let hands = [];
let emitters = [];

function preload() {
  handPose = ml5.handPose();
}

function mousePressed() {
  console.log(hands);
}

function gotHands(results) {
  hands = results;
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  video = createCapture(VIDEO);
  video.size(width, height);
  video.hide();

  handPose.detectStart(video, gotHands);

  emitters = [];
  for (let i = 0; i < 21 * 2; i++) {
    emitters.push(new Emitter(width / 2, height / 2));
  }

  background(0);
}

function draw() {
  clear();
  push();
  translate(width, 0);
  scale(-1, 1);
  image(video, 0, 0, width, height);
  pop();

  background(0);
  blendMode(ADD);

  if (hands.length > 0) {
    let counter = 0;

    for (let hand of hands) {
      for (let i = 0; i < hand.keypoints.length; i++) {
        let keypoint = hand.keypoints[i];
        let emitter = emitters[counter];
        let x = map(keypoint.x, 0, video.width, width, 0);
        let y = map(keypoint.y, 0, video.height, 0, height);

        emitter.origin.x = x;
        emitter.origin.y = y;

        emitter.addParticle();
      }
    }
  }

  for (let emitter of emitters) {
    emitter.run();
  }
}
