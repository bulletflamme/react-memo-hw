import MemoTask from './components/MemoTask';
import CallbackTask from './components/CallbackTask';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Хуки мемоизации</h1>

      <MemoTask />
      <CallbackTask />
    </div>
  );
}

export default App;
