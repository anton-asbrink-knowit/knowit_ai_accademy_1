<script setup>
import { ref, reactive } from 'vue';
import { inventoryManager } from '../core/managers/InventoryManager';

const hotelName = ref('');
const roomTypes = reactive([
  { name: 'Single', count: 0 },
  { name: 'Suite', count: 0 }
]);
const feedbackMessage = ref('');
const isSuccess = ref(false);

const addRoomType = () => {
  roomTypes.push({ name: '', count: 0 });
};

const removeRoomType = (index) => {
  roomTypes.splice(index, 1);
};

const registerHotel = () => {
  try {
    inventoryManager.registerHotel(hotelName.value, roomTypes);
    isSuccess.value = true;
    feedbackMessage.value = `Hotel "${hotelName.value}" registered successfully!`;
    // Reset form optionally, or keep it to show state
  } catch (error) {
    isSuccess.value = false;
    feedbackMessage.value = `Error: ${error.message}`;
  }
};
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto mt-10">
    <h2 class="text-2xl font-bold mb-4">Hotel Registration</h2>
    
    <div class="mb-4">
      <label class="block text-gray-700 text-sm font-bold mb-2">Hotel Name</label>
      <input 
        v-model="hotelName" 
        type="text" 
        class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        placeholder="Enter hotel name"
      >
    </div>

    <div class="mb-4">
      <label class="block text-gray-700 text-sm font-bold mb-2">Room Types</label>
      <div v-for="(rt, index) in roomTypes" :key="index" class="flex gap-2 mb-2 items-center">
        <input 
          v-model="rt.name" 
          placeholder="Type Name" 
          class="shadow appearance-none border rounded flex-1 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        >
        <input 
          v-model.number="rt.count" 
          type="number" 
          placeholder="Count" 
          class="shadow appearance-none border rounded w-24 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        >
        <button @click="removeRoomType(index)" class="text-red-500 font-bold px-2">X</button>
      </div>
      <button @click="addRoomType" class="text-blue-500 text-sm hover:underline">+ Add Room Type</button>
    </div>

    <button 
      @click="registerHotel" 
      class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
    >
      Register Hotel
    </button>

    <div v-if="feedbackMessage" :class="['mt-4 p-3 rounded', isSuccess ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">
      {{ feedbackMessage }}
    </div>
  </div>
</template>
