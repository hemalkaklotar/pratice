<template>
    <div class="flex items-center justify-center space-x-2">
        <button @click="emits('update:change-page', currentPage - 1)" :disabled="currentPage <= 1">Previous</button>
        <template v-for="page in pageList" :key="page">
            <button @click="emits('update:change-page', page)"  class="w-10 h-10 rounded-md hover:bg-gray-200" :class="{ '!bg-blue-500 text-white': currentPage === page }">
                <span>
                    {{ page }}
                </span>
            </button>
        </template>
        <button @click="emits('update:change-page', currentPage + 1)" :disabled="currentPage >= Math.ceil(total / 10)">Next</button>
   <select v-model="limit" @change="emits('update:change-limit', limit)" class="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-700 font-semibold">
        <option value="25">25</option>
        <option value="50">50</option>
        <option value="100">100</option>
        <option value="200">200</option>
        </select>

    </div>  
   
</template>

<script setup>
import { ref, toRefs } from 'vue';
const limit = ref(25);
const emits = defineEmits(['update:change-page', 'update:change-limit']);
const props = defineProps({
    total:{
        type:Number,
        required:true
        
    },
    currentPage:{
        type:Number,
        required:true
    },
    pageList:{
        type:Array,
        required:true
    },
})
const {total, currentPage} =toRefs(props);

</script>

<style lang="scss" scoped>

</style>