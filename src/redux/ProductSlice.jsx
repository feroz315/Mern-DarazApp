import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";  
import axios from "axios";


const initialState = {
    product: [],
    isLoading: false,
    isError: false,

}

const productslice = createSlice({
    name: "product",
    initialState,  
    extraReducers: (builder) => {
       builder.addCase(fetchProduct.pending, (state,action) =>{
        state.isLoading = true;
       })
       builder.addCase(fetchProduct.fulfilled, (state,action) =>{
        state.isLoading = false;
        state.product = action.payload;
       })
       builder.addCase(fetchProduct.rejected, (state,action) =>{
        state.isLoading = false;
        state.product = [],
        state.isError = action;
       }) 
    }

});

export const fetchProduct = createAsyncThunk("product/fetch" , async (_, { rejectWithValue } ) => {
try {
    const fetchdata = await axios.get("https://fakestoreapi.com/products")
    console.log("data",fetchdata.data)
    return fetchdata.data;

} catch (error) {
    console.log("error", error.message)
    return rejectWithValue(error.message)

}
})



const { actions , reducer } = productslice;

export default reducer;