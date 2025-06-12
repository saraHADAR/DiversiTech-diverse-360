import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,  // או כל ערך התחלתי רלוונטי אחר
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // פה תוכל להוסיף פעולות בהמשך
  },
});

export default authSlice;
