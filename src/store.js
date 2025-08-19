import { configureStore } from "@reduxjs/toolkit";
import todoReducer from './reducer/reducer'

const store=configureStore({
    reducer:{
        todo:todoReducer
    },
    middleware:(getDefaultMiddleware)=>getDefaultMiddleware({
        serializableCheck:false
    })
})

export default store