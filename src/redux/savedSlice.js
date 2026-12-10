import { createSlice } from "@reduxjs/toolkit";

const savedSlice = createSlice({
    name: "saved",
    initialState: {
        savedUsers: []
    },
    reducers: {
        saveUser: (state, action) => {
            const exists = state.savedUsers.find(item => item.id == action.payload.id)
            if (!exists) {
                state.savedUsers.push(action.payload)
            }
        },
        removeUser: (state, action) => {
            state.savedUsers = state.savedUsers.filter(item => item.id != action.payload)
        }
    }
})

export const { saveUser, removeUser } = savedSlice.actions
export default savedSlice.reducer
