let todos = [
  { id: 1, text: "My Phone",done: false },
  { id: 2, text: "What are you doing", done: false },
  { id: 3, text: "What is this", done: false },
];
export function getTodos() {
  return [...todos]; 
}
export function addTodo(newTodo) {
  todos.push(newTodo);
}
export function deleteTodo(id) {
  todos = todos.filter(function(todo) {
    return todo.id !== id;
  });
}
