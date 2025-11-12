import React, { useState } from 'react';
import './App.css';
import TodoBoard from './component/TodoBoard';

// 기능 요약:
// 1️⃣ 인풋창 + 추가 버튼으로 아이템 추가
// 2️⃣ 각 아이템 옆에 삭제 버튼
// 3️⃣ 전체 삭제 버튼으로 전체 초기화

function App() {
  const [inputValue, setInputValue] = useState('');
  const [todoList, setTodoList] = useState([]);

  // 항목 추가
  const addItem = () => {
    if (inputValue.trim() === '') return;
    setTodoList([...todoList, inputValue]);
    setInputValue('');
  };

  // 특정 항목 삭제
  const deleteItem = (index) => {
    setTodoList(todoList.filter((_, i) => i !== index));
  };

  // 전체 삭제
  const clearAll = () => {
    setTodoList([]);
  };

  return (
    <main>
      <input
        value={inputValue}
        type="text"
        onChange={(event) => setInputValue(event.target.value)}
        placeholder="할 일을 입력하세요"
      />
      <button onClick={addItem}>추가</button>
      <button onClick={clearAll}>전체 삭제</button>

      <TodoBoard todoList={todoList} onDelete={deleteItem} />
    </main>
  );
}

export default App;
