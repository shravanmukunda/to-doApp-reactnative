import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import TodoScreen from '../screens/ToDoScreen';
import AddTodoScreen from '../screens/AddTodoScreen';
import type {TodoStackParamList} from '../types/navigation';

const Stack = createNativeStackNavigator<TodoStackParamList>();

const TodoStack: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="TodoList"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen 
        name="TodoList" 
        component={TodoScreen}
      />
      <Stack.Screen 
        name="AddTodo" 
        component={AddTodoScreen}
        options={{
          presentation: 'modal',
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default TodoStack;
