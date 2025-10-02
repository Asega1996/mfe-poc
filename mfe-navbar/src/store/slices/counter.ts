import { createSlice } from '@reduxjs/toolkit';

const initialState = { count: 0 };

export const counterReducer = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        incrementCounter: state => { state.count += 1 },
        resetCounter: state => { state.count = 0 },
    }
});

export const { incrementCounter, resetCounter } = counterReducer.actions;

export default counterReducer.reducer;