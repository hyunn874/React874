import React from 'react';
import TodoItem from './TodoItem';

function TodoBoard({ todoList, onDelete }) {
  return (
    <div>
      {todoList.map((item, index) => (
        <TodoItem key={index} item={item} index={index} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default TodoBoard;
