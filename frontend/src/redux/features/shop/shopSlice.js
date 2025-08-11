import { createSlice } from "@reduxjs/toolkit";
const initialState={categories:[],products:[],radio:[],checked:[],brandCheckboxes:[],checkedBrands:[],};
const shopSlice=createSlice({
    name:"shop",
    initialState:initialState,
    reducers:{
        setCategories:(state,action)=>{
            state.categories=action.payload
        } ,setProducts:(state,action)=>{
            state.products=action.payload;
        } ,setChecked:(state,action)=>{
            state.checked=action.payload;
        }, setRadio:(state,action)=>{
            state.radio=action.payload;
        } ,setSelectBrands:(state,action)=>{
            state.selectBrands=action.payload;
        }
    }

});
export const {setCategories,setChecked,setProducts,setRadio,setSelectBrands}=shopSlice.actions;
export const selectShopItems = (state) => state.shop;
export default shopSlice.reducer;