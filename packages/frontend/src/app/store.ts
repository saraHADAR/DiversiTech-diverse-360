import apiSlice  from "../app/apiSlice";
import { configureStore } from '@reduxjs/toolkit';
import jobsSlice from "../features/jobs/jobsSlice";
const store = configureStore({
    reducer: {
        [jobsSlice.name]: jobsSlice.reducer,
        [apiSlice.reducerPath]: apiSlice.reducer,
    },
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware().concat(apiSlice.middleware);
    },
});

export default store;

