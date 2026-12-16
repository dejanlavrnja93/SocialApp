import { User } from "../models/User";

interface ApiUser {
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
                    item.datumRodjenja
                )
        );
    }
}