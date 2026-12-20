import { User } from "../models/User";
import { UserService } from "../services/UserService";

const userService = new UserService();

const form = document.querySelector<HTMLFormElement>("#user-form");
const title = document.querySelector<HTMLHeadingElement>("#form-title");

const usernameInput = document.querySelector<HTMLInputElement>("#korisnickoIme");
const firstNameInput = document.querySelector<HTMLInputElement>("#ime");
const lastNameInput = document.querySelector<HTMLInputElement>("#prezime");
const birthDateInput = document.querySelector<HTMLInputElement>("#datumRodjenja");

const ErrorMessage = document.querySelector<HTMLParagraphElement>("#form-error");
const cancelButton = document.querySelector<HTMLButtonElement>("#cancelBtn");
const submitButton = document.querySelector<HTMLButtonElement>("#user-form button[type='submit']");

if(
    !form ||
    !title ||
    !usernameInput ||
    !firstNameInput ||
    !lastNameInput ||
    !birthDateInput ||
    !ErrorMessage ||
    !cancelButton ||
    !submitButton
) {
    throw new Error("Jedan ili više elemenata nisu pronađeni");
}

const idParam = new URLSearchParams(window.location.search).get("id");
const userId = idParam === null ? null : Number(idParam);
const isEditMode = userId !== null;

cancelButton.addEventListener("click", () => {
    window.location.href = "../index.html";
});

async function loadUser(id: number): Promise<void> {
    try {
        const user = await userService.getUserById(id);

        usernameInput!.value = user.korisnickoIme;
        firstNameInput!.value = user.ime;
        lastNameInput!.value = user.prezime;
        birthDateInput!.value = user.datumRodjenja.slice(0,10);

        submitButton!.disabled = false;
    } catch (error: unknown) {
        ErrorMessage!.textContent = error instanceof Error
        ? error.message : "Došlo je do greške prilikom učitavanja korisnika";
    }
}

if (isEditMode) {
    title.textContent = "Izmena korisnika";
    submitButton.disabled = true;

    if(userId === null || !Number.isInteger(userId)) {
        ErrorMessage.textContent = "Neispravan ID korisnika";
    } else {
        void loadUser(userId);
    }
}

form.addEventListener("submit", async (event: SubmitEvent) => {
    event.preventDefault();
    ErrorMessage.textContent = "";

    const user = new User(
        usernameInput.value.trim(),
        firstNameInput.value.trim(),
        lastNameInput.value.trim(),
        birthDateInput.value
    );

    if(
        !user.korisnickoIme ||
        !user.ime ||
        !user.prezime ||
        !user.datumRodjenja
    ) {
            ErrorMessage.textContent = "Sva polja su obavezna";
        return;
    }

    submitButton.disabled = true;

    try {
        if (isEditMode && userId !== null) {
            await userService.update(userId, user);
        } else {
            await userService.create(user);
        }
        window.location.href = "../index.html";
    } catch (error: unknown) {
        ErrorMessage.textContent = error instanceof Error
        ? error.message : "Došlo je do greške prilikom snimanja korisnika";
    } finally {
        submitButton.disabled = false;
    }
});