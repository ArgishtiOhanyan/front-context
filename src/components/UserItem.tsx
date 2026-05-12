import { useContext } from "react"
import type { User } from "../context/types"
import { UserContext } from "../context/user-context"

interface Props {
    user: User
}

export const UserItem = ({ user }: Props) => {

    const context = useContext(UserContext)

    if(!context) return null

    const { dispatch } = context

    return (
        <div>
            <h3>{user.name}</h3>

            <p>Salary: {user.salary}</p>

            <p>Age: {user.age}</p>

            <button
                onClick={() => dispatch({
                    type: "SALARY_UP",
                    payload: user.id
                })}
            >
                Salary Up
            </button>

            <button
                onClick={() => dispatch({
                    type: "SALARY_DOWN",
                    payload: user.id
                })}
            >
                Salary Down
            </button>

            <button
                onClick={() => dispatch({
                    type: "DELETE_USER",
                    payload: user.id
                })}
            >
                Delete
            </button>
        </div>
    )
}