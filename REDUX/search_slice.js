import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
name:"Search",
initialState:{
query:'trending',
activeTab:['Photos'],
loading:false,
error:false,
results:[]
},
reducers:{
    setQuery(state,actions){
        state.query=actions.payload;
    },
    setactiveTab(state,actions){
        state.activeTab=actions.payload;
    },
    setLoading(state){
        state.loading=true;
        state.error=false;
    },
    setresults(state,actions){
        state.loading=false;
        state.results=actions.payload;
    },
    appendResults(state,actions){
        state.loading=false;
        state.results=[...state.results,...actions.payload];
    },
    setError(state,actions){
        state.error=actions.payload;
        state.loading=false;
    },
    clearResults(state){
        state.results=[]
    }
}

})

export const {setError,clearResults,setLoading,setQuery,setactiveTab,setresults,appendResults} = searchSlice.actions
export default searchSlice.reducer