import type { Action, State } from "./types";

export const reducer = (state: State, action: Action): State => {

    switch(action.type){

        case "ADD_USER":
            return {
                ...state,
                users: [...state.users, action.payload]
            }

        case "DELETE_USER":
            return {
                ...state,
                users: state.users.filter(user => user.id !== action.payload)
            }

        case "SALARY_UP":
            return {
                ...state,
                users: state.users.map(user => {
                    if(user.id === action.payload){
                        return {
                            ...user,
                            salary: user.salary + 10000
                        }
                    }

                    return user
                })
            }

        case "SALARY_DOWN":
            return {
                ...state,
                users: state.users.map(user => {
                    if(user.id === action.payload){
                        return {
                            ...user,
                            salary: user.salary - 10000
                        }
                    }

                    return user
                })
            }

        case "CHANGE_VIEW":
            return {
                ...state,
                view: action.payload
            }

        default:
            return state
    }
}