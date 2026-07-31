<template>
  <div class="space-y-3">
    <div>
      <input
        v-model="name"
        type="text"
        class="border border-gray-300 rounded px-3 py-2"
        placeholder="Name"
      />
      <p class="text-red-500 text-sm">
        {{ nameError }}
      </p>
    </div>

    <div>
      <input
        v-model="city"
        type="text"
        class="border border-gray-300 rounded px-3 py-2"
        placeholder="City"
      />
      <p class="text-red-500 text-sm">
        {{ cityError }}
      </p>
    </div>
    <button type="submit">
        submit
    </button>
  </div>
</template>

<script setup lang="ts">
import { useField, } from 'vee-validate';

const {
  value: name,
  errorMessage: nameError,
} = useField('name');

const {
  value: city,
  errorMessage: cityError,
} = useField('city');
</script>