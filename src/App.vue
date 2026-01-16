<script setup>
import HotelRegistration from './components/HotelRegistration.vue';
import BookingInterface from './components/BookingInterface.vue';
import AdminDashboard from './components/AdminDashboard.vue';
</script>

<template>
  <div class="min-h-screen bg-gray-100 p-10">
    <h1 class="text-3xl font-bold text-center mb-10 text-gray-800">
      CorpHotel MVP
    </h1>
    <HotelRegistration />
    <BookingInterface />
    <AdminDashboard />
  </div>
</template>
