import { UserService } from "./services/UserService";
import "./index.scss";

const userService = new UserService();

const tableBody = document.querySelector<HTMLTableSectionElement>(
    "#users-table tbody"
);
const table = document.querySelector<HTMLTableElement>("#users-table");
const noDataMessage = document.querySelector<HTMLParagraphElement>(
    "#no-data-message"
);
const errorMessage = document.querySelector<HTMLParagraphElement>(
    "#error-message"
);

async function showUsers(): Promise<void> {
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