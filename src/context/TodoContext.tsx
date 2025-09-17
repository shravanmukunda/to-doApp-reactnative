import React, {createContext, useContext, useReducer, ReactNode} from 'react';
import type {Todo} from '../types/todo';

interface TodoState {
  todos: Todo[];
  completedTodos: Todo[];
}

type TodoAction =
  | {type: 'ADD_TODO'; payload: {text: string}}
  | {type: 'TOGGLE_TODO'; payload: {id: string}}
  | {type: 'DELETE_TODO'; payload: {id: string}}
  | {type: 'UPDATE_TODO'; payload: {id: string; text: string}}
  | {type: 'CLEAR_COMPLETED'};

interface TodoContextType {
  state: TodoState;
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  updateTodo: (id: string, text: string) => void;
  clearCompleted: () => void;
}

const TodoContext = createContext<TodoContextType | null>(null);

const todoReducer = (state: TodoState, action: TodoAction): TodoState => {
  switch (action.type) {
    case 'ADD_TODO': {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: action.payload.text,
        completed: false,
        createdAt: new Date(),
      };
      return {
        ...state,
        todos: [...state.todos, newTodo],
      };
    }
    case 'TOGGLE_TODO': {
      const {id} = action.payload;
      const todoIndex = state.todos.findIndex(todo => todo.id === id);
      
      if (todoIndex !== -1) {
        const todo = state.todos[todoIndex];
        const updatedTodo = {
          ...todo,
          completed: !todo.completed,
          completedAt: !todo.completed ? new Date() : undefined,
        };

        const newTodos = state.todos.filter(t => t.id !== id);
        const newCompletedTodos = updatedTodo.completed 
          ? [...state.completedTodos, updatedTodo]
          : state.completedTodos.filter(t => t.id !== id);

        return {
          todos: updatedTodo.completed ? newTodos : [...newTodos, updatedTodo],
          completedTodos: newCompletedTodos,
        };
      }

      const completedIndex = state.completedTodos.findIndex(todo => todo.id === id);
      if (completedIndex !== -1) {
        const todo = state.completedTodos[completedIndex];
        const updatedTodo = {
          ...todo,
          completed: false,
          completedAt: undefined,
        };

        return {
          todos: [...state.todos, updatedTodo],
          completedTodos: state.completedTodos.filter(t => t.id !== id),
        };
      }

      return state;
    }
    case 'DELETE_TODO': {
      const {id} = action.payload;
      return {
        todos: state.todos.filter(todo => todo.id !== id),
        completedTodos: state.completedTodos.filter(todo => todo.id !== id),
      };
    }
    case 'UPDATE_TODO': {
      const {id, text} = action.payload;
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === id ? {...todo, text} : todo
        ),
        completedTodos: state.completedTodos.map(todo =>
          todo.id === id ? {...todo, text} : todo
        ),
      };
    }
    case 'CLEAR_COMPLETED': {
      return {
        ...state,
        completedTodos: [],
      };
    }
    default:
      return state;
  }
};

const initialState: TodoState = {
  todos: [
    {
      id: '1',
      text: 'Learn React Native with TypeScript',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: '2',
      text: 'Build Todo App',
      completed: false,
      createdAt: new Date(),
    },
  ],
  completedTodos: [],
};

interface TodoProviderProps {
  children: ReactNode;
}

export const TodoProvider: React.FC<TodoProviderProps> = ({children}) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  const addTodo = (text: string) => {
    dispatch({type: 'ADD_TODO', payload: {text}});
  };

  const toggleTodo = (id: string) => {
    dispatch({type: 'TOGGLE_TODO', payload: {id}});
  };

  const deleteTodo = (id: string) => {
    dispatch({type: 'DELETE_TODO', payload: {id}});
  };

  const updateTodo = (id: string, text: string) => {
    dispatch({type: 'UPDATE_TODO', payload: {id, text}});
  };

  const clearCompleted = () => {
    dispatch({type: 'CLEAR_COMPLETED'});
  };

  const value: TodoContextType = {
    state,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    clearCompleted,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export const useTodoContext = (): TodoContextType => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodoContext must be used within a TodoProvider');
  }
  return context;
};