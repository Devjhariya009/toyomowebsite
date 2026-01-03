import { createSlice } from '@reduxjs/toolkit';

const storedUser = localStorage.getItem('user');
const storedToken = localStorage.getItem('token');

const initialState = {
  user: null,
  response: storedUser ? JSON.parse(storedUser) : null,
  token: storedToken || null,
  loading: false,
  error: null,
  callTimes: 0,
  message: '',
  isLogin: !!storedUser
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    signup: (state) => {
      state.loading = true;
      state.callTimes++;
    },
    signin: (state) => {
      state.loading = true;
      state.callTimes++;
    },
    otpverification: (state) => {
      state.loading = true;
    },
    getoneuser: (state) => {
      state.callTimes++;
    },
    successLogin: (state, { payload }) => {
      const userData = payload?.data;
      const token = userData?.access_token;

      if (userData && token) {
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', token);

        state.response = userData;
        state.token = token;
        state.isLogin = true;
      }

      state.loading = false;
      state.error = null;
      state.message = payload?.message || 'Login successful';
    },
    success: (state, { payload }) => {
      state.response = payload?.data || null;
      state.token = payload?.data?.access_token || null;
      state.isLogin = !!payload?.data;
      state.loading = false;
      state.error = null;
      state.message = payload?.message || 'Success';
    },
    failed: (state, { payload }) => {
      state.error = true;
      state.loading = false;
      state.message = payload?.message || payload?.data?.message || 'Something went wrong';
    },
    logout: (state) => {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      state.response = [];
      state.loading = false;
      state.message = 'Logout Successfully';
      state.isLogin = false;
      state.error = null;
    },
    // The updated updateProfile reducer
    updateProfile: (state, action) => {
      // Merge the updated data into the existing user object
      state.response = {
        ...state.response,
        ...action.payload.data,
      };
      // Update local storage to keep the data persistent on refresh
      localStorage.setItem('user', JSON.stringify(state.response));
      state.loading = false;
      state.message = 'Profile updated successfully';
    },
  },
});

export const {
  signup,
  signin,
  success,
  failed,
  logout,
  otpverification,
  successLogin,
  getoneuser,
  updateProfile,
} = userSlice.actions;

export default userSlice.reducer;