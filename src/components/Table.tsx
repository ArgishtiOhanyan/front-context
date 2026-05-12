import { useContext } from "react"
import { UserContext } from "../context/user-context"

export const Table = () => {

    const context = useContext(UserContext)

    if(!context) return null

    const { state, dispatch } = context

    return (
        <table border={1}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Salary</th>
                    <th>Age</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {
                    state.users.map(user => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.salary}</td>
                            <td>{user.age}</td>

                            <td>
                                <button
                                    onClick={() => dispatch({
                                        type: "SALARY_UP",
                                        payload: user.id
                                    })}
                                >
                                    +
                                </button>

                                <button
                                    onClick={() => dispatch({
                                        type: "SALARY_DOWN",
                                        payload: user.id
                                    })}
                                >
                                    -
                                </button>

                                <button
                                    onClick={() => dispatch({
                                        type: "DELETE_USER",
                                        payload: user.id
                                    })}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    )
}