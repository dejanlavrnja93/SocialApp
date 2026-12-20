export class User {
    constructor(
        public korisnickoIme: string,
        public ime: string,
        public prezime: string,
        public datumRodjenja: string,
        public id? : number
    ) {}
}