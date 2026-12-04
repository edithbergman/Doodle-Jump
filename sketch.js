import Platform from "./platform.js"; // import the class Platform from platform.js

function setup() {
  createCanvas(600, 600);

  //Here is our ground:
  ground = new Platform(0, 540, 600, 60, color(42, 166, 145));
}
//Create variable for ground.
let ground;

function draw() {
  background(220);
  ground.draw();
}
