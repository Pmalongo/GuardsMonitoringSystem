// // CustomHeader.js
// import React from 'react';
// import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
// import { createStackNavigator } from '@react-navigation/stack';
// import { NavigationContainer } from '@react-navigation/native';
// import { Ionicons } from '@expo/vector-icons';

// const Stack = createStackNavigator();
// // Custom Header Component
// const CustomHeader = ({ title, navigation }) => (
//   <View style={styles.headerContainer}>
//     <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
//       <Ionicons name="arrow-back" size={24} color="white" />
//     </TouchableOpacity>
//     <Text style={styles.headerTitle}>{title}</Text>
//     <TouchableOpacity onPress={() => alert(`${title} action clicked`)} style={styles.iconButton}> 
//       <Ionicons name="add" size={24} color="white" />
//     </TouchableOpacity>
//   </View>
// );
// // Broadcast Screen
// const BroadcastScreen = ({ navigation }) => (
//   <View style={styles.screenContainer}>
//     <CustomHeader title="Broadcast Messages" navigation={navigation} />
//     <Text style={styles.contentText}>This is the Broadcast Screen</Text>
//   </View>
// );
// // Users Screen
// const UsersScreen = ({ navigation }) => (
//   <View style={styles.screenContainer}>
//     <CustomHeader title="Manage Users" navigation={navigation} />
//     <Text style={styles.contentText}>This is the Users Screen</Text>
//   </View>
// );
// // Navigation Stack
// const AppNavigator = () => (
//   <NavigationContainer>
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="BroadcastScreen" component={BroadcastScreen} />
//       <Stack.Screen name="UsersScreen" component={UsersScreen} />
//     </Stack.Navigator>
//   </NavigationContainer>
// );

// export default AppNavigator;
// const styles = StyleSheet.create({
//   headerContainer: {height: 60, backgroundColor: '#2C3E50', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, paddingTop: 10, },
//   headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', },
//   iconButton: { padding: 5, },
//   screenContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa', },
//   contentText: { fontSize: 18, marginTop: 20, },
// });


/*8

8*/


import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { getAuth, signOut } from 'firebase/auth';

const CustomHeader = ({ title, navigation, userData }) => {
  const auth = getAuth();

  // Logout Function
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          onPress: async () => {
            try {
              await signOut(auth);
              navigation.replace('Login'); // redirect to Login
            } catch (error) {
              Alert.alert('Error', error.message);
            }
          },
        },
      ],
      { cancelable: false }
    );
  };

  return (
    <View style={styles.headerContainer}>
      {/* Back button if available */}
      {navigation.canGoBack() ? (
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
      ) : (
        <View style={{ width: 24 }} /> // placeholder to keep spacing consistent
      )}

      {/* Title */}
      <Text style={styles.headerTitle}>{title}</Text>

      {/* Profile name + logout */}
      <View style={styles.rightContainer}>
        {userData && (
          <Text style={styles.headerText}>{userData.firstName}</Text>
        )}
        <TouchableOpacity onPress={handleLogout} style={styles.iconButton}>
          <FontAwesome name="sign-out" size={22} color="red" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CustomHeader;

const styles = StyleSheet.create({
  headerContainer: { height: 50, width: '100%', backgroundColor: '#2C3E50', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, paddingTop: 10, },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', flex: 1, textAlign: 'center', },
  headerText: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginRight: 10, },
  iconButton: { padding: 5 },
  rightContainer: { flexDirection: 'row', alignItems: 'center', },
});