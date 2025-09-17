import React, {useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ListRenderItem,
  Alert,
} from 'react-native';
import {useSharedValue, useAnimatedStyle, withSpring} from 'react-native-reanimated';
import Animated from 'react-native-reanimated';
import TodoItem from '../components/ToDoItem';
import {useTodoContext} from '../context/TodoContext';
import type {CompletedScreenProps} from '../types/navigation';
import type {Todo} from '../types/todo';

const CompletedScreen: React.FC<CompletedScreenProps> = () => {
  const {state, toggleTodo, clearCompleted} = useTodoContext();
  const buttonScale = useSharedValue(1);

  const animatedButtonStyle = useAnimatedStyle(() => {
    return {
      transform: [{scale: buttonScale.value}],
    };
  });

  const handleClearCompleted = useCallback(() => {
    if (state.completedTodos.length === 0) return;

    buttonScale.value = withSpring(0.95, {}, () => {
      buttonScale.value = withSpring(1);
    });

    Alert.alert(
      'Clear Completed',
      'Are you sure you want to clear all completed todos?',
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Clear', style: 'destructive', onPress: clearCompleted},
      ]
    );
  }, [state.completedTodos.length, buttonScale, clearCompleted]);

  const renderCompletedItem: ListRenderItem<Todo> = useCallback(({item}) => (
    <TodoItem todo={item} onToggle={toggleTodo} />
  ), [toggleTodo]);

  if (state.completedTodos.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No completed todos yet!</Text>
        <Text style={styles.emptySubtext}>
          Complete some todos to see them here.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Completed ({state.completedTodos.length})
        </Text>
      </View>

      <FlatList
        data={state.completedTodos}
        keyExtractor={item => item.id}
        renderItem={renderCompletedItem}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />

      <Animated.View style={[styles.clearButton, animatedButtonStyle]}>
        <TouchableOpacity 
          onPress={handleClearCompleted} 
          style={[
            styles.button,
            state.completedTodos.length === 0 && styles.buttonDisabled
          ]}
          disabled={state.completedTodos.length === 0}
        >
          <Text style={styles.buttonText}>Clear Completed</Text>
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
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  clearButton: {
    margin: 16,
  },
  button: {
    backgroundColor: '#FF3B30',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CompletedScreen;
