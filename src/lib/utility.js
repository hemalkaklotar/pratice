export const createSearchQueryParams = (params ={}) =>{
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key,value]) =>  value && searchParams.append(key,value));
return  `?${searchParams.toString()}`;
}