import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

import ChatScreen from './screens/ChatScreen';
import SearchScreen from './screens/SearchScreen';
import SettingScreen from './screens/SettingScreen';
import MessageScreen from './screens/MessageScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Stack này sẽ chứa hiển thị danh sách nhắn tin (ChatScreen) và nơi 2 người dùng nhắn tin với nhau (MessageScreen)
const ChatStack = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name="ChatScreen" component={ChatScreen} options={{ headerShown: false }} />
            <Stack.Screen name="MessageScreen" component={MessageScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
    );
};

//Stack này là khi mình tìm kiếm một người dùng mới từ từ (SearchScreen) sau khi hiện kết quả thì ấn vào là nhắn tin với người đó luôn (MessageScreen)
const SearchStack = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name="SearchScreen" component={SearchScreen} options={{ headerShown: false }} />
            <Stack.Screen name="MessageScreen" component={MessageScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
    );
};

export default function MainScreen() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
                let iconName;

                if(route.name === "Chat"){
                    iconName = focused ? 'chatbox-ellipses' : 'chatbox-ellipses-outline'
                } else if(route.name === "Search"){
                    iconName = focused ? 'search' : 'search-outline'
                }else if(route.name === "Setting"){
                    iconName = focused ? 'settings' : 'settings-outline'
                    }
                 return <Ionicons name={iconName} size={size} color={color} />
                },
            tabBarActiveTintColor: 'cyan',
            tabBarInactiveTintColor: 'black',
            })}                    
        >
            <Tab.Screen name="Chat" component={ChatStack} />
            <Tab.Screen name="Search" component={SearchStack} />
            <Tab.Screen name="Setting" component={SettingScreen} />
            
            <Toast />
        </Tab.Navigator>
    );
};