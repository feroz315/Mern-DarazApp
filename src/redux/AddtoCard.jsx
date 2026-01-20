import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    addtocard: [],
    isLoading: false
}

const AddtoCard = createSlice({
    name:"cart",
    initialState,
    reducers:{
        AddCard: ( state,action ) => {
            if(state.addtocard.length === 0){
              state.addtocard.push(action.payload);
            }else{
            const indexnum = state.addtocard.findIndex((i) => {
             if(i.id === action.payload.id){
               return true;
                    }
                });
                if( indexnum == -1 ){
                 state.addtocard.push(action.payload);
                   
              }
            }

        },
    },
});


const { actions, reducer } = AddtoCard;
export const { AddCard } = actions;
export default reducer ;