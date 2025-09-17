import React from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import FeatherIcon from 'react-native-vector-icons/Feather';

Icon.loadFont();
MaterialIcon.loadFont();
FeatherIcon.loadFont();

export type IconFamily = 'Ionicons' | 'Material' | 'Feather';

interface TabIconProps{
    name: string;
    family?: IconFamily;
    size?: number;
    color?: string;
    focused?: boolean;
    style?: StyleProp<ViewStyle>;
}

export const TabIcon : React.FC<TabIconProps> = ({
    name,
    family = 'Ionicons',
    size = 24,
    color,
    focused=false, 
    style}) => {
    
    const iconSize = focused ? size + 2 : size;

    const IconComponent = React.useMemo(() => { 
        switch(family){
            case 'Material':
                return MaterialIcon;
            case 'Feather':
                return FeatherIcon;
            case 'Ionicons':
            default:
                return Icon;
        }
    }, [family]);

    return(
        <IconComponent
            name={name}
            size={iconSize}
            color={color}
            style={style}
        />
    );
};

export const TodoTabIcon: React.FC<{focused: boolean; color: string}> = ({focused, color}) => (
  <TabIcon name={focused ? 'checkmark-circle' : 'checkmark-circle-outline'} color={color} focused={focused} />
);
export const CompletedTabIcon: React.FC<{focused: boolean; color: string}> = ({focused, color}) => (
  <TabIcon name={focused ? 'trophy' : 'trophy-outline'} color={color} focused={focused} />
);

export const SettingsTabIcon: React.FC<{focused: boolean; color: string}> = ({focused, color}) => (
  <TabIcon name={focused ? 'settings' : 'settings-outline'} color={color} focused={focused} />
);