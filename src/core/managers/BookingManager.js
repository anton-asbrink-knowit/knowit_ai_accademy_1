import { Booking } from '../models/Booking.js';
import { inventoryManager } from './InventoryManager.js';
import { policyEngine } from './PolicyEngine.js';
import { companyManager } from './CompanyManager.js';

class BookingManager {
    constructor() {
        this.bookings = []; // Array of Booking objects
    }

    bookRoom(user, hotelName, roomType, checkIn, checkOut) {
        const hotel = inventoryManager.getHotel(hotelName);
        if (!hotel) {
            throw new Error(`Hotel "${hotelName}" not found`);
        }

        const totalRooms = hotel.getRoomCount(roomType);
        if (totalRooms === 0) {
            throw new Error(`Room type "${roomType}" does not exist or has 0 inventory at ${hotelName}`);
        }

        // Check company policy
        const userCompany = companyManager.getCompanyForUser(user.id);
        if (userCompany) {
            if (!policyEngine.isBookingAllowed(userCompany.name, roomType)) {
                throw new Error(`Booking denied due to company policy: ${userCompany.name} employees cannot book ${roomType}`);
            }
        }

        if (!this.isRoomAvailable(hotelName, roomType, checkIn, checkOut)) {
            throw new Error(`No availability for ${roomType} at ${hotelName} on selected dates`);
        }

        const booking = new Booking(hotelName, roomType, user, checkIn, checkOut);
        this.bookings.push(booking);
        return booking;
    }

    isRoomAvailable(hotelName, roomType, checkIn, checkOut) {
        const hotel = inventoryManager.getHotel(hotelName);
        if (!hotel) return false;

        const totalRooms = hotel.getRoomCount(roomType);

        // Check overlapping bookings
        // Overlap condition: (StartA < EndB) and (EndA > StartB)
        const activeBookings = this.bookings.filter(b =>
            b.hotelName === hotelName &&
            b.roomType === roomType &&
            new Date(checkIn) < b.checkOutDate &&
            new Date(checkOut) > b.checkInDate
        );

        return activeBookings.length < totalRooms;
    }
}

export const bookingManager = new BookingManager();
