import { computed, reactive, ref } from "vue";

export const useTable =({total}) =>{
const currentPage = ref(1);
const pannelSize = 10;
const limit = ref(25);
const sort = reactive({
    column: '',
    order: ''
})
const searchQuery=ref('');
const currentPannel = computed(() => Math.ceil(currentPage.value / pannelSize));

    const pageList = computed(() => {
        const totalPages = Math.ceil(total.value / limit.value);
        const start = (currentPannel.value - 1) * pannelSize + 1;
        const end = Math.min(start + pannelSize - 1, totalPages);
        return Array.from({ length: end - start + 1 }, (_, i) => start + i);
    })

    const handleSort = (column,order) => {
        currentPage.value = 1;
        sort.column = column;
        sort.order = order;
    }
    
    const handleSearch = (q) => {
  searchQuery.value = q;
  currentPage.value = 1;
}

const handleChangelimit = (newLimit) => {
  limit.value = newLimit;
  currentPage.value = 1;
}
const  handleChangePage = (page) => {
  currentPage.value = page;

}
      
    return {
        currentPage,
        pageList,
        limit,
        sort,
        handleSort,
        searchQuery,
        handleSearch,
        handleChangelimit,
        handleChangePage
    }

}