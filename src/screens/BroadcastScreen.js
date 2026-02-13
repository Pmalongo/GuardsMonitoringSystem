// import React, { useEffect, useState } from 'react';
// import { View, TextInput, TouchableOpacity, Text, Alert, StyleSheet, FlatList } from 'react-native';
// import { collection, addDoc, getDocs } from 'firebase/firestore';
// import { db } from '../../firebaseConfig';
// import { useRoute } from '@react-navigation/native';

// function BroadcastScreen({ route }){
  
//   route= useRoute();
//   const { userData } = route.params;
//   const [message, setMessage] = useState('');
//   const [broadcasts, setBroadcasts] = useState([]);

//   // Fetch Broadcast Messages
//   const fetchBroadcasts = async () => {
//     try {
//       const broadcastsRef = collection(db, 'Broadcasts');
//       const querySnapshot = await getDocs(broadcastsRef);
//       const broadcastList = querySnapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setBroadcasts(broadcastList);
//     } catch (error) {
//       console.error('Error fetching broadcasts:', error);
//     }
//   };
//   // Load broadcasts when the screen mounts
//   useEffect(() => {
//     fetchBroadcasts();
//   }, []);

//   // Function to send broadcast
//   const sendBroadcast = async () => {
//     if (!message.trim()) {
//       Alert.alert('Please enter a message');
//       return;
//     }

//     try {
//       await addDoc(collection(db, 'Broadcasts'), {
//         message,
//         timestamp: new Date().toISOString(),
//         sender:   userData.firstName+" "+userData.surname,
//         isNew: true,
//       });
//       Alert.alert('Message broadcasted successfully');
//       setMessage(''); // Clear the input after sending
//       fetchBroadcasts(); // Refresh the list
//     } catch (error) {
//       console.error('Error sending broadcast:', error);
//     }
//   };

//   // Render Broadcast Messages
//   const renderBroadcastItem = ({ item }) => (
//     <View style={styles.broadcastItem}>
//       <Text style={styles.timestamp}>Sent By: {item.sender}</Text>
//       <Text style={styles.broadcastText}>{item.message}</Text>
//       <Text style={styles.timestamp}>Sent at: {item.timestamp}</Text>
     
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       {/* Message Input */}
//       <TextInput
//         style={styles.input}
//         placeholder="Enter broadcast message"
//         value={message}
//         onChangeText={setMessage}
//       />
//       {/* Send Button */}
//       <TouchableOpacity style={styles.sendButton} onPress={sendBroadcast}>
//         <Text style={styles.sendButtonText}>Send Broadcast</Text>
//       </TouchableOpacity>
//       <Text style={styles.timestamp}>Current user:  {userData.firstName} {userData.surname}</Text>
     

//       {/* Broadcast Messages List */}
//       <FlatList
//         data={broadcasts}
//         keyExtractor={(item) => item.id}
//         renderItem={renderBroadcastItem}
//         contentContainerStyle={styles.broadcastList}
//       />
//     </View>
//   );
// }

// export default BroadcastScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#fff',
//   },
//   input: {
//     height: 40,
//     borderColor: 'gray',
//     borderWidth: 1,
//     borderRadius: 10,
//     paddingHorizontal: 10,
//     marginBottom: 10,
//   },
//   sendButton: {
//     backgroundColor: 'tomato',
//     padding: 10,
//     borderRadius: 10,
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   sendButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   broadcastList: {
//     paddingBottom: 20,
//   },
//   broadcastItem: {
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ccc',
//   },
//   broadcastText: {
//     fontSize: 16,
//   },
//   timestamp: {
//     fontSize: 12,
//     color: '#888',
//   },
// });






//import CustomHeader from '../Components./CustomHeader';

// Broadcast Screen
import React, { useEffect, useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, Alert, StyleSheet, FlatList } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { collection, addDoc, getDocs, query, orderBy } from 'firebase/firestore';
import { getAuth, signOut } from 'firebase/auth';
import { db } from '../../firebaseConfig';
import { useRoute, useNavigation } from '@react-navigation/native';
import CustomHeader from '../Components/CustomHeader';

function BroadcastScreen({  route }) {
  route = useRoute();

  const { userData } = route.params;
  console.log("BroadcastScreen userData:", userData);
  const [message, setMessage] = useState('');
  const [broadcasts, setBroadcasts] = useState([]);
  const auth = getAuth();


    //route = useRoute();
    const navigation = useNavigation();


  //  useEffect(() => {
  //    navigation.setOptions({
  //      title: 'Msg Broadcast',
  //      headerRight: () => (
  //        <View style={styles.headerRightContainer}>
  //          <Text style={styles.headerText}>{userData.firstName}</Text>
  //          <TouchableOpacity onPress={handleLogout}>
  //            <FontAwesome name="sign-out" size={24} color="red" style={{ marginLeft: 10 }} />
  //          </TouchableOpacity>
  //        </View>
  //      ),
  //    });
  //  }, [navigation, userData]);

  // // Logout Function
  // const handleLogout = () => {
  //   Alert.alert(
  //     'Logout',
  //     'Are you sure you want to log out?',
  //     [
  //       { text: 'Cancel', style: 'cancel' },
  //       {
  //         text: 'Logout',
  //         onPress: async () => {
  //           try {
  //             await signOut(auth);
  //             navigation.replace('Login'); // Redirect to Login
  //           } catch (error) {
  //             Alert.alert('Error', error.message);
  //           }
  //         },
  //       },
  //     ],
  //     { cancelable: false }
  //   );
  // };




  // Fetch Broadcast Messages
  const fetchBroadcasts = async () => {
    try {
      const broadcastsRef = collection(db, 'Broadcasts');
      const q = query(broadcastsRef, orderBy('timestamp', 'desc')); // Order by latest first
      const querySnapshot = await getDocs(q);
      const broadcastList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setBroadcasts(broadcastList);
    } catch (error) {
      console.error('Error fetching broadcasts:', error);
    }
  };

  // Load broadcasts when the screen mounts
  useEffect(() => {
    fetchBroadcasts();
  }, []);

  // Function to send broadcast
  const sendBroadcast = async () => {
    if (!message.trim()) {
      Alert.alert('Please enter a message');
      return;
    }

    try {
      await addDoc(collection(db, 'Broadcasts'), {
        message,
        timestamp: new Date().toISOString(),
        sender: `${userData.firstName} ${userData.surname}`,
        isNew: true,
      });
      Alert.alert('Message broadcasted successfully');
      setMessage(''); // Clear input
      fetchBroadcasts(); // Refresh the list
    } catch (error) {
      console.error('Error sending broadcast:', error);
    }
  };
  // Render Broadcast Messages
  const renderBroadcastItem = ({ item }) => {
    const dateObj = new Date(item.timestamp);
    const formattedDate = dateObj.toLocaleDateString(); // Example: "3/21/2025"
    const formattedTime = dateObj.toLocaleTimeString(); // Example: "10:30 AM"

    return (
      <View style={styles.broadcastItem}>
        <Text style={styles.timestamp}>Sent By: {item.sender}</Text>
        <Text style={styles.broadcastText}>{item.message}</Text>
        <View style={styles.dateAndTime}>
        <Text style={styles.timestamp}>{formattedTime}</Text>
        <Text style={styles.timestamp}>{formattedDate}</Text>
        </View>
      </View>
    );
  };

    return (
      <View style={styles.mainContainer}>
        <CustomHeader
          title="Broadcast Messages" 
          navigation={navigation} 
          userData={userData} 
        />
        <View style={styles.container}>
          {/* Message Input */}
          <TextInput
            style={styles.input}
            placeholder="Enter broadcast message"
            value={message}
            onChangeText={setMessage}
          />
          {/* Send Button */}
          <TouchableOpacity style={styles.sendButton} onPress={sendBroadcast}>
            <Text style={styles.sendButtonText}>Send Broadcast</Text>
          </TouchableOpacity>
          <Text style={styles.timestamp}>Current user: {userData.firstName} {userData.surname}</Text>

          {/* Broadcast Messages List */}
          <FlatList
            data={broadcasts}
            keyExtractor={(item) => item.id}
            renderItem={renderBroadcastItem}
            contentContainerStyle={styles.broadcastList}
          />
        </View>
      </View>
    );
}
export default BroadcastScreen;

const styles = StyleSheet.create({
  mainContainer: { flex: 1, width: '100%', paddingVertical: 10, paddingHorizontal: 5, backgroundColor: '#fff', },
  container: { flex: 1, padding: 20, backgroundColor: '#fff', },
  headerRightContainer: { flexDirection: 'row', alignItems: 'center', marginRight: 10, },
  headerText: { fontSize: 16, fontWeight: 'bold', color: '#333', },
  input: { height: 40, borderColor: 'gray', borderWidth: 1, borderRadius: 10, paddingHorizontal: 10, marginBottom: 10, },
  sendButton: { backgroundColor: 'tomato', padding: 10, borderRadius: 10, alignItems: 'center', marginBottom: 20, },
  sendButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold', },
  broadcastList: { paddingBottom: 20, },
  broadcastItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#ccc', },
  broadcastText: { fontSize: 16, },
  dateAndTime: { flexDirection: 'row', gap: 10, },
  timestamp: { fontSize: 12, color: '#888', },
});
