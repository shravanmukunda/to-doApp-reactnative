import React from 'react';
import {createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerContentComponentProps} from '@react-navigation/drawer';
import {Text, View, StyleSheet, TouchableOpacity} from 'react-native';
import BottomTabNavigator from './BottomTabNavigator';
import type {DrawerParamList, ProfileScreenProps, AboutScreenProps} from '../types/navigation';

const CustomDrawerContent: React.FC<DrawerContentComponentProps> = (props) => {

  
  return (
    <DrawerContentScrollView 
      {...props}
      style={[styles.drawerContainer]}
    >
      <View style={[styles.drawerHeader]}>
        <Text style={[styles.drawerTitle]}>
          Todo App
        </Text>
        <Text style={[styles.drawerSubtitle]}>
          Stay organized
        </Text>
      </View>
      
      <DrawerItemList {...props} />
      
      <View style={styles.drawerFooter}>
      </View>
    </DrawerContentScrollView>
  );
};

const Drawer = createDrawerNavigator<DrawerParamList>();

const ProfileScreen: React.FC<ProfileScreenProps> = () => {
  
  return (
    <View style={[styles.container]}>
      <Text style={[styles.title]}>Profile</Text>
      <Text style={[styles.subtitle]}>
        Welcome to your profile page!
      </Text>
    </View>
  );
};

const AboutScreen: React.FC<AboutScreenProps> = () => {
  
  return (
    <View style={[styles.container]}>
      <Text style={[styles.title]}>About</Text>
      <Text style={[styles.subtitle]}>
        Todo App v1.0.0
      </Text>
      <Text style={[styles.description]}>
        A simple todo application built with React Native.
      </Text>
    </View>
  );
};

const DrawerNavigator: React.FC = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={({navigation}) => ({
        headerShown: true,
        drawerStyle: {
          width: 280,
        },
        drawerLabelStyle: {
          fontSize: 16,
        },
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
        },
        headerTitleStyle: {
          fontSize: 18,
          fontWeight: '600',
        },
        headerLeft: () => (
          <TouchableOpacity 
            onPress={() => navigation.openDrawer()}
            style={styles.hamburgerButton}
          >
            <Text style={styles.hamburgerIcon}>☰</Text>
          </TouchableOpacity>
        ),
      })}
    >
      <Drawer.Screen 
        name="Home" 
        component={BottomTabNavigator}
        options={{
          title: 'Todo App',
          drawerLabel: 'Home',
        }}
      />
      <Drawer.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          title: 'Profile',
          drawerLabel: 'Profile',
        }}
      />
      <Drawer.Screen 
        name="About" 
        component={AboutScreen}
        options={{
          title: 'About',
          drawerLabel: 'About',
        }}
      />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  
  drawerContainer: {
    flex: 1,
  },
  drawerHeader: {
    padding: 20,
    borderBottomWidth: 1,
    marginBottom: 10,
  },
  drawerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  drawerSubtitle: {
    fontSize: 14,
  },
  drawerFooter: {
    marginTop: 'auto',
    padding: 20,
  },

  hamburgerButton: {
    marginLeft: 15,
    padding: 5,
  },
  hamburgerIcon: {
    fontSize: 20,
    color: '#000',
  },
});

export default DrawerNavigator;