<script setup>
import { ref, computed } from 'vue';
import { inventoryManager } from '../core/managers/InventoryManager';
import { bookingManager } from '../core/managers/BookingManager';
import { User } from '../core/models/User';

const userId = ref('');
const userName = ref('');
const selectedHotel = ref('');
const selectedRoomType = ref('');
const checkIn = ref('');
const checkOut = ref('');
const feedback = ref('');
const isSuccess = ref(false);

const hotels = computed(() => inventoryManager.getHotels());

const availableRoomTypes = computed(() => {
  const hotel = inventoryManager.getHotel(selectedHotel.value);
  if (!hotel) return [];
  // Convert map keys to array
  return Array.from(hotel.rooms.keys());
});

const handleBook = () => {
  if (!userName.value || !userId.value) {
    feedback.value = "Please enter your Employee ID and Name";
    isSuccess.value = false;
    return;
  }
  
  try {
    const user = new User(userId.value, userName.value);
    const booking = bookingManager.bookRoom(
      user,
      selectedHotel.value,
      selectedRoomType.value,
      checkIn.value,
      checkOut.value
    );
    
    isSuccess.value = true;
    feedback.value = `Booking Confirmed! ID: ${booking.id}`;
  } catch (e) {
    isSuccess.value = false;
    feedback.value = e.message;
  }
};
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto mt-6">
    <h2 class="text-2xl font-bold mb-4">Book a Room</h2>

    <div class="grid grid-cols-2 gap-4 mb-4">
      <div>
        <label class="block text-gray-700 font-bold mb-2">Employee ID</label>
        <input v-model="userId" type="text" placeholder="Your Employee ID" class="w-full border p-2 rounded">
      </div>
      <div>
        <label class="block text-gray-700 font-bold mb-2">Full Name</label>
        <input v-model="userName" type="text" placeholder="Enter your name" class="w-full border p-2 rounded">
      </div>
    </div>

    <div class="grid grid-cols-2 gap-4 mb-4">
      <div>
        <label class="block text-gray-700 font-bold mb-2">Select Hotel</label>
        <select v-model="selectedHotel" class="w-full border p-2 rounded">
          <option disabled value="">-- Choose Hotel --</option>
          <option v-for="h in hotels" :key="h.name" :value="h.name">{{ h.name }}</option>
        </select>
      </div>

      <div>
        <label class="block text-gray-700 font-bold mb-2">Room Type</label>
        <select v-model="selectedRoomType" class="w-full border p-2 rounded" :disabled="!selectedHotel">
          <option disabled value="">-- Choose Room --</option>
          <option v-for="rt in availableRoomTypes" :key="rt" :value="rt">{{ rt }}</option>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-4 mb-4">
      <div>
        <label class="block text-gray-700 font-bold mb-2">Check-In</label>
        <input v-model="checkIn" type="date" class="w-full border p-2 rounded">
      </div>
      <div>
        <label class="block text-gray-700 font-bold mb-2">Check-Out</label>
        <input v-model="checkOut" type="date" class="w-full border p-2 rounded">
      </div>
    </div>

    <button 
      @click="handleBook" 
      class="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
    >
      Book Now
    </button>

    <div v-if="feedback" :class="['mt-4 p-3 rounded text-center font-bold', isSuccess ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800']">
      {{ feedback }}
    </div>
  </div>
</template>
