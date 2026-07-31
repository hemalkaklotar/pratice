<template>
    <div class='m-4'>
        <div class="w-full flex items-center gap-3">
            <TableTopbar @update:search="handleSearch($event)" />
            <slot name="header">
            </slot>
        </div>
  <div class="m-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm ">
    <div class="overflow-auto  max-h-[calc(100vh-200px)]">
      <table class="w-full min-w-[760px] border-collapse text-sm text-slate-600">
        <thead class="bg-slate-50 text-slate-700">
          <tr>
            <th class="px-4 py-3 text-left font-semibold" v-for="column in columns" :key="column.key">
              <div class="flex items-center gap-2 whitespace-nowrap">
                <span>{{ column.name }}</span>
                <span v-if="column.sortable !== false" class="flex items-center">
                  <ArrowTopBottom
                    v-if="sort.column !== column.key"
                    class="h-4 w-4 cursor-pointer text-slate-400 transition hover:text-slate-600"
                    @click="handleSort(column.key, 'asc')"
                  />
                  <ArrowDown
                    v-else-if="sort.column === column.key && sort.order === 'desc'"
                    class="h-4 w-4 cursor-pointer text-slate-600"
                    @click="handleSort(column.key, 'asc')"
                  />
                  <ArrowUp
                    v-else-if="sort.column === column.key && sort.order === 'asc'"
                    class="h-4 w-4 cursor-pointer text-slate-600"
                    @click="handleSort(column.key, 'desc')"
                  />
                </span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.id" class="border-t border-slate-200 transition-colors hover:bg-slate-50">
            <td class="px-4 py-3 align-top text-slate-500">{{ item.id }}</td>
            <td class="max-w-[220px] px-4 py-3 align-top">
              <div class="break-words font-medium text-slate-700">{{ item.title }}</div>
            </td>
            <td class="px-4 py-3 align-top">
              <div class="break-words leading-6">{{ item.description.slice(0,100) }}...</div>
            </td>
            <td class="px-4 py-3 align-top">{{ item.price }}</td>
            <td class="px-4 py-3 align-top">{{ item.discountPercentage }}</td>
            <td class="px-4 py-3 align-top">{{ item.rating }}</td>
            <td class="px-4 py-3 align-top">{{ item.stock }}</td>
            <td class="px-4 py-3 align-top">{{ item.brand }}</td>
            <td class="px-4 py-3 align-top">{{ item.category }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
   <Pagination
    :total="total"
    :pageList="pageList"
    :current-page="currentPage"
   @update:change-page="handleChangePage"
   @update:change-limit="handleChangelimit"
   />
    </div>
</template>

<script setup>
import { reactive, ref, toRefs,watch } from 'vue';
import TableTopbar from './TableTopBar.vue';
import ArrowTopBottom from './svg/ArrowTopBottom.vue';
import ArrowUp from './svg/ArrowUp.vue';
import ArrowDown from './svg/ArrowDown.vue';
import Pagination from './Pagination.vue';
import { useTable } from '../composables/useTable.js';


const emits = defineEmits(['update:sort','update:search','refetch:data']);
 const props =defineProps({
    items:{
        type:Array,
        required:true
    },
    total:{
        type:Number,
        required:true
    },

})

const {total} = toRefs(props);
const { limit,currentPage, pageList,sort,searchQuery, handleSort, handleSearch,handleChangelimit,handleChangePage } = useTable({ total });

    watch([currentPage,limit,sort,searchQuery],()=>{
            emits('refetch:data',{
                sortBy: sort.column,
                order: sort.order,  
                query: searchQuery.value,
                limit: limit.value,
                skip: (currentPage.value -1) * limit.value
            }
            );

})
const columns = [
    { name: 'ID', key: 'id' },
    { name: 'Title', key: 'title' },
    { name: 'Description', key: 'description',sortable:false },
    { name: 'Price', key: 'price' },
    { name: 'Discount Percentage', key: 'discountPercentage' },
    { name: 'Rating', key: 'rating' },
    { name: 'Stock', key: 'stock' },
    { name: 'Brand', key: 'brand' },
    { name: 'Category', key: 'category' }
]


</script>

<style scoped>
th,
td {
  min-width: 120px;
}
</style>