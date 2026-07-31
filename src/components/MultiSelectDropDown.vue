<template>
  <div class="relative w-80 mt-0">
    <!-- Trigger -->
     <p>{{ label }}</p>
    <button
      @click="isOpen = !isOpen"
      class="flex min-h-[42px] w-full items-center justify-between rounded-md border border-gray-300 bg-white px-4 py-2 font-semibold transition-all hover:border-gray-400 focus:ring-2 focus:ring-gray-700"
    >
      <div class="flex flex-wrap gap-2">
        <span
          v-if="selected.length === 0"
          class="text-gray-400 font-normal"
        >
          Select category...
        </span>

        <span
          v-for="(item,index) in selected"
          :key="index"
          class="rounded bg-gray-100 px-2 py-1 text-sm"
        >
          {{ item.name }}
        </span>
      </div>

      <svg
        class="h-4 w-4 transition-transform"
        :class="{ 'rotate-180': isOpen }"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </button>

    <!-- Dropdown -->
    <div
      v-if="isOpen"
      ref="target"
      class="absolute z-50 mt-2 w-full rounded-md border border-gray-200 bg-white shadow-lg"
    >
      <!-- Search -->
      <div class="border-b p-3">
        <input
          v-model="search"
          placeholder="Search..."
          class="w-full rounded border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-gray-700 outline-none"
        />
      </div>

      <!-- Options -->
      <div class="max-h-72 overflow-y-auto">
        <label
          v-for="option in filterData"
          :key="option"
          class="flex cursor-pointer items-center gap-3 px-4 py-2 hover:bg-gray-100"
        >
          <input
            type="checkbox"
            v-model="selected"
            :value="option"
            class="h-4 w-4 rounded"
          />

          <span class="flex-1">
            {{ option.name}}
          </span>
        </label>

        <!-- <div
          v-if="filteredOptions.length === 0"
          class="py-6 text-center text-gray-400"
        >
          No results found
        </div> -->
      </div>
    </div>
  </div>



</template>

<script setup>
import { computed, ref, toRef, watch } from 'vue';

import { onClickOutside } from '@vueuse/core'
import { useTemplateRef } from 'vue'
const target = useTemplateRef('target')
const selected = ref([]);
const search = ref('')
watch(selected, (newVal) => {
  console.log('Selected items:', newVal);
});
const isOpen = ref(false);
 const props = defineProps({
  
  list: {
    type: Array,
    default: () => []
  } 
})
const {list}=toRef(props)
const filterData= computed(()=>{
    console.log("list",props.list)
    if(search.value){
          return  props.list.filter((item)=>item.name.toLowerCase().includes(search.value.toLowerCase()))
    }
    return props.list
})

onClickOutside(target, event => isOpen.value = false)

</script>

<style lang="scss" scoped>

</style>