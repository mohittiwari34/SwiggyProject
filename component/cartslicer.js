import {createSlice} from "@reduxjs/toolkit"

const cart=createSlice({
    name:"cartslice",
    initialState:{
        item:[],
    },
    reducers:{
        addItem: (state,action)=>{
            state.item.push({...action.payload,quantity:1,q1:1});


        },
        IncrementItem:(state,action)=>{
            const element=state.item.find(ite=>ite.id===action.payload.id);
            element.quantity+=1;
        },
        DecrementItem:(state,action)=>{
            const element=state.item.find(ite=>ite.id===action.payload.id);
            if(element.quantity>1){
                element.quantity-=1;
            }
            else{
                state.item=state.item.filter(ite=>ite.id!=action.payload.id);
                
            }
        }

    }
})
export const{addItem,IncrementItem,DecrementItem}=cart.actions;
export default cart.reducer;