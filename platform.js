//Creation of platform class: with 4 fundamental properties: xPos, yPos, width, height.
export default class Platform {
  xPos;
  yPos;
  width;
  height;
  platformColor;

  constructor(x, y, width, height, platformColor) {
    this.xPos = x;
    this.yPos = y;
    this.width = width;
    this.height = height;
    this.platformColor = platformColor;
    //constructor automatically runs when a new object is created from the class.
    // The constructor receives and stores the values for each new object created from the class.
  }

  //draw method: draws the platform on the canvas, must be called in the draw function in sketch.js to be executed.
  draw() {
    fill(this.platformColor);
    rect(this.xPos, this.yPos, this.width, this.height);
    //To be able to draw DIFFERENT platforms.
  }
}
