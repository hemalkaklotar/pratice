<template>
        <input type="text" v-model="searchQuery" placeholder="Search..." @input="handleInputChange" class="border border-gray-300 rounded-md px-4 py-2 mb-4 w-3/12 focus:outline-none focus:ring-2 focus:ring-gray-700 font-semibold" />
</template>

<script setup>
import { ref } from 'vue';

const searchQuery = ref('');
const emits = defineEmits(['update:search']);

const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func(...args);
        }, delay);
    };
};

const emitSearch = () => {
    emits('update:search', searchQuery.value);
};

const debouncedSearch = debounce(emitSearch, 1000);

const handleInputChange = () => {
    debouncedSearch();
};

</script>

<style lang="scss" scoped>

</style>