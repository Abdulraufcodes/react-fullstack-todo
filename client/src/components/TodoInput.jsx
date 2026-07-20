function TodoInput({loading, error, seterror, input, saveTodo}){
    return(
        <>
            <div className="border flex justify-between rounded-full pl-2 bg-slate-900">
            <input type="text" className="outline-0 w-[80%] m-2" ref={input} onKeyDown={(e) => { if (e.key === 'Enter') { saveTodo() } }} onChange={() => { seterror('') }} />
            <button className={loading?' disabled:opacity-25 border border-black rounded-full px-4 bg-gray-400':"border border-black rounded-full px-4 bg-linear-to-tr from-blue-500 to-purple-600"} disabled={loading} onClick={() => { saveTodo() }} >{loading?'Addin...':'Add'}</button>
          </div>
          {error && <span className="text-red-700">{error}</span>}
        </>
    )
}

export default TodoInput