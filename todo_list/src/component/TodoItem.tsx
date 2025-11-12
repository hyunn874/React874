import React from 'react';

function TodoItem({ item, index, onDelete }) {
  return (
    <div className="todo-item">
      {item}
      <button onClick={() => onDelete(index)}>삭제</button>
    </div>
  );
}

export default TodoItem;
