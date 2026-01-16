<script setup>
import { ref, computed } from 'vue';
import { companyManager } from '../core/managers/CompanyManager';
import { policyEngine } from '../core/managers/PolicyEngine';
import { inventoryManager } from '../core/managers/InventoryManager';
import { User } from '../core/models/User';

// Company Registration
const newCompanyName = ref('');
const companyFeedback = ref('');
const isCompanySuccess = ref(false);

const companies = computed(() => companyManager.getCompanies());

const registerCompany = () => {
    try {
        companyManager.registerCompany(newCompanyName.value);
        isCompanySuccess.value = true;
        companyFeedback.value = `Company "${newCompanyName.value}" registered!`;
        newCompanyName.value = '';
    } catch (e) {
        isCompanySuccess.value = false;
        companyFeedback.value = e.message;
    }
};

// Employee Assignment
const selectedCompanyForEmployee = ref('');
const newEmployeeId = ref('');
const newEmployeeName = ref('');
const employeeFeedback = ref('');
const isEmployeeSuccess = ref(false);

const addEmployee = () => {
    try {
        const user = new User(newEmployeeId.value, newEmployeeName.value);
        companyManager.addEmployeeToCompany(selectedCompanyForEmployee.value, user);
        isEmployeeSuccess.value = true;
        employeeFeedback.value = `Added "${newEmployeeName.value}" to ${selectedCompanyForEmployee.value}`;
        newEmployeeId.value = '';
        newEmployeeName.value = '';
    } catch (e) {
        isEmployeeSuccess.value = false;
        employeeFeedback.value = e.message;
    }
};

// Policy Configuration
const selectedCompanyForPolicy = ref('');
const selectedRoomTypeForPolicy = ref('');
const policyFeedback = ref('');
const isPolicySuccess = ref(false);

const policies = computed(() => policyEngine.getRules());

// Get all unique room types from all hotels
const allRoomTypes = computed(() => {
    const types = new Set();
    inventoryManager.getHotels().forEach(hotel => {
        hotel.rooms.forEach((count, name) => {
            types.add(name);
        });
    });
    return Array.from(types);
});

const addPolicy = () => {
    if (!selectedCompanyForPolicy.value || !selectedRoomTypeForPolicy.value) {
        isPolicySuccess.value = false;
        policyFeedback.value = "Please select both company and room type";
        return;
    }
    policyEngine.addRule(selectedCompanyForPolicy.value, selectedRoomTypeForPolicy.value);
    isPolicySuccess.value = true;
    policyFeedback.value = `Policy added: ${selectedCompanyForPolicy.value} cannot book ${selectedRoomTypeForPolicy.value}`;
};

const removePolicy = (companyName, roomType) => {
    policyEngine.removeRule(companyName, roomType);
};
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto mt-6">
    <h2 class="text-2xl font-bold mb-4 text-purple-700">Admin Dashboard</h2>

    <!-- Company Registration -->
    <div class="mb-6 p-4 border rounded bg-gray-50">
      <h3 class="text-lg font-semibold mb-3">Register Company</h3>
      <div class="flex gap-2">
        <input v-model="newCompanyName" type="text" placeholder="Company Name" class="flex-1 border p-2 rounded">
        <button @click="registerCompany" class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded">
          Register
        </button>
      </div>
      <div v-if="companyFeedback" :class="['mt-2 p-2 rounded text-sm', isCompanySuccess ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">
        {{ companyFeedback }}
      </div>
    </div>

    <!-- Add Employee to Company -->
    <div class="mb-6 p-4 border rounded bg-gray-50">
      <h3 class="text-lg font-semibold mb-3">Add Employee to Company</h3>
      <div class="grid grid-cols-2 gap-2 mb-2">
        <select v-model="selectedCompanyForEmployee" class="border p-2 rounded">
          <option disabled value="">-- Select Company --</option>
          <option v-for="c in companies" :key="c.name" :value="c.name">{{ c.name }}</option>
        </select>
        <input v-model="newEmployeeId" type="text" placeholder="Employee ID" class="border p-2 rounded">
      </div>
      <div class="flex gap-2">
        <input v-model="newEmployeeName" type="text" placeholder="Employee Full Name" class="flex-1 border p-2 rounded">
        <button @click="addEmployee" class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded">
          Add
        </button>
      </div>
      <div v-if="employeeFeedback" :class="['mt-2 p-2 rounded text-sm', isEmployeeSuccess ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">
        {{ employeeFeedback }}
      </div>
    </div>

    <!-- Policy Configuration -->
    <div class="mb-6 p-4 border rounded bg-gray-50">
      <h3 class="text-lg font-semibold mb-3">Booking Policy Rules</h3>
      <p class="text-sm text-gray-600 mb-3">Block a company from booking specific room types.</p>
      <div class="flex gap-2 mb-2">
        <select v-model="selectedCompanyForPolicy" class="flex-1 border p-2 rounded">
          <option disabled value="">-- Select Company --</option>
          <option v-for="c in companies" :key="c.name" :value="c.name">{{ c.name }}</option>
        </select>
        <select v-model="selectedRoomTypeForPolicy" class="flex-1 border p-2 rounded">
          <option disabled value="">-- Select Room Type --</option>
          <option v-for="rt in allRoomTypes" :key="rt" :value="rt">{{ rt }}</option>
        </select>
        <button @click="addPolicy" class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded">
          Block
        </button>
      </div>
      <div v-if="policyFeedback" :class="['mt-2 p-2 rounded text-sm', isPolicySuccess ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">
        {{ policyFeedback }}
      </div>
      
      <!-- Active Policies List -->
      <div v-if="policies.length > 0" class="mt-4">
        <h4 class="font-semibold text-sm mb-2">Active Restrictions:</h4>
        <ul class="text-sm">
          <li v-for="(p, i) in policies" :key="i" class="flex justify-between items-center bg-red-50 p-2 rounded mb-1">
            <span>{{ p.companyName }} → NO {{ p.restrictedRoomType }}</span>
            <button @click="removePolicy(p.companyName, p.restrictedRoomType)" class="text-red-600 text-xs hover:underline">Remove</button>
          </li>
        </ul>
      </div>
    </div>

    <!-- Registered Companies Overview -->
    <div class="p-4 border rounded bg-gray-50">
      <h3 class="text-lg font-semibold mb-3">Registered Companies</h3>
      <div v-if="companies.length === 0" class="text-gray-500 text-sm">No companies registered yet.</div>
      <div v-for="c in companies" :key="c.name" class="mb-2 p-2 bg-white rounded border">
        <div class="font-semibold">{{ c.name }}</div>
        <div class="text-sm text-gray-600">
          Employees: {{ c.employees.length > 0 ? c.employees.map(e => e.name).join(', ') : 'None' }}
        </div>
      </div>
    </div>
  </div>
</template>
