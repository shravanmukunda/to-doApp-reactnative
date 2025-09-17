import type {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import type {CompositeScreenProps} from '@react-navigation/native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import type {DrawerScreenProps} from '@react-navigation/drawer';

export type TodoStackParamList = {
  TodoList: undefined;
  AddTodo: {
    initialText?: string;
  };
};

export type BottomTabParamList = {
  TodoTab: undefined;
  Completed: undefined;
  Settings: undefined;
};

export type DrawerParamList = {
  Home: undefined;
  Profile: undefined;
  About: undefined;
};

export type TodoScreenProps = CompositeScreenProps<
  NativeStackScreenProps<TodoStackParamList, 'TodoList'>,
  CompositeScreenProps<
    BottomTabScreenProps<BottomTabParamList>,
    DrawerScreenProps<DrawerParamList>
  >
>;

export type AddTodoScreenProps = CompositeScreenProps<
  NativeStackScreenProps<TodoStackParamList, 'AddTodo'>,
  CompositeScreenProps<
    BottomTabScreenProps<BottomTabParamList>,
    DrawerScreenProps<DrawerParamList>
  >
>;

export type CompletedScreenProps = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Completed'>,
  DrawerScreenProps<DrawerParamList>
>;

export type SettingsScreenProps = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Settings'>,
  DrawerScreenProps<DrawerParamList>
>;

export type ProfileScreenProps = DrawerScreenProps<DrawerParamList, 'Profile'>;
export type AboutScreenProps = DrawerScreenProps<DrawerParamList, 'About'>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends DrawerParamList {}
  }
}
