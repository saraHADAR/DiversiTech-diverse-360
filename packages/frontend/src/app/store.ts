
import apiSlice  from "../app/apiSlice";
import { configureStore } from '@reduxjs/toolkit';
import jobsSlice from "../features/jobs/jobsSlice";
import { authApi } from '../features/auth/authApi';
import authReducer from '../features/auth/authSlice';
const store = configureStore({
    reducer: {
        [jobsSlice.name]: jobsSlice.reducer,
        [apiSlice.reducerPath]: apiSlice.reducer,
        auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    },
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware().concat(apiSlice.middleware).concat(authApi.middleware);
    },
});

export default store;

