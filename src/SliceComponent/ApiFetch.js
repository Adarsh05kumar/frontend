import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  Api: [],
}

export const apiSlice = createSlice({
  name: 'apiDataFetch',
  initialState,
  reducers: {
    ApiFetchFun: (state, action) => {
      state.Api = action.payload
    },
    deleteEmployee: (state, action) => {
      state.Api = state.Api.filter((item) => item.id !== action.payload);


    },
    updateEmployee: (state, action) => {
      const index = state.Api.findIndex((x) => x.id === action.payload.id);
      if (index !== -1) {
        state.Api[index] = { ...state.Api[index], ...action.payload };
      }
    },

  },
})

export const { ApiFetchFun, deleteEmployee, updateEmployee } = apiSlice.actions

export default apiSlice.reducer
