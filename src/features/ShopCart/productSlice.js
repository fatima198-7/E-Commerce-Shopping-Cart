import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';



// entire async logic in redux toolkit
// using asynckThuk we get access to pending,fulfilled and rejectesd life cycle methods
export const fetchProducts = createAsyncThunk('products/fetchProducts', async() => {
    const response = await axios.get('https://fakestoreapi.com/products');
    return response.data;
})


// using extraReducers we are just defining different actions creaters based on the life cycles wich we get from createasyncthunk
const productSlice = createSlice({
    name: 'products',
    initialState: {
        items: [],
        status: 'idle'
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchProducts.pending,(state) => {
            state.status = 'Loading'
        })
        .addCase(fetchProducts.fulfilled,(state,action) => {
            state.status = 'Succedded',
            state.items = action.payload
        })
        .addCase(fetchProducts.rejected,(state) => {
            state.status = 'Failed'
        })
    }
})

export default productSlice.reducer;