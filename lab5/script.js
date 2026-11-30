// Завдання 1: Перевірка валідності форми (Варіант 7)

const form = document.getElementById("validation-form");
const outputBox = document.getElementById("output-box");

const fields = [
    {
        input: document.getElementById("pib"),
        out: document.getElementById("out-pib"),
        // ТТТТТТ Т.Т. (Прізвище з великої літери + ініціали)
        regex: /^[А-ЩЬЮЯҐЄІЇA-Z][а-щьюяґєіїa-z']+\s[А-ЩЬЮЯҐЄІЇA-Z]\.[А-ЩЬЮЯҐЄІЇA-Z]\.$/
    },
    {
        input: document.getElementById("variant"),
        out: document.getElementById("out-variant"),
        // ЧЧ (рівно 2 цифри)
        regex: /^\d{2}$/
    },
{
        input: document.getElementById("phone"),
        out: document.getElementById("out-phone"),
        // Приймає як (099)-123-45-67, так і 0991234567 
        regex: /^(\(\d{3}\)|\d{3})-?\d{3}-?\d{2}-?\d{2}$/
    },
    {
        input: document.getElementById("faculty"),
        out: document.getElementById("out-faculty"),
        // ТТТТ (4 літери)
        regex: /^[А-ЩЬЮЯҐЄІЇA-Za-zа-щьюяґєії]{4}$/
    },
    {
        input: document.getElementById("address"),
        out: document.getElementById("out-address"),
        // м. ЧЧЧЧЧ
        regex: /^м\.\s\d{5}$/
    }
];

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isFormValid = true;

    fields.forEach(({ input, regex }) => {
        const value = input.value.trim();
        if (regex.test(value)) {
            input.classList.remove("error");
            input.classList.add("valid");
        } else {
            input.classList.remove("valid");
            input.classList.add("error");
            isFormValid = false;
        }
    });

    if (isFormValid) {
        fields.forEach(({ input, out }) => {
            out.textContent = input.value.trim();
        });
        outputBox.classList.remove("hidden");
    } else {
        outputBox.classList.add("hidden");
    }
});

// Завдання 2: Таблиця 6x6 

const table = document.getElementById("grid-table");
const colorPicker = document.getElementById("color-picker");
const VARIANT_NUMBER = 7;

function getRandomHexColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

let counter = 1;
for (let rowIdx = 0; rowIdx < 6; rowIdx++) {
    const tr = document.createElement("tr");

    for (let colIdx = 0; colIdx < 6; colIdx++) {
        const td = document.createElement("td");
        td.textContent = counter;

        if (counter === VARIANT_NUMBER) {
            td.classList.add("target-cell");

            td.addEventListener("mouseover", () => {
                td.style.backgroundColor = getRandomHexColor();
            });

            td.addEventListener("click", () => {
                td.style.backgroundColor = colorPicker.value;
            });

            td.addEventListener("dblclick", () => {
                const selectedColor = colorPicker.value;
                const allRows = table.querySelectorAll("tr");
                for (let r = rowIdx; r < allRows.length; r += 2) {
                    const cellsInRow = allRows[r].querySelectorAll("td");
                    cellsInRow.forEach((cell) => {
                        cell.style.backgroundColor = selectedColor;
                    });
                }
            });
        }

        tr.appendChild(td);
        counter++;
    }

    table.appendChild(tr);
}