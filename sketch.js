function setup() {
  createCanvas(800, 800);
}

let olhoX;
let olhoY;

function draw() {
  background("#000000");

  // Rosto
  fill("#78CCF7");
  circle(400, 400, 600);

  // Olhos (Branco)
  fill("white");
  circle(300, 300, 100); // Olho esquerdo
  circle(500, 300, 100); // Olho direito

  // Sobrancelhas
  stroke(0); 
  strokeWeight(3);
  line(260, 230, 340, 230); // Esquerda
  line(460, 230, 540, 230); // Direita
  noStroke();

  // Nariz (Centralizado)
  fill("#9DD8F1");
  triangle(400, 380, 370, 450, 430, 450);

  // Boca (Centralizada embaixo)
  fill("rgb(133,166,221)");
  rect(350, 550, 100, 10, 5); 

  // Lógica das Pupilas (seguindo o mouse dentro dos olhos)
  olhoX = map(mouseX, 0, width, 285, 315);
  olhoY = map(mouseY, 0, height, 285, 315);

  fill(0);
  circle(olhoX, olhoY, 30); // Pupila esquerda
  circle(olhoX + 200, olhoY, 30); // Pupila direita (offset de 200px)

  if (mouseIsPressed) {
    console.log(mouseX, mouseY);
  }
}
