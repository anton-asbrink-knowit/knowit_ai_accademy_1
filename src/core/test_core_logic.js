import { inventoryManager } from './managers/InventoryManager.js';
import { bookingManager } from './managers/BookingManager.js';
import { User } from './models/User.js';

console.log("--- Starting Core Logic Test ---");

// 1. Setup Inventory
console.log("Step 1: Register Hotel");
const hotel = inventoryManager.registerHotel("Test Hotel", [
    { name: "Single", count: 2 },
    { name: "Suite", count: 1 }
]);
console.log(`Registered ${hotel.name} with 2 Singles, 1 Suite`);

// 2. Create User
const user = new User("1", "Alice");

// 3. Make Bookings
console.log("\nStep 2: Make Bookings");

try {
    // Book 1: Alice books Single (Jan 1-3)
    const b1 = bookingManager.bookRoom(user, "Test Hotel", "Single", "2024-01-01", "2024-01-03");
    console.log(`[SUCCESS] booked Single: ${b1.id}`);

    // Book 2: Bob books Single (Jan 1-3)
    const b2 = bookingManager.bookRoom(new User("2", "Bob"), "Test Hotel", "Single", "2024-01-01", "2024-01-03");
    console.log(`[SUCCESS] booked Single: ${b2.id}`);

    // Book 3: Charlie tries to book Single (Jan 2-4) -> Should Fail (2/2 taken Jan 2)
    console.log("Attempting 3rd overlapping booking booking...");
    bookingManager.bookRoom(new User("3", "Charlie"), "Test Hotel", "Single", "2024-01-02", "2024-01-04");
} catch (e) {
    console.log(`[EXPECTED ERROR] ${e.message}`);
}

// 4. Test non-overlapping
try {
    // Book 4: Dave books Single (Jan 5-6) -> Should Success
    const b4 = bookingManager.bookRoom(new User("4", "Dave"), "Test Hotel", "Single", "2024-01-05", "2024-01-06");
    console.log(`[SUCCESS] booked Single (Non-overlapping): ${b4.id}`);
} catch (e) {
    console.error(`[UNEXPECTED ERROR] ${e.message}`);
}

console.log("--- Test Complete ---");
