import { Provider } from 'react-redux';
import { store } from './app/store';
import AddTodo from './components/AddTodo';
import Todos from './components/Todos';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-gray-900 text-white p-8">
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8">Todo App</h1>
          <AddTodo />
          <Todos />
        </div>
      </div>
    </Provider>
  );
}

export default App;
