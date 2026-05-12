import type { Dispatch } from "react"

export interface User {
    id: number
    name: string
    salary: number
    age: number
}

export interface State {
    users: User[]
    view: "grid" | "table"
}

export interface Context {
    state: State
    dispatch: Dispatch<Action>
}

export type Action =
| {
    type: "ADD_USER"
    payload: User
}
| {
    type: "DELETE_USER"
    payload: number
}
| {
    type: "SALARY_UP"
    payload: number
}
| {
    type: "SALARY_DOWN"
    payload: number
}
| {
    type: "CHANGE_VIEW"
    payload: "grid" | "table"
}