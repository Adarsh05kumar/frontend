import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:5000/find";
// console.log("api", API)

// FETCH EMPLOYEE
export const fetchEmployees = createAsyncThunk(
  "employees/fetchEmployees",
  async () => {
    const res = await axios.get(API);

    return res.data
    // API returns array: [{ _id, data: {...} }]
    //   return res.data.map((item) => ({
    //     id: item._id,
    //     ...item.data
    //   }));
    // }
  }
);

// DELETE MOCK
export const deleteEmployee = createAsyncThunk(
  "employees/deleteEmployee",
  async (id) => id
);


// add employe 

// ADD EMPLOYEE
export const addEmployee = createAsyncThunk(
  "employees/addEmployee",
  async (empData) => {
    const res = await axios.post("http://localhost:5000/add", empData);
    return {
      id: res.data.employee._id,
      ...res.data.employee.data
    };
  }

  // return res.data

);

const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload; // Fixed
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.list = state.list.filter((e) => e.id !== action.payload);
      })
      .addCase(addEmployee.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })


  },
});

export default employeeSlice.reducer;
