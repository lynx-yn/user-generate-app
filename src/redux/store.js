import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import savedReducer from "./savedSlice";

const store = configureStore({
    reducer: {
        users: userReducer,
        saved: savedReducer
    }
})
export default store
