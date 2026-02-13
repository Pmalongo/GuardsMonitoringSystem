// src/screens/SupervisorDashboardScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { db } from '../../firebaseConfig';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { useRoute } from '@react-navigation/native';

// Import your screens
// import SupervisorHomeScreen from './SupervisorHomeScreen';
import UsersScreen from './UsersScreen';
import ChatScreen from './ChatScreen';
import ShiftsScreen from './ShiftsScreen';
import BroadcastScreen from './BroadcastScreen';
import ReportsScreen from './ReportsScreen';


// Define a basic HomeScreen
 function HomeScreen() {
   return (
     <View style={styles.screenContainer}>
       <Text style={styles.labelText}>Home Screen</Text>
     </View>
   );
 }

// Fetch supervisor data and display a welcome message
function SupervisorDashboard({ route }) {
  route= useRoute();
  const { userData } = route.params;
  const [supervisorData, setSupervisorData] = useState(null);

  useEffect(() => {
    const fetchSupervisorData = async () => {
      try {
        const usersRef = collection(db, 'Users');
        const q = query(usersRef, where('EmpNo', '==',userData.empNo)); // Query by empNo
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const supervisor = querySnapshot.docs[0].data(); // Get supervisor data
          setSupervisorData(supervisor); // Store it in state
        } else {
          console.error('Supervisor data not found');
        }
      } catch (error) {
        console.error('Error fetching supervisor data:', error);
      }
    };

    fetchSupervisorData();
  }, [userData.empNo]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>
          Welcome, {supervisorData.FirstName ? supervisorData.FirstName : 'Supervisor'}
        </Text>
      </View>
    </ScrollView>
  );
}

// Create a bottom tab navigator
const Tab = createBottomTabNavigator();

function SupervisorDashboardScreen({ route }) { // Rename the component to match the file name
  route= useRoute();
  const { userData } = route.params; // Pass empNo to the supervisor dashboard

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Users') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'Shifts') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Reports') {
            iconName = focused ? 'document-text' : 'document-text-outline';
          } else if (route.name === 'Broadcast') {
            iconName = focused ? 'chatbox-ellipses' : 'chatbox-ellipses-outline';
          }
          else if (route.name === 'Chat') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      {/* <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home', headerShown: false }} /> */}
      {/* <Tab.Screen name="SupervisorHomeScreen" component={SupervisorHomeScreen} options={{title:'Home'}} /> */}
      <Tab.Screen name="Users" component={UsersScreen} initialParams={{ userData }} options={{ title: 'Users Mgt', headerShown: false  }} />
      <Tab.Screen name="Shifts" component={ShiftsScreen} initialParams={{ userData }} options={{ title: 'Shifts Mgt', headerShown: false  }} />
      <Tab.Screen name="Reports" component={ReportsScreen} initialParams={{ userData }} options={{ title: 'View Reports', headerShown: false  }} />
      <Tab.Screen name="Broadcast" component={BroadcastScreen} initialParams={{ userData }} options={{ title: 'Broadcast Msg', headerShown: false  }} />
      <Tab.Screen name="Chat" component={ChatScreen} initialParams={{ userData }} options={{ title: 'Chat', headerShown: false  }} />
    </Tab.Navigator>
  );
}

// Styles for the dashboard and screens
const styles = StyleSheet.create({ 
  container: { flexGrow: 1, padding: 20, backgroundColor: 'blue', },
  header: { marginBottom: 20, },
  welcomeText: { fontSize: 22, fontWeight: 'bold', color: 'white', },
  labelText: { color: 'yellow', },
  screenContainer: { flex: 1, justifyContent: 'center', alignItems: 'center',},
});

export default SupervisorDashboardScreen; 

