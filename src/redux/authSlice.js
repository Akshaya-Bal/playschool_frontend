import { createSlice } from '@reduxjs/toolkit';

// ✅ Load initial values from sessionStorage
const token = sessionStorage.getItem('token');
const role = sessionStorage.getItem('role'); // 'admin', 'teacher', 'parent'
const userId = sessionStorage.getItem('userId');

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: !!token,
    token: token || null,
    role: role || null,
    userId: userId || null,
  },
  reducers: {
    // ✅ When login succeeds
    loginSuccess: (state, action) => {
      const { token, role, userId } = action.payload;

      state.isAuthenticated = true;
      state.token = token;
      state.role = role;
      state.userId = userId;

      // ✅ Persist login info in sessionStorage
      sessionStorage.setItem('token', token);
      sessionStorage.setItem('role', role);
      sessionStorage.setItem('userId', userId);
    },

    // ✅ When user logs out
    logout: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.role = null;
      state.userId = null;

      sessionStorage.removeItem('token');
      sessionStorage.removeItem('role');
      sessionStorage.removeItem('userId');
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
