import { createSlice } from "@reduxjs/toolkit";

const initialState={
    item: JSON.parse(localStorage.getItem('collection'))||[]
}
const collectionSlice = createSlice({
    name:'collection',
    initialState,
    reducers:{
        addCollection:(state,action)=>{
          const alreadyExist= state.item.find(
            item=>item.id===action.payload.id
          )
          if(!alreadyExist){
            state.item.push(action.payload)
            localStorage.setItem('collection',JSON.stringify(state.item))
          }
        },
        removeCollection:(state,action)=>{
           state.item=state.item.filter(
            item=>item.id!==action.payload.id
           )
           localStorage.setItem('collection',JSON.stringify(state.item))
        },
        clearCollection:(state)=>{
            state.item=[]
            localStorage.removeItem('collection')
        }
    }
})


export const {addCollection,removeCollection,clearCollection}=collectionSlice.actions;
export default collectionSlice.reducer