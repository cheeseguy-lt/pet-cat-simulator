let mashaAIX = 0;
let mashaAIY = 0;
let mashaY = 200;
let mashaX = 200;
let masha;
let time1 = 0;
let randomcolour1;
let randomcolour2;
let randomcolour3;
let mashapet = 0;
let time3 = 0;

async function setup() {
  createCanvas(400, 400);
  startTime = millis();
  randomcolour1 = random(255);
  randomcolour3 = random(255);
  randomcolour2 = random(255);
  masha = await loadImage("assets/costume1.png");
  mashaAIX = random(1);
  mashaAIY = random(1);
}

function draw() {
  background(randomcolour1, randomcolour2, randomcolour3);
  if (millis() > time1) {
    time1 += 1;
    randomcolour1 += 0.5;
    randomcolour2 += 0.5;
    randomcolour3 += 0.5;
  }
  if (randomcolour1 > 255) {
    randomcolour1 = 0;
  }
  if (randomcolour2 > 255) {
    randomcolour2 = 0;
  }
  if (randomcolour3 > 255) {
    randomcolour3 = 0;
  }
  if (mashaAIX < 0.5) {
    mashaAIX = random(1);
    mashaX -= 1;
  } else if (mashaAIX > 0) {
    mashaX += 1;
    mashaAIX = random(1);
  }
  if (mashaAIY < 0.5) {
    mashaAIY = random(1);
    mashaY -= 1;
  } else if (mashaAIY > 0) {
    mashaY += 1;
    mashaAIY = random(1);
  }
  image(masha, mashaX, mashaY, 75, 100);
  if (mashaX < 0) {
    mashaX = 325;
  }
  if (mashaY < 0) {
    mashaY = 300;
  }
  if (mashaX > 325) {
    mashaX = 0;
  }
  if (mashaY > 300) {
    mashaY = 0;
  }
  if (mouseIsPressed && mouseX > mashaX && mouseX < mashaX + 75 && mouseY > mashaY && mouseY < mashaY + 100 && millis() > time3) {
    mashapet += 1;
    time3 = millis() + 500;
}
    text('pets:' + mashapet, 50, 50);
  text('pet cat simulator', 100, 100);
  text('credits to Elijus Simkus', 270, 390);
}