import React, {useCallback} from 'react';
import {Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useSharedValue, useAnimatedStyle, withTiming} from 'react-native-reanimated';
import Animated from 'react-native-reanimated';
import type {TodoItemProps} from '../types/todo';

const TodoItem: React.FC<TodoItemProps> = ({todo, onToggle}) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{scale: scale.value}],
    };
  });

  const handlePress = useCallback(() => {
    scale.value = withTiming(0.95, {duration: 100}, () => {
      scale.value = withTiming(1, {duration: 100});
    });
    onToggle(todo.id);
  }, [scale, onToggle, todo.id]);

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <TouchableOpacity onPress={handlePress} style={styles.item}>
        <Text style={[styles.text, todo.completed && styles.completed]}>
          {todo.text}
        </Text>
        <Text style={styles.timestamp}>
          {todo.createdAt.toLocaleDateString()}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  item: {
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  text: {
    fontSize: 16,
    marginBottom: 4,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#8E8E93',
  },
  timestamp: {
    fontSize: 12,
    color: '#8E8E93',
  },
});

export default TodoItem;