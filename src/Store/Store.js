import { configureStore } from "@reduxjs/toolkit";
// import employeeSlice from "../SliceComponent/employeeSlice";
import Addemployee from "../SliceComponent/Addemploye";
import ApiFetch from '../SliceComponent/ApiFetch'
import authReducer from "../SliceComponent/authSlice";
export const store = configureStore({
  reducer: {
    // employees: employeeSlice,
    employeesdata: Addemployee,
    ApidataFetch: ApiFetch,
    auth: authReducer,
  },
});
