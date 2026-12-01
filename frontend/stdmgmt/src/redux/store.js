import { configureStore } from "@reduxjs/toolkit";
import StudentReducer from './StudentSlice'

const store=configureStore({
    reducer:{
        student : StudentReducer
    }
})
export default store;