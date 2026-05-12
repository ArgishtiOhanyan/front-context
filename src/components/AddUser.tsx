import { useContext, useState } from "react"
import { UserContext } from "../context/user-context"

export const AddUser = () => {

    const context = useContext(UserContext)

    const [name, setName] = useState("")
    const [salary, setSalary] = useState(0)
    const [age, setAge] = useState(0)

    if(!context) return null

    const { dispatch } = context

    function addUser(){

        if(!name || salary <= 0 || age <= 0){
            alert("Fill inputs")
            return
        }

        const newUser = {
            id: Math.random(),
            name,
            salary,
            age
        }

        dispatch({
            type: "ADD_USER",
            payload: newUser
        })

        setName("")
        setSalary(0)
        setAge(0)
    }

    return (
        <div>
            <h2>Add User</h2>

            <input
                type="text"
                placeholder="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="number"
                placeholder="salary"
                value={salary}
                onChange={(e) => setSalary(Number(e.target.value))}
            />

            <input
                type="number"
                placeholder="age"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
            />

            <button onClick={addUser}>
                Add
            </button>
        </div>
    )
}