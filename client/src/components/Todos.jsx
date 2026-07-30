import { useRef, useState, useEffect } from "react"
import TodoInput from "./TodoInput"
import TodoList from "./TodoList"
import { useNavigate } from "react-router-dom"

function Todos() {

    const [todos, settodos] = useState([])
    //states for inline editing
    const [editingId, seteditingId] = useState(null)
    const [editText, seteditText] = useState('')
    //state for error message
    const [error, seterror] = useState('')
    //state for loading
    const [loading, setLoading] = useState(false)

    const input = useRef(null)
    //ref for editing todo
    const editinput = useRef()

    //getting token from localstorage
    const token = localStorage.getItem('token')

    const navigate = useNavigate()

    useEffect(() => {
        getTodos()
    }, [])

    //useEffect to focus on todo
    useEffect(() => {
        if (editingId !== null) {
            editinput.current.focus()
        }
    }, [editingId])

    async function saveTodo() {
        try {
            if (input.current.value.trim() === '') {
                seterror('enter a todo to save')
                return
            } else {
                seterror('')
                setLoading(true)
                let response = await fetch('http://localhost:3000/todos', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                    body: JSON.stringify({
                        'desc': input.current.value
                    })
                })
                //handling expired tokens
                if (response.status === 401) {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    navigate("/login", { replace: true });
                    return;
                }

                input.current.value = ''
                let data = await response.text()
                getTodos()
            }
        }
        catch (err) {
            console.log(err)
            // seterror(err)
        }
        finally {
            setLoading(false)
        }
    }

    async function getTodos() {
        try {
            seterror('')
            let response = await fetch('http://localhost:3000/todos', {
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
            })
            //handling expired tokens
            if (response.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login", { replace: true });
                return;
            }
            let todos = await response.json()
            settodos(todos)
        }
        catch (err) {
            console.log(err)
            seterror('unable to fetch todos ...')
        }
    }

    async function delTodo(todo) {
        try {
            seterror('')
            let response = await fetch(`http://localhost:3000/todos/${todo._id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` }
            })
            //handling expired tokens
            if (response.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login", { replace: true });
                return;
            }
            getTodos()
            let data = await response.text()
            console.log(data)
        }
        catch (err) {
            console.log(err)
            seterror('unable to delete todo ...')
        }
    }

    async function ToggleTodo(todo) {
        try {
            seterror('')
            let response = await fetch(`http://localhost:3000/todos/${todo._id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify({
                    'isCompleted': !todo.isCompleted
                })
            })
            //handling expired tokens
            if (response.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login", { replace: true });
                return;
            }
            let data = await response.text()
            console.log(data)
            getTodos()
        }
        catch (err) {
            console.log(err)
            seterror('unable to do the changes...')
        }
    }

    //for editing through prompt window
    // async function updateTodo(todo) {
    //   let newtext = prompt('Enter you todo here : ', todo.desc)

    //   if (newtext !== null) {
    //     let response = await fetch(`http://localhost:3000/todos/${todo._id}`, {
    //       method: 'PATCH',
    //       headers: { 'Content-Type': 'application/json' },
    //       body: JSON.stringify({
    //         'desc': newtext
    //       })
    //     })
    //     let data = await response.text()
    //     console.log(data)
    //     getTodos()
    //   }

    // }

    async function updateTodo(todo) {
        try {
            seterror('')
            if (editText !== '') {
                let response = await fetch(`http://localhost:3000/todos/${todo._id}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                    body: JSON.stringify({
                        'desc': editText
                    })
                })
                //handling expired tokens
                if (response.status === 401) {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    navigate("/login", { replace: true });
                    return;
                }
                let data = await response.text()
                console.log(data)
                seteditingId(null)
                seteditText('')
                getTodos()
            }
        }
        catch (err) {
            console.log(err)
            seterror('unable to performe changes ...')
        }
    }


    return (
        <>
            <div className="min-h-screen flex justify-center items-center text-l md:text-xl md:items-start ">
                <div className="min-h-[90vh] md:min-h-[60vh] md:h-fit min-w-[90vw] md:min-w-0 md:w-[50vw] flex flex-col p-8 border border-white bg-slate-800 text-white rounded-3xl md:mt-20">
                    <TodoInput
                        input={input}
                        saveTodo={saveTodo}
                        error={error}
                        loading={loading}
                        seterror={seterror}
                    />

                    <TodoList
                        todos={todos}
                        ToggleTodo={ToggleTodo}
                        editingId={editingId}
                        editText={editText}
                        editinput={editinput}
                        seteditText={seteditText}
                        seteditingId={seteditingId}
                        updateTodo={updateTodo}
                        delTodo={delTodo}
                    />

                </div>
            </div>


        </>
    )
}

export default Todos