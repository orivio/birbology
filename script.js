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
const curiosityBox = document.getElementById("curiosityFoods");
check_clicked = false;
times_clicked = 0;

foods.forEach(food => {
    let x = 0, y = 0;
    let startX, startY;

    food.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        times_clicked += 1;
        e.preventDefault();
        food.setPointerCapture(e.pointerId);
        startX = e.clientX - x;
        startY = e.clientY - y;
        if (check_clicked == true){
            switch (food.id){
                case "avocado":
                    curiosityBox.textContent = "Avocadoes are known for being a super-food. They're really healthy for humans. BUT, they contain a dangerous toxin for birds called persin, which can cause heart damage and fluid buildup that can kill birds.";
                    break;
                case "carrot":
                    curiosityBox.textContent = "People always say that carrots are good for your eyesight. Idk if that's true, but I do know they're good for birds thanks to their vitamin A.";
                    break;
                case "apple_seeds":
                    curiosityBox.textContent = "You probably know that apple seeds contain trace amounts of cyanide, but it's too small an amount to kill a person. Remember though, birds are way smaller than we are, so those small bits of cyanide CAN be deadly to them.";
                    break;
                case "chicken":
                    curiosityBox.textContent = "You may have heard that a human eating the brain of a monkey can cause deadly neurological problems. However, this is often due to infections and prion-related stuff. For birds, eating chicken or other bird meats isn't really dangerous. However, make sure there's not too much sodium or anything else that should be moderated.";
                    break;
                case "milk":
                    curiosityBox.textContent = "Like quite a few other animals, birds are lactose intolerant. For humans like us, this means that you CAN drink milk, but with some... discomfort. However, for birds, this can be pretty dangerous, as it can cause digestive inflammation and dangerous levels of dehydration.";
                    break;
                case "chocolate":
                    curiosityBox.textContent = "Similar to dogs and cats, chocolate is not good for your birdo. It contains theobromine, found in cacao beans, and oftentimes caffeine, both of which can (and almost always are) life-threatening to birds, even in small amounts.";
                    break;
                case "onions":
                    curiosityBox.textContent = "Onions contain sulfur compounds that are notably dangerous for most birds. They can cause digestive irritation and also destroy red blood cells, leading to anemia and life-threatening damage for birdies.";
                    break;
                case "uncooked_beans":
                    curiosityBox.textContent = "Raw beans contain a dangerous lectin called phytohemagglutinin, which damages organs are clumps blood cells, and often causes poisoning really quickly. However, most beans can be safely served to birds if cooked thoroughly enough to destroy their toxins.";
                    break;
                case "eggs":
                    curiosityBox.textContent = "Similar to with chicken, eating eggs and similar bird-based foods isn't necessarily dangerous for birds! See the chicken explanation for a bit more info.";
                    break;
                case "cilantro":
                    curiosityBox.textContent = "Cilantro is actually pretty good for birds, despite its unique taste. It's got vitamins A, C, and K, and it's healthy in several ways."
                    break;
                case "orange":
                    curiosityBox.textContent = "Oranges are safe, but like any other food, in moderation. They can be a nice treat, due to their unique flavor, but limit how much you give your birds oranges, because they're really sweet and acidic."
                default:
                    curiosityBox.textContent = "";
                    break;
            }
        }
        else if(check_clicked == false){
            if (20 <= times_clicked && times_clicked < 24){
                curiosityBox.textContent = "What? You expect something to happen if you repeatedly click this box?";
            }
            if(40 <= times_clicked && times_clicked < 50){
                curiosityBox.textContent = "I'm warning you, you're wasting your time.";
            }
            if(100 < times_clicked){
                curiosityBox.textContent = "I told you that you were wasting your time. Your fault, not mine.";
            }
        }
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
    check_clicked = true;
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


const parrot = document.getElementById("parrot_button");
const panel = document.getElementById("quoteunquoteAI");
parrot.addEventListener("click", () => {
    if (panel.style.visibility == "visible"){
        panel.style.visibility = "hidden";
    }
    else{
        panel.style.visibility = "visible";
    }
});

function rand_start(){
    const temp = Math.random();
    if (temp < 0.25){
        return "Braak!";
    }
    else if (temp >= 0.25 && temp < 0.5){
        return "Tweet!";
    }
    else if (temp >= 0.5 && temp < 0.75){
        return "Squawk!";
    }
    else if (temp >= 0.75 && temp < 0.98){
        return "*SCREECH*!";
    }
    else{
        return "Shall I compare thee to a summer’s day? Thou art more lovely and more temperate: Rough winds do shake the darling buds of May, And summer’s lease hath all too short a date; Sometime too hot the eye of heaven shines, And often is his gold complexion dimm'd; And every fair from fair sometime declines, By chance or nature’s changing course untrimm'd; But thy eternal summer shall not fade, Nor lose possession of that fair thou ow’st; Nor shall death brag thou wander’st in his shade, When in eternal lines to time thou grow’st: So long as men can breathe or eyes can see, So long lives this, and this gives life to thee.";
    }
}

const ai_input = document.getElementById("ai_textbox");
ai_input.addEventListener("keydown", (e) =>{
    if (e.key === 'Enter'){
        const written_inp = document.createElement("p");
        written_inp.classList.add("ai_input");
        written_inp.textContent = ai_input.value;
        panel.appendChild(written_inp);
        setTimeout(() => {
            const return_msg = document.createElement("p");
            return_msg.classList.add("ai_text");
            return_msg.textContent = rand_start() + " " + ai_input.value;
            panel.appendChild(return_msg);
            ai_input.value = "";
        }, 1000);
    }
});