<script setup>
import { onMounted,ref, watch } from 'vue';
import DataTable from './components/DataTable.vue'
import Pagination from './components/Pagination.vue'
import { fetchItems,fetchSearchedItems,fetchcategoriesList } from './services/api.js'
// import { useTable } from './composables/useTable.js';
import MultiSelectDropDown from './components/MultiSelectDropDown.vue';

const items = ref([])
const total = ref(0);
const categoriesList = ref([]);
const fetchItemsData = (params) =>{
  const {query:searchQuery, ...rest} = params || {};
  
  if(searchQuery && searchQuery.trim() !== ''){
    fetchSearchedItems(params).then(({products,total:totalRecord,skip:skipRecord,limit:limitRecord})=>{
    items.value = products;
    total.value = totalRecord;
  })
    return;
  }
 fetchItems(params).then(({products,total:totalRecord,skip:skipRecord,limit:limitRecord})=>{
    items.value = products;
    total.value = totalRecord;
  })
}

onMounted(()=>{
 fetchItemsData({limit:25});
 fetchcategoriesList().then((categories)=>{
  categoriesList.value = categories;
 });
})


</script>
<template>
  <DataTable 
  :items="items" 
  :total="total"
  categoriesList="categoriesList"
  @refetch:data="fetchItemsData"
  >
  <template #header>
            <MultiSelectDropDown :list="categoriesList"/>

  </template>
  </DataTable>
</template>
