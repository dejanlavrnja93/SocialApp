import { UserService } from "./services/UserService";
import "./index.scss";

const userService = new UserService();

const tableBody = document.querySelector<HTMLTableSectionElement>(
    "#users-table tbody"
);
const table = document.querySelector<HTMLTableElement>("#users-table");
const addBtn = document.querySelector<HTMLButtonElement>("#addBtn");
const noDataMessage = document.querySelector<HTMLParagraphElement>(
    "#no-data-message"
);
const errorMessage = document.querySelector<HTMLParagraphElement>(
    "#error-message"
);

async function showUsers(): Promise<void> {
    addBtn?.addEventListener("click", () => {
        window.location.href = "./usersForm/usersForm.html";
    });
    if (!tableBody || !table || !noDataMessage || !errorMessage) {
        console.error("Nedostaje HTML element potreban za prikaz korisnika.");
        return;
    }

    try {
        const users = await userService.getAll();
        tableBody.replaceChildren();
        errorMessage.classList.add("hidden");

        if (users.length === 0) {
            table.classList.add("hidden");
            noDataMessage.classList.remove("hidden");
            return;
        }

        table.classList.remove("hidden");
        noDataMessage.classList.add("hidden");

        for (const user of users) {
            const row = document.createElement("tr");

            for (const value of [
                user.korisnickoIme,
                user.ime,
                user.prezime,
                user.datumRodjenja
            ]) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            }
            const actionCell = document.createElement("td");
            const editButton = document.createElement("button");

            editButton.type = "button";
            editButton.textContent = "Izmeni";

            editButton.addEventListener("click", () => {
                if(user.id === undefined) {
                    return;
                }
                window.location.href =
                `./usersForm/usersForm.html?id=${encodeURIComponent(user.id)}`;
            });

            actionCell.appendChild(editButton);
            row.appendChild(actionCell);

            tableBody.appendChild(row);
        }
    } catch (error) {
        console.error(error);
        table.classList.add("hidden");
        noDataMessage.classList.add("hidden");
        errorMessage.classList.remove("hidden");
    }
}

showUsers();