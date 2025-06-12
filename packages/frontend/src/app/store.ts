import apiSlice  from "../app/apiSlice";
import { configureStore } from '@reduxjs/toolkit';
import jobsSlice from "../features/jobs/jobsSlice";
import authSlice from "../features/auth/authSlice";  // <-- הוספה חשובה

const store = configureStore({
    reducer: {
        [jobsSlice.name]: jobsSlice.reducer,
        [apiSlice.reducerPath]: apiSlice.reducer,
        [authSlice.name]: authSlice.reducer,
    },
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware().concat(apiSlice.middleware);
    },
});

export type RootState = ReturnType<typeof store.getState>;

export default store;
