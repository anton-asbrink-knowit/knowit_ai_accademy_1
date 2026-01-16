export class User {
    constructor(id, name) {
        if (!id || !name) throw new Error("User ID and Name are required");
        this.id = id;
        this.name = name;
    }
}
