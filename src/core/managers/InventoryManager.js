import { Hotel } from '../models/Hotel.js';

class InventoryManager {
    constructor() {
        this.hotels = [];
    }

    registerHotel(name, roomTypes = []) {
        // roomTypes: Array of { name: string, count: number }
        if (!name) throw new Error("Hotel name is required");

        const hotel = new Hotel(name);

        for (const rt of roomTypes) {
            // We create implicit RoomType objects or just use names for now
            // Logic assumes RoomType is just a concept here, or we pass RoomType instances
            // Keeping it simple based on requirements: define room types and counts
            if (rt.count > 0) {
                hotel.rooms.set(rt.name, rt.count);
            }
        }

        this.hotels.push(hotel);
        return hotel;
    }

    getHotels() {
        return this.hotels;
    }

    getHotel(name) {
        return this.hotels.find(h => h.name === name);
    }
}

// Singleton instance
export const inventoryManager = new InventoryManager();
