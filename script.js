const boat = document.getElementById("boat");
const spatula = document.getElementById("spatula");
const net = document.getElementById("net");
const puff = document.getElementById("puff");
const jelly = document.getElementById("jelly");
const curtain = document.getElementById("curtain");
const ingredients = document.getElementById("ingredients");
const ingreContainer = document.getElementById("allIngredients");
const missingContainer = document.getElementById("missingIngredients");
const krabby_patty = document.getElementById("krabby_patty");
const bday = document.getElementById("bday");
const trippy = document.getElementById("trippy");
const counter = document.getElementById("countdown");

let ogPosi = {}

let used = [];
let allItems = ["patty", "ketchup", "mustard", "pickles", "onion", "lettuce", "cheese", "tomato", "bun", "bacon", "chilli", "mayo"]
let leftovers = ["bacon", "chilli", "mayo"]

let items = []
const missingIngredients = ["2missing", "dreck", "justbun", "justcheese", "justlettuce", "justonion", "justpatty", "justpickles", "justsauce", "justtomato", "mayonaise", "missing1", "missing2", "missing3", "missing4", "nobun", "nocheese", "nolettuce", "noonion", "nopatty", "nopickles", "nosauce", "notomato", "nothing", "spicy"];
const ingreLook = {
    "patty": "justpatty", "pickles": "justpickles", "onion": "justonion", "lettuce": "justlettuce", "cheese": "justcheese", "tomato": "justtomato", "bun": "justbun",
}
const noIngreLook = {
    "patty": "nopatty", "pickles": "nopickles", "onion": "noonion", "lettuce": "nolettuce", "cheese": "nocheese", "tomato": "notomato", "bun": "nobun",
}

function tripsi() {
    trippy.classList.remove("hidden");
    counter.classList.remove("hidden");
    bday.classList.remove("hidden")
    setTimeout(() => {
        trippy.classList.add("float-up");
        counter.classList.add("float-up");
        bday.classList.add("float-up");
    }, 500);
}

boat.addEventListener("click", (e) => {
    puff.classList.remove("hidden");
    setTimeout(() => {
        puff.classList.add("hidden");
    }, 3000);
})

net.addEventListener("click", (e) => {
    jelly.classList.remove("hidden");
    setTimeout(() => {
        jelly.classList.add("hidden");
    }, 3000);
})
spatula.addEventListener("click", (e) => {
    document.querySelector(".choosing").style.display = "none"

    allItems.forEach(item => {
        const ingre = document.createElement("img");
        ingre.id = item;
        ingre.src = `images/ingredients/${item}.png`;
        ingre.classList.add("collect");
        ingreContainer.appendChild(ingre);
        items.push(ingre);

        ogPosi[item] = {
            top: window.getComputedStyle(ingre).top, left: window.getComputedStyle(ingre).left,
        }
        makeDraggable(ingre);
    })

    missingIngredients.forEach(ingre => {
        const img = document.createElement("img");
        img.id = ingre;
        img.src = `images/missingIngredients/${ingre}.png`;
        img.style.position = "absolute";
        img.style.width = "100%";
        img.style.top = "50%";
        img.style.transform = "translateY(-50%)"
        img.classList.add("hidden");
        img.classList.add("meme");
        missingContainer.appendChild(img)
    })
})

function makeDraggable(item) {
    let isDraggingItem = false;

    item.addEventListener("pointerdown", (e) => {
        isDraggingItem = true;
        item.setPointerCapture(e.pointerId);
        item.style.cursor = "grabbing";
    });

    item.addEventListener("pointermove", (e) => {
        if (!isDraggingItem) return;

        item.style.position = "fixed";
        item.style.left = e.clientX - item.offsetWidth / 2 + "px";
        item.style.top = e.clientY - item.offsetHeight / 2 + "px";

        if (isItemInCurtain(item)) {
            collectItem(item);
            isDraggingItem = false;
        }
    });

    item.addEventListener("pointerup", () => {
        isDraggingItem = false;
        item.style.cursor = "grab";
    });

    item.addEventListener("pointercancel", () => {
        isDraggingItem = false;
        item.style.cursor = "grab";
    });
}

function resetPosi(item) {
    item.style.top = ogPosi[item.id].top;
    item.style.left = ogPosi[item.id].left;
    makeDraggable(item);
    item.classList.remove("hidden");
    item.style.pointerEvents = "auto";
    allItems = ["patty", "ketchup", "mustard", "pickles", "onion", "lettuce", "cheese", "tomato", "bun", "bacon", "chilli", "mayo"]
    used = [];
    ingredients.innerHTML = "";
}

function isItemInCurtain(item) {
    const itemRect = item.getBoundingClientRect();
    const curtainRect = curtain.getBoundingClientRect();

    const itemCenterX = itemRect.left + itemRect.width / 2;
    const itemCenterY = itemRect.top + itemRect.height / 2;

    return (
        itemCenterX >= curtainRect.left &&
        itemCenterX <= curtainRect.right &&
        itemCenterY >= curtainRect.top &&
        itemCenterY <= curtainRect.bottom
    );
}

function collectItem(item) {
    ingredients.appendChild(document.createTextNode(item.id));
    ingredients.appendChild(document.createElement("br"))
    item.classList.add("hidden");
    item.style.pointerEvents = "none";
    used.push(item.id);
    allItems = allItems.filter(x => x !== item.id);
}

function resetBurger() {
    items.forEach((item) => {
        resetPosi(item);
    })
}

function checkBurger() {
    if (JSON.stringify(allItems) === JSON.stringify(leftovers)) {
        document.querySelector(".choosing2").style.display = "block";
        trippy.classList.remove("hidden");
        setTimeout(() => {
            fireworks();
            trippy.classList.add("float-up");
        }, 500);
        setTimeout(() => {
            krabby_patty.classList.add("shrink");
        }, 1500);
        setTimeout(() => {
            bday.classList.remove("hidden");
            counter.classList.remove("hidden");
        }, 5000);

    }
    else if (used.length === 0) {
        const el = document.getElementById("nothing");
        el.classList.remove("hidden");
        setTimeout(() => {
            el.classList.add("hidden");
        }, 3000);
    }
    else if (used.length > 9 || used.includes("bacon")) {
        const el = document.getElementById("dreck");
        el.classList.remove("hidden");
        setTimeout(() => {
            el.classList.add("hidden");
        }, 3000);
        resetBurger()
    }
    else if (used.includes("mayo")) {
        const el = document.getElementById("mayonaise");
        el.classList.remove("hidden");
        setTimeout(() => {
            el.classList.add("hidden");
        }, 3000);
        resetBurger()
    }
    else if (used.includes("chilli")) {
        const el = document.getElementById("spicy");
        el.classList.remove("hidden");
        setTimeout(() => {
            el.classList.add("hidden");
        }, 3000);
        resetBurger()
    }
    else if (used.length === 1 && ingreLook[used[0]]) {
        const el = document.getElementById(ingreLook[used[0]]);
        el.classList.remove("hidden");
        setTimeout(() => {
            el.classList.add("hidden");
        }, 3000);
    }
    else if ((used.length === 1 && used[0] === "mustard") || (used.length === 1 && used[0] === "ketchup") || (used.length === 2 && used.includes("mustard") && used.includes("ketchup"))) {
        const el = document.getElementById("justsauce")
        el.classList.remove("hidden");
        setTimeout(() => {
            el.classList.add("hidden");
        }, 3000);
    }
    else if (!used.includes("mustard") && !used.includes("ketchup")) {
        const el = document.getElementById("nosauce");
        el.classList.remove("hidden");
        setTimeout(() => {
            el.classList.add("hidden");
        }, 3000);
    }
    else if (used.length === 8 && noIngreLook[allItems[0]]) {
        const el = document.getElementById(noIngreLook[allItems[0]]);
        el.classList.remove("hidden");
        setTimeout(() => {
            el.classList.add("hidden");
        }, 3000);
    }
    else if (used.length === 7) {
        const el = document.getElementById("2missing");
        el.classList.remove("hidden");
        setTimeout(() => {
            el.classList.add("hidden");
        }, 3000);
    }
    else {
        const numbi = Math.floor(Math.random() * 4 + 1);
        const el = document.getElementById(`missing${numbi}`)
        el.classList.remove("hidden");
        setTimeout(() => {
            el.classList.add("hidden");
        }, 3000);
    }
}

function fireworks() {
    if (typeof confetti !== 'function') {
        return;
    }
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 20 };
    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }
    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
            return clearInterval(interval);
        }
        const particleCount = 50 * (timeLeft / duration);
        confetti(
            Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            })
        );
        confetti(
            Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            })
        );
    }, 250);
};

function countdownMeet() {
    var endDate = new Date("December 22, 2026 00:00:00").getTime();
    var x = setInterval(function () {
        var now = new Date().getTime();
        var distance = endDate - now;
        var days = Math.floor(distance / (1000 * 60 * 60 * 24));
        var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("countdown").innerHTML = days + "d " + hours + "h " + minutes + "m " + seconds + "s";

        if (distance < 0) {
            clearInterval(x);
            document.getElementById("countdown").innerHTML = "I SEE U";
        }
    }, 1000);
};

// window.addEventListener('load', countdownMeet);