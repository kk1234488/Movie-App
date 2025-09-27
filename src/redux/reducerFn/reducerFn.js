import {
  SET_BANNER_DATA,
  SET_IMAGE_URL,
} from "../reduxConstants/reduxConstants";
import { initialState } from "../initialState/initialState";

export const reducerFn = (state = initialState, action) => {
  switch (action.type) {
    case SET_BANNER_DATA:
      return {
        ...state,
        bannerData: action.payload,
      };
    case SET_IMAGE_URL:
      return {
        ...state,
        imageUrl: action.payload,
      };

    default:
      return state;
  }
};
