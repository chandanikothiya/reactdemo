import { DECREMENT_COUNT, INCREMENT_COUNT } from "../actiontype";

const initialstate = {
    count: 0
}

export const Counterreduce = (state = initialstate, action) => {
    //in action we get type,payload
    switch (action.type) {
        case INCREMENT_COUNT:
            return {
                count: state.count + 1
            }
        case DECREMENT_COUNT:
            return {
                count: state.count - 1
            }
        default: return state
    }
}