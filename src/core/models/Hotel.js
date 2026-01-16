export class Hotel {
    constructor(name) {
        if (!name) throw new Error("Hotel name is required");
        this.name = name;
        this.rooms = new Map(); // RoomType name -> count
    }

    addRoomType(roomType, count) {
        if (count < 0) throw new Error("Count must be non-negative");
        this.rooms.set(roomType.name, count);
    }

    getRoomCount(roomTypeName) {
        return this.rooms.get(roomTypeName) || 0;
    }
}
