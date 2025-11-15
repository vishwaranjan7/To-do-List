import Todo from "../Todo/Todo"

function TodoList({list,updateList}){
    
    return (
        <div>
       
        {list.length && 
        list.map(todo=><Todo 
        key={todo.id} 
        id={todo.id}
        isFinished={todo.finished} 
        todoData={todo.todoData}
        changeFinished= {(isFinished)=>{
            const newList= list.map(t=>{
                if(t.id ==todo.id){
                    todo.finished = isFinished
                }
                return t;
            })
            updateList(newList)
        }}
        />)}
             
        </div>
    )

}

export default TodoList;