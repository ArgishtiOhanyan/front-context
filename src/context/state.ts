import type { State } from "./types";

const initialState: State = {
    users: [
        {id: 101,name: "Tiko",salary: 130000, age: 20},
        {id: 102,name: "Mher",salary: 3000000, age: 25},
        {id: 103,name: "Vacho",salary: 150000, age: 30},
        {id: 104,name: "Hamo",salary: 170000, age: 28},
        {id: 105,name: "Vaxo",salary: 140000, age: 18},
    ],
    view: "grid"
}

export default initialState