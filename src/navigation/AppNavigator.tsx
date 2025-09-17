import React from 'react';
import DrawerNavigator from './DrawerNavigator';
import {TodoProvider} from '../context/TodoContext';

const AppNavigator: React.FC = () => {
  return (
    <TodoProvider>
      <DrawerNavigator />
    </TodoProvider>
  );
};

export default AppNavigator;