//  import React, { useEffect } from 'react';
//  import { StyleSheet, Text, View, Platform } from 'react-native';
//  import { NavigationContainer } from '@react-navigation/native';
//  import { createNativeStackNavigator } from '@react-navigation/native-stack';
//  import LoginScreen from './src/screens/LoginScreen';
//  import SignupScreen from './src/screens/SignupScreen';
//  import SupervisorDashboardScreen from './src/screens/SupervisorDashboardScreen';
//  import GuardDashboardScreen from './src/screens/GuardDashboardScreen';
//  import PushNotification from 'react-native-push-notification';
//  const Stack = createNativeStackNavigator();
//  const App = () => {
//      useEffect(() => {
//          // Configure Push Notifications
//          PushNotification.configure({
//              onNotification: function (notification) {
//                  console.log('NOTIFICATION:', notification);
//              },
//              // Remove or comment out the iOS permission request line
//              // requestPermissions: Platform.OS === 'ios',
//          });
//          // Create a channel for notifications (Required for Android 8.0+)
//          PushNotification.createChannel(
//              {
//                  channelId: "broadcast-channel",
//                  channelName: "Broadcast Channel",
//                  channelDescription: "A channel to categorise your notifications",
//                  importance: 4,
//                  vibrate: true,
//              },
//              (created) => console.log(`createChannel returned '${created}'`)
//          );
//      }, []);
//      return (
//          <NavigationContainer>
//              <Stack.Navigator
//                  screenOptions={{
//                      headerShown: false,
//                  }}
//              >
//                  <Stack.Screen name="Login" component={LoginScreen} />
//                  <Stack.Screen name="Signup" component={SignupScreen} />
//                  <Stack.Screen name="SupervisorDashboard" component={SupervisorDashboardScreen} />
//                  <Stack.Screen name="GuardDashboard" component={GuardDashboardScreen} />
//              </Stack.Navigator>
//          </NavigationContainer>
//      );
//  };
//  export default App;
//  const styles = StyleSheet.create({});













// import React, { useEffect } from 'react';
// import { StyleSheet, Text, View, Platform } from 'react-native';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import LoginScreen from './src/screens/LoginScreen';
// import SignupScreen from './src/screens/SignupScreen';
// import SupervisorDashboardScreen from './src/screens/SupervisorDashboardScreen';
// import GuardDashboardScreen from './src/screens/GuardDashboardScreen';
// import PushNotification from 'react-native-push-notification';

// const Stack = createNativeStackNavigator();

// const App = () => {

//     useEffect(() => {
//         // Configure Push Notifications
//         PushNotification.configure({
//             onNotification: function (notification) {
//                 console.log('NOTIFICATION:', notification);
//             },
//             // Remove or comment out the iOS permission request line
//             // requestPermissions: Platform.OS === 'ios',
//         });

//         // Create a channel for notifications (Required for Android 8.0+)
//         PushNotification.createChannel(
//             {
//                 channelId: "broadcast-channel",
//                 channelName: "Broadcast Channel",
//                 channelDescription: "A channel to categorise your notifications",
//                 importance: 4,
//                 vibrate: true,
//             },
//             (created) => console.log(`createChannel returned '${created}'`)
//         );
//     }, []);

//     return (
//         <NavigationContainer>
//             <Stack.Navigator
//                 screenOptions={{
//                     headerShown: false,
//                 }}
//             >
//                 <Stack.Screen name="Login" component={LoginScreen} />
//                 <Stack.Screen name="Signup" component={SignupScreen} />
//                 <Stack.Screen name="SupervisorDashboard" component={SupervisorDashboardScreen} />
//                 <Stack.Screen name="GuardDashboard" component={GuardDashboardScreen} />
//             </Stack.Navigator>
//         </NavigationContainer>
//     );
// };

// export default App;

// const styles = StyleSheet.create({});









// import React, { useEffect } from 'react';
// import { StyleSheet, Text, View, Platform } from 'react-native';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import LoginScreen from './src/screens/LoginScreen';
// import SignupScreen from './src/screens/SignupScreen';
// import SupervisorDashboardScreen from './src/screens/SupervisorDashboardScreen';
// import GuardDashboardScreen from './src/screens/GuardDashboardScreen';
// import PushNotification from 'react-native-push-notification';

// const Stack = createNativeStackNavigator();

// const App = () => {

//     useEffect(() => {
//         // Configure Push Notifications
//         PushNotification.configure({
//             onNotification: function (notification) {
//                 console.log('NOTIFICATION:', notification);
//             },
//             //requestPermissions: Platform.OS === 'ios',
//         });

//         // Create a channel for notifications
//         PushNotification.createChannel(
//             {
//                 channelId: "broadcast-channel",
//                 channelName: "Broadcast Channel",
//                 channelDescription: "A channel to categorise your notifications",
//                 importance: 4,
//                 vibrate: true,
//             },
//             (created) => console.log(`createChannel returned '${created}'`)
//         );
//     }, []);

//     return (
//         <NavigationContainer>
//             <Stack.Navigator
//                 screenOptions={{
//                     headerShown: false,
//                 }}
//             >
//                 <Stack.Screen name="Login" component={LoginScreen} />
//                 <Stack.Screen name="Signup" component={SignupScreen} />
//                 <Stack.Screen name="SupervisorDashboard" component={SupervisorDashboardScreen} />
//                 <Stack.Screen name="GuardDashboard" component={GuardDashboardScreen} />
//             </Stack.Navigator>
//         </NavigationContainer>
//     );
// };

// export default App;

// const styles = StyleSheet.create({});







//  import React, { useEffect } from 'react'; // Added import React, { useEffect }
//  import { StyleSheet, Text, View } from 'react-native';
//  import { NavigationContainer } from '@react-navigation/native';
//  import { createNativeStackNavigator } from '@react-navigation/native-stack';
//  import LoginScreen from './src/screens/LoginScreen';
//  import SignupScreen from './src/screens/SignupScreen';
//  import SupervisorDashboardScreen from './src/screens/SupervisorDashboardScreen';
//  import GuardDashboardScreen from './src/screens/GuardDashboardScreen';
//  import PushNotification from 'react-native-push-notification';
//  import { Platform } from 'react-native';

//  const Stack = createNativeStackNavigator();

//  const App = () => {

//    useEffect(() => {
//      // Configure Push Notifications
//      PushNotification.configure({
//        onNotification: function (notification) {
//          console.log('NOTIFICATION:', notification);
//        },
//        //requestPermissions: Platform.OS === 'ios',
//      });

//      // Create a channel for notifications
//      PushNotification.createChannel(
//        {
//          channelId: "broadcast-channel",
//          channelName: "Broadcast Channel",
//          channelDescription: "A channel to categorise your notifications",
//          importance: 4,
//          vibrate: true,
//        },
//        (created) => console.log(`createChannel returned '${created}'`)
//      );
//    }, []);

//    return (
//      <NavigationContainer>
//        <Stack.Navigator
//          screenOptions={{
//            headerShown: false,
//          }}
//        >
//          <Stack.Screen name="Login" component={LoginScreen} />
//          <Stack.Screen name="Signup" component={SignupScreen} />
//          <Stack.Screen name="SupervisorDashboard" component={SupervisorDashboardScreen} />
//          <Stack.Screen name="GuardDashboard" component={GuardDashboardScreen} />
//        </Stack.Navigator>
//      </NavigationContainer>
//    );
//  };

//  export default App;

//  const styles = StyleSheet.create({});























// Analyse the project and present its project structure
 import React, { useEffect } from 'react'; // Added import React, { useEffect }
 import { StyleSheet, Text, View, Platform } from 'react-native';
 import { NavigationContainer } from '@react-navigation/native';
 import { createNativeStackNavigator } from '@react-navigation/native-stack';

 import LoginScreen from './src/screens/LoginScreen';
//  import SignupScreen from './src/screens/SignupScreen';
 import SupervisorDashboardScreen from './src/screens/SupervisorDashboardScreen';
 import GuardDashboardScreen from './src/screens/GuardDashboardScreen';
//  import SupervisorHomeScreen from './src/screens/SupervisorHomeScreen';
// import * as Notifications from 'expo-notifications'; // Disabled for Expo Go compatibility
 const Stack = createNativeStackNavigator();
 const App = () => {
    useEffect(() => {
      // Notifications disabled for Expo Go compatibility
      // To enable notifications, create a development build:
      // https://docs.expo.dev/develop/development-builds/introduction/
      console.log('App initialized - notifications disabled in Expo Go');
    }, []);
   
   return (
     <NavigationContainer>
       <Stack.Navigator
         screenOptions={{
           headerShown: false,
         }}
       >
         <Stack.Screen name="Login" component={LoginScreen} />
         {/* <Stack.Screen name="Signup" component={SignupScreen} /> */}
         <Stack.Screen name="SupervisorDashboard" component={SupervisorDashboardScreen} />
         <Stack.Screen name="GuardDashboard" component={GuardDashboardScreen} />
       </Stack.Navigator>
     </NavigationContainer>
        );
 };
 export default App;
 const styles = StyleSheet.create({});

























































































// import { StyleSheet, Text, View } from 'react-native';
// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import LoginScreen from './src/screens/LoginScreen';
// import SignupScreen from './src/screens/SignupScreen';
// import SupervisorDashboardScreen from './src/screens/SupervisorDashboardScreen.js';
// // import GuardDashboardScreen from './src/screens/GuardDashboard';


//  const Stack = createNativeStackNavigator();

//  const App = () => {
//    return (
//      //Do not show header
//      <NavigationContainer>
//        <Stack.Navigator 
//        screenOptions={{
//          headerShown: true,
//        }}
//      >

//          <Stack.Screen name="Login" component={LoginScreen} />
//          <Stack.Screen name="Signup" component={SignupScreen} />
//          <Stack.Screen name="SupervisorDashboard" component={SupervisorDashboardScreen} />
//          {/* <Stack.Screen name="GuardDashboard" component={GuardDashboardScreen} /> */}
//        </Stack.Navigator>
//      </NavigationContainer>
//    );
//  };

//  export default App;

//  const styles = StyleSheet.create({});
// App.js







//  import { StyleSheet, Text, View } from 'react-native';
//  import React from 'react';
//  import { NavigationContainer } from '@react-navigation/native';
//  import { createNativeStackNavigator } from '@react-navigation/native-stack';
//  import LoginScreen from './src/screens/LoginScreen';
//  import SignupScreen from './src/screens/SignupScreen';
//  import HomeScreen from './src/screens/HomeScreen';
//  import ManageShiftScreen from './src/screens/ManageShiftScreen';
//  import SupervisorDashboardScreen from './src/screens/SupervisorDashboard';
//  import GuardDashboardScreen from './src/screens/GuardDashboard';

//  const Stack = createNativeStackNavigator();

//  const App = () => {
//    return (
//      <NavigationContainer>
//        <Stack.Navigator screenOptions={{ headerShown: true }}>
//          <Stack.Screen name="SupervisorDashboard" component={SupervisorDashboardScreen} />
//          <Stack.Screen name="HomeScreen" component={HomeScreen} />
//          <Stack.Screen name="ManageShift" component={ManageShiftScreen} />
//          <Stack.Screen name="Login" component={LoginScreen} />
//          <Stack.Screen name="Signup" component={SignupScreen} />
//          {/* <Stack.Screen name="GuardDashboard" component={GuardDashboardScreen} /> */}
//        </Stack.Navigator>
//      </NavigationContainer>
//    );
//  };

//  export default App;

//  const styles = StyleSheet.create({});