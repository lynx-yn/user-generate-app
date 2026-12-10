import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchUser = createAsyncThunk("users/fetchUser", async () => {
    const response = await axios.get("https://randomuser.me/api/")
    const data = response.data.results[0]
    return {
        id: data.login.uuid,
        picture: data.picture.large,
        name: `${data.name.first} ${data.name.last}`,
        email: data.email,
        gender: data.gender,
        country: data.location.country
    }
})
const userSlice = createSlice({
    name: "users",
    initialState: {
        users: [],
        loading: false,
        error: ""
    },
    reducers: {
        clearUsers: (state) => {
            state.users = []
        }
    },
    extraReducers: (builder) => {
        builder.addCase(fetchUser.pending, (state) => {
            state.loading = true
            state.error = ""
        })
        builder.addCase(fetchUser.fulfilled, (state, action) => {
            state.loading = false
            state.users.push(action.payload)
        })
        builder.addCase(fetchUser.rejected, (state) => {
            state.loading = false
            state.error = "Failed to fetch user, please try again"
        })
    }
})

export const { clearUsers } = userSlice.actions
export default userSlice.reducer
