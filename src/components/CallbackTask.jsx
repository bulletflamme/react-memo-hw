import React, { useState, useCallback, memo } from 'react';

const LogButton = memo(function LogButton({ onClick }) {
  console.log('Отрисовка LogButton');
  return <button onClick={onClick}>Добавить лог</button>;
});

function CallbackTask() {
  const [count, setCount] = useState(0);
  const [logs, setLogs] = useState([]);

  const handleAddLog = useCallback(() => {
    const newLog = `Лог создан в ${new Date().toLocaleTimeString()}`;
    setLogs((prevLogs) => [...prevLogs, newLog]);
  }, []);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div className="task">
      <h2>useCallback</h2>

      <h3>Счетчик: {count}</h3>
      <button onClick={handleIncrement}>Увеличить</button>
      <hr />

      <LogButton onClick={handleAddLog} />

      <ul>
        {logs.map((log, index) => (
          <li key={index}>{log}</li>
        ))}
      </ul>
    </div>
  );
}

export default CallbackTask;
