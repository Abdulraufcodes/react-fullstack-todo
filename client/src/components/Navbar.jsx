import { useNavigate} from "react-router-dom"

function Navbar(){
    const navigate = useNavigate()
    const user = JSON.parse(localStorage.getItem('user'))
    const name = user?.name
    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')

        navigate('/login', {replace: true})
    }
    return(
        <>
            <div className="flex bg-purple-500 p-3">
                <div className="flex flex-1 justify-start ml-2 text-xl font-bold">
                    Todos
                </div>
                <div className="flex flex-1 justify-center">
                    Hello {name}!!
                </div>
                <div className="flex flex-1 justify-end">
                    <button className="bg-blue-600 rounded-lg px-3 py-1" onClick={handleLogout}>Logout</button>
                </div>
            </div>
        </>
    )
}

export default Navbar