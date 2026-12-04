import Platform from "./platform.js"; // import the class Platform from platform.js

function setup() {
  createCanvas(600, 600);

  //Here is our ground:
  ground = new Platform(0, 540, 600, 60, color(42, 166, 145));

  //Normal platforms:
  for (let i = 0; i < 3; i++) {
    platforms.push(
      new Platform(random(0, 500), 440 - i * 180, 100, 20, color(110, 150, 65))
    );
  }

  // Moving platforms:
  platforms.push(
    new Platform(200, 170, 100, 20, color(190, 140, 70), "moving", 2)
  );

  platforms.push(
    new Platform(150, 350, 100, 20, color(190, 140, 70), "moving", 3)
  );

  // Breaking platform:
  platforms.push(new Platform(250, 2, 100, 20, color(150, 85, 85), "breaking"));
}

//Create variable for ground.
let ground;
//An array for the platforms:
let platforms = [];

function draw() {
  background(220);
  ground.draw();

  //The loop (draws all the platforms in the array):
  for (const platform of platforms) {
    platform.move();
    platform.draw();
  }
}
