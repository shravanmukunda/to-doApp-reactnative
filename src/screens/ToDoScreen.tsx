import React, {useCallback} from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity, ListRenderItem} from 'react-native';
import {useSharedValue, useAnimatedStyle, withSpring} from 'react-native-reanimated';
import Animated from 'react-native-reanimated';
import TodoItem from '../components/ToDoItem';
import {useTodoContext} from '../context/TodoContext';
import type {TodoScreenProps} from '../types/navigation';
import type {Todo} from '../types/todo';

const TodoScreen: React.FC<TodoScreenProps> = ({navigation}) => {
  const {state, toggleTodo} = useTodoContext();
  const buttonScale = useSharedValue(1);

  const animatedButtonStyle = useAnimatedStyle(() => {
    return {
      transform: [{scale: buttonScale.value}],
    };
  });

  const handleAddPress = useCallback(() => {
    buttonScale.value = withSpring(0.95, {}, () => {
      buttonScale.value = withSpring(1);
    });
    navigation.navigate('AddTodo', {});
  }, [buttonScale, navigation]);

  const handleToggleTodo = useCallback((id: string) => {
    toggleTodo(id);
  }, [toggleTodo]);

  const renderTodoItem: ListRenderItem<Todo> = useCallback(({item}) => (
    <TodoItem todo={item} onToggle={handleToggleTodo} />
  ), [handleToggleTodo]);

  return (
    <View style={styles.container}>
      <FlatList
        data={state.todos}
        keyExtractor={item => item.id}
        renderItem={renderTodoItem}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />
      
      <Animated.View style={[styles.addButton, animatedButtonStyle]}>
        <TouchableOpacity onPress={handleAddPress} style={styles.button}>
          <Text style={styles.buttonText}>+ Add Todo</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  list: {
    flex: 1,
    padding: 16,
  },
  addButton: {
    margin: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TodoScreen;
