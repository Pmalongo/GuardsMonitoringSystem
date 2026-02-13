// import React, { useState, useEffect } from 'react';
// import { View, Text, ScrollView, StyleSheet } from 'react-native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// // Import your screens
// import ChatScreen from './ChatScreen';
// import CheckInScreen from './CheckInScreen'; // Import CheckInScreen for guard check-in functionality

// // Define a basic HomeScreen for guards
// function HomeScreen({ route }) {
//   const { userData } = route.params;
//   return (
//     <View style={styles.screenContainer}>
//       <View style={styles.userDataInfo}>
//         <Text style={styles.labelText}>Name: {userData.firstName} {userData.surname}</Text>
//         <Text style={styles.labelText}>Email: {userData.email}</Text>
//         <Text style={styles.labelText}>ID: {userData.empNo}</Text>
//         <Text style={styles.labelText}>Phone: {userData.phone}</Text>
//       </View>
//     </View>
//   );
// }
// // Create a bottom tab navigator for guards
// const Tab = createBottomTabNavigator();

// function GuardDashboardScreen({ route }) {
//   const { userData } = route.params; // Extract user details from route params

//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         tabBarIcon: ({ focused, color, size }) => {
//           let iconName;

//           if (route.name === 'Home') {
//             iconName = focused ? 'home' : 'home-outline';
//           } else if (route.name === 'Check In') {
//             iconName = focused ? 'log-in' : 'log-in-outline';
//           } else if (route.name === 'Chat') {
//             iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
//           }
//           return <Ionicons name={iconName} size={size} color={color} />;
//         },
//         tabBarActiveTintColor: 'tomato',
//         tabBarInactiveTintColor: 'gray',
//       })}
//     >
//       <Tab.Screen name="Home" component={HomeScreen} initialParams={{ userData }} options={{ title: 'Home' }} />
//       <Tab.Screen name="Check In" component={CheckInScreen} initialParams={{ userData }} options={{ title: 'Check In' }} />
//       <Tab.Screen name="Chat" component={ChatScreen} initialParams={{ userData }} options={{ title: 'Chat' }} />
//     </Tab.Navigator>
//   );
// }

// export default GuardDashboardScreen;
// // Styles for the dashboard and screens
// const styles = StyleSheet.create({ 
//   container: { flexGrow: 1, padding: 20, backgroundColor: 'blue', },
//   header: { marginBottom: 20, },
//   welcomeText: { fontSize: 22, fontWeight: 'bold', color: 'white', },
//   labelText: { color: 'blue', },
//   screenContainer: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', gap: 20, },
//   userDataInfo: { backgroundColor: '#fff', padding: 12, width: '80%', borderRadius: 10, }
// });









// // src/screens/GuardDashboardScreen.js
// import React, { useState, useEffect } from 'react';
// import { View, Text, ScrollView, StyleSheet } from 'react-native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// // Import your screens
// import ChatScreen from './ChatScreen';
// import CheckInScreen from './CheckInScreen';
// import GuardBroadcastsScreen from './GuardBroadcastsScreen'; // Import the new screen

// function HomeScreen({ route }) {
//     const { userData } = route.params;
//     return (
//         <View style={styles.screenContainer}>
//             <View style={styles.userDataInfo}>
//                 <Text style={styles.labelText}>Name: {userData.firstName} {userData.surname}</Text>
//                 <Text style={styles.labelText}>Email: {userData.email}</Text>
//                 <Text style={styles.labelText}>ID: {userData.empNo}</Text>
//                 <Text style={styles.labelText}>Phone: {userData.phone}</Text>
//             </View>
//         </View>
//     );
// }
// const Tab = createBottomTabNavigator();

// function GuardDashboardScreen({ route }) {
//     const { userData } = route.params;

//     return (
//         <Tab.Navigator
//             screenOptions={({ route }) => ({
//                 tabBarIcon: ({ focused, color, size }) => {
//                     let iconName;

//                     if (route.name === 'Home') {
//                         iconName = focused ? 'home' : 'home-outline';
//                     } else if (route.name === 'Check In') {
//                         iconName = focused ? 'log-in' : 'log-in-outline';
//                     } else if (route.name === 'Chat') {
//                         iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
//                     } else if (route.name === 'Broadcasts') {
//                         iconName = focused ? 'megaphone' : 'megaphone-outline'; // Add icon for Broadcasts
//                     }
//                     return <Ionicons name={iconName} size={size} color={color} />;
//                 },
//                 tabBarActiveTintColor: 'tomato',
//                 tabBarInactiveTintColor: 'gray',
//             })}
//         >
//             <Tab.Screen name="Home" component={HomeScreen} initialParams={{ userData }} options={{ title: 'Home' }} />
//             <Tab.Screen name="Check In" component={CheckInScreen} initialParams={{ userData }} options={{ title: 'Check In' }} />
//             <Tab.Screen name="Chat" component={ChatScreen} initialParams={{ userData }} options={{ title: 'Chat' }} />
//             <Tab.Screen name="Broadcasts" component={GuardBroadcastsScreen} initialParams={{ userData }} options={{ title: 'Broadcasts' }} />
//         </Tab.Navigator>
//     );
// }

// export default GuardDashboardScreen;

// const styles = StyleSheet.create({
//     container: { flexGrow: 1, padding: 20, backgroundColor: 'blue', },
//     header: { marginBottom: 20, },
//     welcomeText: { fontSize: 22, fontWeight: 'bold', color: 'white', },
//     labelText: { color: 'blue', },
//     screenContainer: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', gap: 20, },
//     userDataInfo: { backgroundColor: '#fff', padding: 12, width: '80%', borderRadius: 10, }
// });












// After deactivating the above screens sitill 'get inItialNotification' error appears
//Now Proceeding to GuardBroadcastsScreen






// The working version

// src/screens/GuardDashboardScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
// Importing screens
import ChatScreen from './ChatScreen';
import CheckInScreen from './CheckInScreen';
import GuardBroadcastsScreen from './GuardBroadcastsScreen'; // Import the new screen

function HomeScreen({ route }) {
    const { userData } = route.params;
    return (
        <View style={styles.screenContainer}>
            <View style={styles.userDataInfo}>
                <Text style={styles.labelText}>Name: {userData.firstName} {userData.surname}</Text>
                <Text style={styles.labelText}>Email: {userData.email}</Text>
                <Text style={styles.labelText}>ID: {userData.empNo}</Text>
                <Text style={styles.labelText}>Phone: {userData.phone}</Text>
            </View>
        </View>
    );
}
const Tab = createBottomTabNavigator();

function GuardDashboardScreen({ route }) {
    const { userData } = route.params;

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Check In') {
                        iconName = focused ? 'log-in' : 'log-in-outline';
                    } else if (route.name === 'Chat') {
                        iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
                    } else if (route.name === 'Broadcasts') {
                        iconName = focused ? 'megaphone' : 'megaphone-outline'; // Add icon for Broadcasts
                    }
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: 'tomato',
                tabBarInactiveTintColor: 'gray',
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} initialParams={{ userData }} options={{ title: 'Home' }} />
            <Tab.Screen name="Check In" component={CheckInScreen} initialParams={{ userData }} options={{ title: 'Check In' }} />
            <Tab.Screen name="Chat" component={ChatScreen} initialParams={{ userData }} options={{ title: 'Chat' }} />
            <Tab.Screen name="Broadcasts" component={GuardBroadcastsScreen} initialParams={{ userData }} options={{ title: 'Broadcasts' }} />
        </Tab.Navigator>
    );
}

export default GuardDashboardScreen;

const styles = StyleSheet.create({
    container: { flexGrow: 1, padding: 20, backgroundColor: 'blue', },
    header: { marginBottom: 20, },
    welcomeText: { fontSize: 22, fontWeight: 'bold', color: 'white', },
    labelText: { color: 'blue', },
    screenContainer: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', gap: 20, },
    userDataInfo: { backgroundColor: '#fff', padding: 12, width: '80%', borderRadius: 10, }
});