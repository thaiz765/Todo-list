const input= document.getElementById('todo-input');
const addBtn=document.getElementById('add-btn');
const todolist = document.getElementById('todo-list');

const saved = localStorage.getItem('todos');
const todos = saved?JSON.parse(saved): [];

function saveTodos(){
    localStorage.setItem('todos', JSON.stringify(todos));
}

function createTodoNode(todo,index){
    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener('change',() =>{
        todo.completed = checkbox.checked;

        textSpan.style.textDecoration = todo.completed? 'line-through' : "";
        saveTodos();
        
    })

    const textSpan = document.createElement('span');
    textSpan.textContent = todo.text;
     if(todo.completed){
        textSpan.style.textDecoration = todo.completed? 'line-through' : "";
     }

    textSpan.addEventListener('dblclick',() =>{
        const newText = prompt("Edit todo",todo.text);

        if(newText !==  null){
            todo.text = newText.trim();
            textSpan.textContent = todo.text;
            saveTodos();

        }
   })

    const delbtn = document.createElement('button');
    delbtn.textContent = "delete";
    delbtn.addEventListener("click",() =>{
        todos.splice(index,1);
        render();
        saveTodos();

    })

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(delbtn);
    return li;

}

function render(){
    todolist.innerHTML = "";

    todos.forEach((todo,index) =>{
    const node= createTodoNode(todo,index);
    todolist.appendChild(node);
    })
}

function addTodo(){
    const text = input.value.trim();
    if(!text){
        return
    }

    todos.push({text:text,completed:false});
    input.value='';
    render();
    saveTodos();
}

addBtn.addEventListener("click",addTodo);
input.addEventListener("keydown",(e) =>{
    if(e.key === "Enter"){
        addTodo();
    }
});
render();

