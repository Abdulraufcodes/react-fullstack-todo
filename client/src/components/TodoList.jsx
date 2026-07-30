
function TodoList({todos, ToggleTodo, editingId, editText, editinput, seteditText, seteditingId, updateTodo, delTodo}){
  console.log(todos)
    return(
        <>
            <div className="mt-3 border border-white rounded-2xl p-2">
            <ul>
              {todos.length == 0 && <p className="text-xl">No todos yet</p>}
              {todos.map((todo) => {
                return <li key={todo._id} className=" flex gap-3 mt-2">
                  <div className="flex justify-between w-full">
                    <div className="">
                      <input className="mr-2 rounded-full" type="checkbox" checked={todo.isCompleted} onChange={() => { ToggleTodo(todo) }} />

                      {editingId === todo._id
                        ? <input type="text" value={editText} ref={editinput} onChange={(e) => { seteditText(e.target.value) }} onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            updateTodo(todo)
                          }
                        }} />
                        : <span className={todo.isCompleted ? 'line-through' : ''} onDoubleClick={() => { seteditingId(todo._id), seteditText(todo.desc) }}>{todo.desc}</span>
                      }
                    </div>
                    <div><button className="cursor-pointer" onClick={() => { delTodo(todo) }}>&#215;</button></div>
                  </div>
                </li>
              })}
            </ul>
          </div>
        </>
    )
}

export default TodoList