
import api from '../../api/api';

export const SET_CATEGORIES = 'product/SET_CATEGORIES';
export const SET_PRODUCT_LIST = 'product/SET_PRODUCT_LIST';
export const SET_TOTAL = 'product/SET_TOTAL';
export const SET_FETCH_STATE = 'product/SET_FETCH_STATE';
export const SET_LIMIT = 'product/SET_LIMIT';
export const SET_OFFSET = 'product/SET_OFFSET';
export const SET_FILTER = 'product/SET_FILTER';

export const setCategories = (categories) => ({ type: SET_CATEGORIES, payload: categories });
export const setProductList = (productList) => ({ type: SET_PRODUCT_LIST, payload: productList });
export const setTotal = (total) => ({ type: SET_TOTAL, payload: total });
export const setFetchState = (fetchState) => ({ type: SET_FETCH_STATE, payload: fetchState });
export const setLimit = (limit) => ({ type: SET_LIMIT, payload: limit });
export const setOffset = (offset) => ({ type: SET_OFFSET, payload: offset });
export const setFilter = (filter) => ({ type: SET_FILTER, payload: filter });

export const fetchCategoriesIfNeeded = () => async (dispatch, getState) => {
    const {categories} = getState().product;
    if(categories.length > 0) return;

    const response = await api.get('/categories');
    dispatch(setCategories(response.data));

};

export const fetchProducts = ({ category, filter, sort, limit, offset } = {}) => async (dispatch) => {
    dispatch(setFetchState('FETCHING'));
    try {
        const params = {};
        if (category) params.category = category;
        if (filter) params.filter = filter;
        if (sort) params.sort = sort;
        if (limit) params.limit = limit;
        if (offset) params.offset = offset;
        
        const response = await api.get('/products', { params });
        dispatch(setProductList(response.data.products));
        dispatch(setTotal(response.data.total));
        dispatch(setFetchState('FETCHED'));
    } catch(error) {
        console.error('Ürünler alınamadı:', error);
        dispatch(setFetchState('FAILED'));
    }
};