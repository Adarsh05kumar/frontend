import { createSlice } from "@reduxjs/toolkit";

const employeeSlice = createSlice({
  name: "employeesdata",

  initialState: {
    list: [],
  },

  reducers: {
    addEmployee: (state, action) => {
      state.list.push(action.payload); // 👉 Data Redux me push
    },


    updateEmployee: (state, action) => {
      const index = state.list.findIndex(emp => emp.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
  },
});

export const { addEmployee, updateEmployee } = employeeSlice.actions;
export default employeeSlice.reducer;
