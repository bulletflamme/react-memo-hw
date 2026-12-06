import React, { useState, memo } from 'react';

const RegularComponent = memo(function RegularComponent({ name }) {
  console.log('RegularComponent перерисован');
  return <div>Привет, {name}!</div>;
});

function MemoTask() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('Иван');

  return (
    <div className="task">
      <h2>memo</h2>

      <div className="buttons">
        <button onClick={() => setCount(count + 1)}>
          Увеличить счетчик: {count}
        </button>
        <button onClick={() => setName(name === 'Иван' ? 'Мария' : 'Иван')}>
          Сменить имя: {name}
        </button>
      </div>

      <div className="regular-box">
        <h3>Обычный компонент:</h3>
        <RegularComponent name={name} />
      </div>
    </div>
  );
}

export default MemoTask;
