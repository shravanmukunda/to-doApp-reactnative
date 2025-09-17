import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Platform} from 'react-native';
import TodoStack from './ToDoStack';
import CompletedScreen from '../screens/CompletedScreen';
import SettingsScreen from '../screens/SettingsScreen';
import type {BottomTabParamList} from '../types/navigation';
import {TodoTabIcon, CompletedTabIcon, SettingsTabIcon} from '../components/TabIcon';

const Tab = createBottomTabNavigator<BottomTabParamList>();

const BottomTabNavigator: React.FC = () => {
    
    return (
        <Tab.Navigator
    screenOptions={{
        headerShown: false,
        tabBarStyle: {
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 90 : 70,
          paddingBottom: Platform.OS === 'ios' ? 20 : 10,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginTop: 4,
        },
        tabBarItemStyle: {
          paddingVertical: 5,
        },
      }}>
        <Tab.Screen 
        name="TodoTab" 
        component={TodoStack} 
        options={{
          title: 'Todos',
          tabBarIcon: ({focused, color}) => (
            <TodoTabIcon focused={focused} color={color} />
          ),
          tabBarBadge: undefined,
        }}
      />
      <Tab.Screen 
        name="Completed" 
        component={CompletedScreen}
        options={{
          title: 'Completed',
          tabBarIcon: ({focused, color}) => (
            <CompletedTabIcon focused={focused} color={color} />
          ),
        }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{
          title: 'Settings',
          tabBarIcon: ({focused, color}) => (
            <SettingsTabIcon focused={focused} color={color} />
          ),
        }}
      />
        </Tab.Navigator>
    );
};

export default BottomTabNavigator;