import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    userInfo:localStorage.getItem('userInfo')? JSON.parse(localStorage.getItem('userInfo')) :{},
    token: localStorage.getItem('token')? JSON.parse(localStorage.getItem('token')) :'' ,
    name: localStorage.getItem('name')? JSON.parse(localStorage.getItem('name')) :'',  
    isAuthenticated: !!JSON.parse(localStorage.getItem('token')),
   
     },
  reducers: {
    setCredentials: (state, action) => {
      const { userData, token } = action.payload;
      //console.log('in set creditionals',userData) ;
      state.userInfo = userData;
      state.token = token;
      state.name=userData.username ;
      state.isAuthenticated = true;
      localStorage.setItem('token', JSON.stringify(token));
      localStorage.setItem('name', JSON.stringify(userData.username));
      localStorage.setItem('userInfo', JSON.stringify(userData));
      
      
    },
    logout: (state) => {
      state.userInfo = {};
      state.token = null;
      state.name =null ;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
      localStorage.removeItem('name');
          
    },

    
    updateUser: (state, action) => {
      state.userInfo = action.payload;
    },
    clearError: (state) => {
      state.error = null;},
  },
      deleteUser: (state) => {
      state.userInfo = null;
      state.token = null;
      state.name =null ;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
      localStorage.removeItem('name');
      
    },
});

export const { setCredentials, logout, updateUser ,clearError,deleteUser,setProductFilters} = authSlice.actions;
export default authSlice.reducer;