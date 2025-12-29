import { combineReducers } from "@reduxjs/toolkit";
import { Counterreduce } from "./counter2.reducer";

export const rootReducer = combineReducers({
    count: Counterreduce
})