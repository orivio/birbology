const noise_slider = document.getElementById("noise_mod");
const mod_dec = document.getElementById("modified_decibel");
const noise_bar = document.getElementById("modifiable_noise")
const n_comp = document.getElementById("noise_comparison")

noise_slider.addEventListener("input", () => {
    const db = noise_slider.value/2;
    mod_dec.textContent = db*2 + " db"
    noise_bar.style.width = (db/225)*100*2 + "%";
    temp = db*2
    switch (true){
        case (temp > 0 && temp <= 10):
            n_comp.textContent = "Quiet breathing.";
            break;
        case (temp > 10 && temp <=25):
            n_comp.textContent = "A somewhat distant whisper, or a ticking watch.";
            break;
        case (temp > 25 && temp <= 50):
            n_comp.textContent = "Light wind in the leaves, or background noise in a quiet library.";
            break;
        case (temp > 50 && temp <= 70):
            n_comp.textContent = "A normal conversation between two people.";
            break;
        case (temp > 70 && temp <= 80):
            n_comp.textContent = "Traffic in the city, or a whistling kettle.";
            break;
        case (temp > 80 && temp <= 90):
            n_comp.textContent = "Now we're getting louder. A hair dryer, maybe even a small lawnmower.";
            break;
        case (temp > 90 && temp <= 110):
            n_comp.textContent = "After a while, these cause serious hearing damage. An approaching subway, or a motorcycle.";
            break;
        case (temp > 110 && temp <= 135):
            n_comp.textContent = "Really loud. Nearby thunder, or a loud concert. I'm ngl I wish I had better examples lol.";
            break;
        case (temp > 135 && temp <= 150):
            n_comp.textContent = "You REALLY should get some hearing protection. A closeby jet engine, or a loud train horn.";
            break;
        case (temp > 150 && temp < 194):
            n_comp.textContent = "Close to the upper limit of sound on Earth. A rocket launch, when you're right next to it.";
            break;
        case (temp >= 194):
            n_comp.textContent = "The atmospheric sound limit. Sound waves become shock waves. A nearby meteor, or something even crazier!";
            break;
        default:
            n_comp.textContent = "Silence. What did you expect?";
            break;
    }
});

const foods = document.querySelectorAll(".draggables");
const zones = document.querySelectorAll(".dropzone");
const checkButton = document.getElementById("check_button");
const correctText = document.getElementById("numFoodCorrect");

foods.forEach(food => {
    let x = 0, y = 0;
    let startX, startY;

    food.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        food.setPointerCapture(e.pointerId);
        startX = e.clientX - x;
        startY = e.clientY - y;
    });

    food.addEventListener("pointermove", (e) => {
        if (!food.hasPointerCapture(e.pointerId)) return;
        x = e.clientX - startX;
        y = e.clientY - startY;
        food.style.transform = `translate(${x}px, ${y}px)`;
    });
});


checkButton.addEventListener("click", () => {
    let numCorrect = 0;
    foods.forEach(food => {
        const f = food.getBoundingClientRect();
        const cx = f.left + f.width / 2;
        const cy = f.top + f.height / 2;

        const zone = Array.from(zones).find(z => {
            const r = z.getBoundingClientRect();
            return cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom;
        });

        if (!zone) {
            food.style.outline = "";
            return;
        }
        if (zone.id === food.dataset.type){
            food.style.outline = "3px solid green";
            numCorrect += 1;
        }
        else{
            food.style.outline = "3px solid red";
        }
    });
    correctText.textContent = `${numCorrect}/${foods.length}`
});

