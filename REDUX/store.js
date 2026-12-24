import { configureStore } from '@reduxjs/toolkit'
import searchReducer from './search_slice'
import collection_reducer from './collection_slice'

export const store = configureStore({
  reducer: { 
    search:searchReducer,
    collection:collection_reducer
  }
})