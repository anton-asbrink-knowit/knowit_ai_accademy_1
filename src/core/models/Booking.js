export class Booking {
    constructor(hotelName, roomType, user, checkInDate, checkOutDate) {
        this.id = Date.now().toString(36) + Math.random().toString(36).substr(2);
        this.hotelName = hotelName;
        this.roomType = roomType;
        this.user = user;
        this.checkInDate = new Date(checkInDate);
        this.checkOutDate = new Date(checkOutDate);

        if (this.checkInDate >= this.checkOutDate) {
            throw new Error("Check-out date must be after check-in date");
        }
    }
}
