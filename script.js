// Funciones de personalización corregidas
function setHair(type) {
    document.getElementById("hair").src = "alpaca/hair/" + type + ".png";
}

function setEyes(type) {
    document.getElementById("eyes").src = "alpaca/eyes/" + type + ".png";
}

function setMouth(type) {
    document.getElementById("mouth").src = "alpaca/mouth/" + type + ".png";
}

function setNeck(type) {
    document.getElementById("neck").src = "alpaca/neck/" + type + ".png";
}

function setEars(type) {
    document.getElementById("ears").src = "alpaca/ears/" + type + ".png";
}

function setBg(type) {
    document.getElementById("bg").src = "alpaca/backgrounds/" + type + ".png";
}

// Lógica de Randomize arreglada
function randomize() {
    const hairs = ["default", "bang", "curls", "elegant", "quiff"];
    const eyes = ["default", "angry", "naughty", "panda", "smart"];
    const mouths = ["default", "astonished", "eating", "laugh", "tongue"];

    const randomHair = hairs[Math.floor(Math.random() * hairs.length)];
    const randomEyes = eyes[Math.floor(Math.random() * eyes.length)];
    const randomMouth = mouths[Math.floor(Math.random() * mouths.length)];
    
    setHair(randomHair);
    setEyes(randomEyes);
    setMouth(randomMouth);
}