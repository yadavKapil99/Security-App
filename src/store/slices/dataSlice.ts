import { createSlice } from "@reduxjs/toolkit";

const dataSlice = createSlice({
  name: "securityData",
  initialState: {
    userId: "123e4567-e89b-12d3-a456-426614174000",
    location: {},
    devMode: {},
    vpn: {},
    ip: {},
    deviceInfo: {},
    appList: [
      { name: "WhatsApp", installed: true },
      { name: "Amazon", installed: true },
      { name: "Groww", installed: false },
    ],
  },
  reducers: {
    setUser: (state, action) => {
      state.userId = action.payload;
    },
    setLocation: (state, action) => {
      state.location = action.payload;
    },
    setDevMode: (state, action) => {
      state.devMode = action.payload;
    },
    setVpn: (state, action) => {
      state.vpn = action.payload;
    },
    setIp: (state, action) => {
      state.ip = action.payload;
    },
    setDeviceInfo: (state, action) => {
      state.deviceInfo = action.payload;
    },
    setAppList: (state, action) => {
      state.appList = action.payload;
    },
  },
});

export const {
  setUser,
  setLocation,
  setDevMode,
  setVpn,
  setIp,
  setDeviceInfo,
  setAppList,
} = dataSlice.actions;
export default dataSlice.reducer;
