console.log("Welcome to the Community Portal");

window.onload = function () {
    alert("Page Loaded");
};

class Event {

    constructor(name, category, seats) {

        this.name = name;
        this.category = category;
        this.seats = seats;
    }

    checkAvailability() {

        return this.seats > 0;
    }
}

let events = [

    new Event("Music Fest", "Music", 10),
    new Event("Baking Workshop", "Workshop", 5),
    new Event("Dance Night", "Music", 0)

];

function displayEvents(list) {

    let container =
        document.querySelector("#eventsContainer");

    container.innerHTML = "";

    list.forEach(event => {

        if (event.checkAvailability()) {

            let card =
                document.createElement("div");

            card.className = "eventCard";

            card.innerHTML =
                `<h3>${event.name}</h3>
                 <p>${event.category}</p>
                 <p>Seats: ${event.seats}</p>
                 <button onclick="registerUser('${event.name}')">
                 Register
                 </button>`;

            container.appendChild(card);
        }
    });
}

function registerUser(eventName) {

    try {

        alert("Registered for " + eventName);

    } catch (error) {

        console.log(error);
    }
}

document.querySelector("#categoryFilter")
.addEventListener("change", function () {

    let category = this.value;

    if (category === "All") {

        displayEvents(events);

    } else {

        let filtered =
            events.filter(
                e => e.category === category
            );

        displayEvents(filtered);
    }
});

document.querySelector("#searchBox")
.addEventListener("keydown", function () {

    let value =
        this.value.toLowerCase();

    let filtered =
        events.filter(
            e => e.name.toLowerCase()
            .includes(value)
        );

    displayEvents(filtered);
});

document.querySelector("#registerForm")
.addEventListener("submit",
function (event) {

    event.preventDefault();

    let name =
        this.elements["name"].value;

    let email =
        this.elements["email"].value;

    if (name === "" || email === "") {

        document.querySelector("#message")
        .innerText =
        "Please fill all fields";

        return;
    }

    document.querySelector("#message")
    .innerText =
    "Registration Successful";
});

displayEvents(events);

/* Async Example */

fetch(
"https://jsonplaceholder.typicode.com/posts"
)
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.log(error));

async function loadData() {

    try {

        let response =
            await fetch(
            "https://jsonplaceholder.typicode.com/posts"
            );

        let data =
            await response.json();

        console.log(data);

    } catch(error) {

        console.log(error);
    }
}

loadData();