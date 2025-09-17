import React, {useState, useCallback} from 'react';
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Switch,
  Alert,
  ScrollView,
} from 'react-native';
import {useSharedValue, useAnimatedStyle, withSpring} from 'react-native-reanimated';
import {useTodoContext} from '../context/TodoContext';
import type {SettingsScreenProps} from '../types/navigation';

const SettingsScreen: React.FC<SettingsScreenProps> = () => {
  const {state, clearCompleted} = useTodoContext();
  
  const buttonScale = useSharedValue(1);

  const animatedButtonStyle = useAnimatedStyle(() => {
    return {
      transform: [{scale: buttonScale.value}],
    };
  });

  const handleClearAll = useCallback(() => {
    buttonScale.value = withSpring(0.95, {}, () => {
      buttonScale.value = withSpring(1);
    });

    Alert.alert(
      'Clear All Data',
      'This will delete all your todos. This action cannot be undone.',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Clear All', 
          style: 'destructive', 
          onPress: () => {
            clearCompleted();
            Alert.alert('Success', 'All data has been cleared.');
          }
        },
      ]
    );
  }, [buttonScale, clearCompleted]);

  const SettingRow: React.FC<{
    title: string;
    subtitle?: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
  }> = ({title, subtitle, value, onValueChange}) => (
    <SafeAreaView style={styles.settingRow}>
      <SafeAreaView style={styles.settingText}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </SafeAreaView>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{false: '#767577', true: '#007AFF'}}
        thumbColor={value ? '#fff' : '#f4f3f4'}
      />
    </SafeAreaView>
  );

  const StatRow: React.FC<{label: string; value: number}> = ({label, value}) => (
    <SafeAreaView style={styles.statRow}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </SafeAreaView>
  );

  return (
    <ScrollView style={styles.container}>
      <SafeAreaView style={styles.section}>
        <Text style={styles.sectionTitle}>Statistics</Text>
        <SafeAreaView style={styles.statsContainer}>
          <StatRow label="Active Todos" value={state.todos.length} />
          <StatRow label="Completed Todos" value={state.completedTodos.length} />
          <StatRow 
            label="Total Todos" 
            value={state.todos.length + state.completedTodos.length} 
          />
        </SafeAreaView>
      </SafeAreaView>

      <SafeAreaView style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <SafeAreaView style={styles.aboutContainer}>
          <Text style={styles.aboutText}>Todo App</Text>
        </SafeAreaView>
      </SafeAreaView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 8,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  statsContainer: {
    gap: 8,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  statLabel: {
    fontSize: 16,
    color: '#666',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    color: '#333',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  actionRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  actionText: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 2,
  },
  actionSubtext: {
    fontSize: 14,
    color: '#666',
  },
  dangerAction: {
    borderBottomWidth: 0,
  },
  dangerText: {
    color: '#FF3B30',
  },
  aboutContainer: {
    alignItems: 'center',
    gap: 4,
  },
  aboutText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default SettingsScreen;
