// Варіант 7

const downloadBtn = document.getElementById("download-btn");
const statusMessage = document.getElementById("status-message");
const usersContainer = document.getElementById("users-container");

const API_URL = "https://randomuser.me/api/?results=5";

function fetchUsers() {
    statusMessage.textContent = "Loading...";
    statusMessage.classList.remove("error");

    fetch(API_URL)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            statusMessage.textContent = "success!";
            renderUsers(data.results);
        })
        .catch((error) => {
            statusMessage.textContent = "Error loading data!";
            statusMessage.classList.add("error");
            console.error("Fetch error:", error);
        });
}

function renderUsers(users) {
    usersContainer.innerHTML = "";

    users.forEach((user) => {
        const card = document.createElement("div");
        card.className = "user-card";

        // 1. picture
        const img = document.createElement("img");
        img.src = user.picture.large;
        img.alt = "User photo";

        const infoBlock = document.createElement("div");
        infoBlock.className = "user-info";

        // 3. cell
        const cellP = document.createElement("p");
        cellP.innerHTML = `<strong>Cell:</strong> ${user.cell}`;

        // 4. city
        const cityP = document.createElement("p");
        cityP.innerHTML = `<strong>City:</strong> ${user.location.city}`;

        // 6. postcode
        const postcodeP = document.createElement("p");
        postcodeP.innerHTML = `<strong>Postcode:</strong> ${user.location.postcode}`;

        // 7. email
        const emailP = document.createElement("p");
        emailP.innerHTML = `<strong>E-mail:</strong> ${user.email}`;

        infoBlock.append(cellP, cityP, postcodeP, emailP);
        card.append(img, infoBlock);
        usersContainer.appendChild(card);
    });
}

downloadBtn.addEventListener("click", fetchUsers);