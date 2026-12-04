//Creation of platform class: with fundamental properties:
export default class Platform {
  xPos;
  yPos;
  width;
  height;
  platformColor;
  type;
  speed;
  isBroken;

  //Constructor:
  constructor(x, y, width, height, platformColor, type = "normal", speed = 0) {
    this.xPos = x;
    this.yPos = y;
    this.width = width;
    this.height = height;
    this.platformColor = platformColor;
    this.type = type;
    this.speed = speed;
    this.isBroken = false;
    //constructor automatically runs when a new object is created from the class.
    // The constructor receives and stores the values for each new object created from the class.
  }

  //Methods: Must be called to be used.
  draw() {
    if (!this.isBroken) {
      fill(this.platformColor);
      rect(this.xPos, this.yPos, this.width, this.height);
    }
  }

  move() {
    if (this.type === "moving") {
      this.xPos += this.speed;

      if (this.xPos <= 0 || this.xPos + this.width >= width) {
        this.speed = -this.speed;
      }
    }
  }
  breakPlatform() {
    if (this.type === "breaking") {
      this.isBroken = true;
    }
  }
}
