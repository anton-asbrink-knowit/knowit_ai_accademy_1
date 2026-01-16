export class RoomType {
    constructor(name) {
        if (!name) throw new Error("Room type name is required");
        this.name = name;
    }
}
