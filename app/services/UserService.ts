import { User } from "../models/User";

interface ApiUser {
    id: number;
    korisnickoIme: string;
    ime: string;
    prezime: string;
    datumRodjenja: string;
}

interface UsersApiResponse {
    data: ApiUser[];
    totalCount: number;
}

export class UserService {
    private readonly apiUrl = "/api/korisnici";

    async getAll(): Promise<User[]> {
        const response = await fetch(this.apiUrl);

        if (!response.ok) {
            throw new Error(
                `Greška pri učitavanju korisnika: ${response.status}`
            );
        }

        const result = (await response.json()) as UsersApiResponse;

        return result.data.map(
            (item) =>
                new User(
                    item.korisnickoIme,
                    item.ime,
                    item.prezime,
                    item.datumRodjenja,
                    item.id
                )
        );
    }

    async getUserById(id: number): Promise<User> {
        const response = await fetch(
            `${this.apiUrl}/${encodeURIComponent(id)}`
        );

        if (!response.ok) {
            throw new Error(
                `Greška pri učitavanju korisnika: ${response.status}`
            );
        }

        const item = (await response.json()) as ApiUser;

        return new User(
            item.korisnickoIme,
            item.ime,
            item.prezime,
            item.datumRodjenja,
            item.id
        );
    }

    async create(user: User): Promise<void> {
        const response = await fetch(this.apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        if (!response.ok) {
            throw new Error(
                `Greška pri čuvanju korisnika: ${response.status}`
            );
        }
    }

    async update(id: number, user: User): Promise<void> {
        const response = await fetch(
            `${this.apiUrl}/${encodeURIComponent(id)}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id,
                    korisnickoIme: user.korisnickoIme,
                    ime: user.ime,
                    prezime: user.prezime,
                    datumRodjenja: user.datumRodjenja
                })
            }
        );

        if (!response.ok) {
            throw new Error(
                `Greška pri izmeni korisnika: ${response.status}`
            );
        }
    }

    async deleteUser(id: number): Promise<void> {
        const response = await fetch(
            `${this.apiUrl}/${encodeURIComponent(id)}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error(
                `Greška pri brisanju korisnika: ${response.status}`
            );
        }
    }
}