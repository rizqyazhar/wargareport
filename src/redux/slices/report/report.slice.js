import { createSlice } from "@reduxjs/toolkit";

const initialState = { reports: [] };

const reportsSlice = createSlice({
  name: "reports",
  initialState,
  reducers: {
    addReport: (prevState, { payload }) => {
      return {
        ...prevState,
        reports: [...prevState.reports, payload.formReport],
      };
    },
  },
});

export const { addReport } = reportsSlice.actions;

export default reportsSlice.reducer;
