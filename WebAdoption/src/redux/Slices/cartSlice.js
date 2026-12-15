import { createSlice } from "@reduxjs/toolkit";

const initialState ={
    pets:[],
    notice:null,
    loading:false,
    error:null
};

export const cartSlice = createSlice({
    name:'cart',
    initialState,
    reducers:{
        setPets(state, action){
            state.pets = action.payload;
        },
        addToAdopted(state, action) {
            const petExists = state.pets.find(pet => pet.id === action.payload.id);
            if (!petExists) {
                state.pets.push({ ...action.payload, adopted: true });
            }
        },
        deleteFromAdopted(state,action){
            const pet = state.pets.find(d => d.id === action.payload.id);
            if(pet)
            {
                pet.adopted = false;
            }
        },
        setNotice(state, action){
            state.notice = action.payload;
        },
        clearNotice(state){
            state.notice = null;
        }
    }
});

export const {setPets, deleteFromAdopted, addToAdopted, setNotice, clearNotice} = cartSlice.actions;
export default cartSlice.reducer;
