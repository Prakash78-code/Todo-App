import { useState } from "react";

function AddTodo({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (text === "") {
      return;
    }

    onAdd(text);  
    setText("");   
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={function(e) { setText(e.target.value); }}
        placeholder="Naya todo likho"
      />
      <button type="submit">Add</button>
    </form>
  );
}
export default AddTodo;
