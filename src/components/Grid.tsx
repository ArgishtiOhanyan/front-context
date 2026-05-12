import { useContext } from "react"
import { UserContext } from "../context/user-context"
import { UserItem } from "./UserItem"

export const Grid = () => {

    const context = useContext(UserContext)

    if(!context) return null

    const { state } = context

    return (
        <div>
            <h2>Grid View</h2>

            {
                state.users.map(user => (
                    <UserItem key={user.id} user={user} />
                ))
            }
        </div>
    )
}