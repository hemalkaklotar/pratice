import { createSearchQueryParams } from '../lib/utility';

export const fetchItems = (params) =>{
    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/products${createSearchQueryParams(params)}`).then(response => {
            if (!response.ok) {
                reject('Network response was not ok');
            }
            return response.json();
        }).then(data => {
            resolve(data);
        }).catch(error => {
            reject(error);
        });
    });
}

export const fetchSearchedItems = (params) =>{
    console.log('fetchSearchedItems called with params:', params);
    return new Promise((resolve, reject) => {
    
        fetch(`https://dummyjson.com/products/search${createSearchQueryParams(params)}`).then(response => {
            if (!response.ok) {
                reject('Network response was not ok');
            }
            return response.json();
        }).then(data => {
            resolve(data);
        }).catch(error => {
            reject(error);
        });
    });
}

export const fetchcategoriesList = () => {

    return new Promise((resolve, reject) => {

        fetch(`https://dummyjson.com/products/categories`).then(response => {
            if(!response.ok){
                reject('Network response was not ok');
            }
            return response.json();
        }).then(data => {
            resolve(data);
        }).catch(error => {
            reject(error);
        })
    })
}
