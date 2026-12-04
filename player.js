// Creation of the Character class
export default class Character {
  // Properties
  xPos;
  yPos;
  width;
  height;

  // Constructor
  constructor(x, y, width, height) {
    this.xPos = x;
    this.yPos = y;
    this.width = width;
    this.height = height;
  }
  // Methods
  draw() {
    push();
    translate(this.xPos, this.yPos);
    scale(this.width / 300, this.height / 300);

    // Position the emoji in collision box:
    let x = 50;
    let y = 10;

    //Head
    fill(255, 224, 138);
    circle(x + 100, y + 140, 300);

    //Eyes 1
    fill(232, 185, 95);
    circle(x + 150, y + 100, 80);
    circle(x + 40, y + 100, 80);

    //Eyes 2
    fill(255, 255, 255);
    circle(x + 170, y + 100, 40);
    circle(x + 20, y + 100, 40);

    //Pupils
    fill(0, 0, 0);
    circle(x + 175, y + 109, 20);
    circle(x + 25, y + 98, 20);

    //Mouth
    fill(201, 79, 66);
    push();
    translate(x + 100, y + 205);
    rotate(PI / 45);

    arc(0, 0, 90, 50, 0, PI + QUARTER_PI, CHORD);

    pop(); // Restore the mouth transformation
    pop(); // Restore the character transformation
  }
}
