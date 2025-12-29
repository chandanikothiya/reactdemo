import { DECREMENT_COUNT, INCREMENT_COUNT } from "../actiontype"

export const increment = () => (dispatch) => {
    dispatch({ type: INCREMENT_COUNT }) //jyare action mathi reducre ma java hoi tyare dispatch ma object pass thay and object ma 2 key value aave 1 .type,2.payload=(value je fuction mati male ) and value first (n) am male
}

export const decrement = () => (dispatch) => {
    dispatch({ type: DECREMENT_COUNT })
}