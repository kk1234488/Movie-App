import { createStore } from "redux";
import { reducerFn } from "../reducerFn/reducerFn";

export const store = createStore(reducerFn);
