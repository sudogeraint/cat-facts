let url = "https://catfact.ninja/fact";
let data;
let uma;

async function setup() {
    createCanvas(1200, 1200);

    data = await loadJSON(url);
    print(data);

    uma = {
        image: await loadImage("assets/uma_furman.png"),
        x: 100,
        y: 150,
        width: 100,
        height: 100,
        xSpeed: 5,
        ySpeed: 5
    }
}

function draw() {
    background("pink");

    image(uma.image, uma.x, uma.y, uma.width, uma.height);

    uma.x += uma.xSpeed;
    uma.y += uma.ySpeed;

    if(uma.x >= width - uma.width || uma.x <= 0) {
        uma.xSpeed = -uma.xSpeed;
    }

    if(uma.y >= height - uma.height || uma.y <= 0) {
        uma.ySpeed = - uma.ySpeed;
    }

    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    textSize(12);
    textWeight(600);
    fill("green");
    text(data.fact, width /2, height /2, width * 0.8);
}

async function mousePressed() {
    data = await loadJSON(url);
}
