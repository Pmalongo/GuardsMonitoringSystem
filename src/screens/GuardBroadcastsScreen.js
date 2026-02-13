// // src/screens/GuardBroadcastsScreen.js
// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, FlatList, Alert } from 'react-native';
// import { collection, query, orderBy, onSnapshot, updateDoc, doc } from 'firebase/firestore';
// import { db } from '../../firebaseConfig';
// import { useRoute } from '@react-navigation/native';

// function GuardBroadcastsScreen({ route }) {
//     route = useRoute();
//     const { userData } = route.params;
//     const [broadcasts, setBroadcasts] = useState([]);

//     useEffect(() => {
//         const broadcastsRef = collection(db, 'Broadcasts');
//         const q = query(broadcastsRef, orderBy('timestamp', 'desc'));

//         const unsubscribe = onSnapshot(q, (snapshot) => {
//             const broadcastList = snapshot.docs.map((doc) => ({
//                 id: doc.id,
//                 ...doc.data(),
//             }));
//             setBroadcasts(broadcastList);
//             // Check for new messages and notify
//             snapshot.docChanges().forEach(async (change) => {
//                 if (change.type === 'added') {
//                     const newMessage = change.doc.data();
//                     if (newMessage.isNew) {
//                         Alert.alert('New Broadcast Message', newMessage.message);
//                         await updateDoc(doc(db, "Broadcasts", change.doc.id), {
//                             isNew: false
//                         })
//                     }
//                 }
//             });
//         });
//         return () => unsubscribe();
//     }, []);

//     const renderBroadcastItem = ({ item }) => {
//         const dateObj = new Date(item.timestamp);
//         const formattedDate = dateObj.toLocaleDateString();
//         const formattedTime = dateObj.toLocaleTimeString();

//         return (
//             <View style={styles.broadcastItem}>
//                 <Text style={styles.timestamp}>Sent By: {item.sender}</Text>
//                 <Text style={styles.broadcastText}>{item.message}</Text>
//                 <View style={styles.dateAndTime}>
//                     <Text style={styles.timestamp}>{formattedTime}</Text>
//                     <Text style={styles.timestamp}>{formattedDate}</Text>
//                 </View>
//             </View>
//         );
//     };

//     return (
//         <View style={styles.container}>
//             <Text style={styles.timestamp}>Current user: {userData.firstName} {userData.surname}</Text>
//             <FlatList
//                 data={broadcasts}
//                 keyExtractor={(item) => item.id}
//                 renderItem={renderBroadcastItem}
//                 contentContainerStyle={styles.broadcastList}
//             />
//         </View>
//     );
// }

// export default GuardBroadcastsScreen;

// const styles = StyleSheet.create({
//     container: { flex: 1, padding: 20, backgroundColor: '#fff', },
//     broadcastList: { paddingBottom: 20, },
//     broadcastItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#ccc', },
//     broadcastText: { fontSize: 16, },
//     dateAndTime: { flexDirection: 'row', gap: 10, },
//     timestamp: { fontSize: 12, color: '#888', },
// });












// // src/screens/GuardBroadcastsScreen.js
// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, FlatList } from 'react-native';
// import { collection, query, orderBy, onSnapshot, updateDoc, doc } from 'firebase/firestore';
// import { db } from '../../firebaseConfig';
// import { useRoute } from '@react-navigation/native';
// import PushNotification from 'react-native-push-notification';

// function GuardBroadcastsScreen({ route }) {
//     route = useRoute();
//     const { userData } = route.params;
//     const [broadcasts, setBroadcasts] = useState([]);

//     useEffect(() => {

//         const broadcastsRef = collection(db, 'Broadcasts');
//         const q = query(broadcastsRef, orderBy('timestamp', 'desc'));

//         const unsubscribe = onSnapshot(q, (snapshot) => {
//             const broadcastList = snapshot.docs.map((doc) => ({
//                 id: doc.id,
//                 ...doc.data(),
//             }));
//             setBroadcasts(broadcastList);

//             snapshot.docChanges().forEach(async (change) => {
//                 if (change.type === 'added') {
//                     const newMessage = change.doc.data();
//                     if (newMessage.isNew) {
//                         // Send Push Notification
//                         PushNotification.localNotification({
//                             channelId: "broadcast-channel",
//                             message: newMessage.message,
//                             title: 'New Broadcast Message',
//                         });
//                         await updateDoc(doc(db, "Broadcasts", change.doc.id), {
//                             isNew: false
//                         })
//                     }
//                 }
//             });
//         });

//         return () => unsubscribe();
//     }, []);}

// export default GuardBroadcastsScreen;

// const styles = StyleSheet.create({
//     container: { flex: 1, padding: 20, backgroundColor: '#fff', },
//     broadcastList: { paddingBottom: 20, },
//     broadcastItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#ccc', },
//     broadcastText: { fontSize: 16, },
//     dateAndTime: { flexDirection: 'row', gap: 10, },
//     timestamp: { fontSize: 12, color: '#888', },
// });

// // src/screens/GuardBroadcastsScreen.js
// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, FlatList, Platform } from 'react-native';
// import { collection, query, orderBy, onSnapshot, updateDoc, doc } from 'firebase/firestore';
// import { db } from '../../firebaseConfig';
// import { useRoute } from '@react-navigation/native';
// import PushNotification from 'react-native-push-notification';

// function GuardBroadcastsScreen({ route }) {
//     route = useRoute();
//     const { userData } = route.params;
//     const [broadcasts, setBroadcasts] = useState([]);

//     useEffect(() => {
//         const broadcastsRef = collection(db, 'Broadcasts');
//         const q = query(broadcastsRef, orderBy('timestamp', 'desc'));

//         const unsubscribe = onSnapshot(q, (snapshot) => {
//             const broadcastList = snapshot.docs.map((doc) => ({
//                 id: doc.id,
//                 ...doc.data(),
//             }));
//             setBroadcasts(broadcastList);

//             snapshot.docChanges().forEach(async (change) => {
//                 if (change.type === 'added') {
//                     const newMessage = change.doc.data();
//                     if (newMessage.isNew) {
//                         // Send Push Notification
//                         PushNotification.localNotification({
//                             channelId: "broadcast-channel",
//                             message: newMessage.message,
//                             title: 'New Broadcast Message',
//                         });
//                         await updateDoc(doc(db, "Broadcasts", change.doc.id), {
//                             isNew: false
//                         })
//                     }
//                 }
//             });
//         });

//         return () => unsubscribe();
//     }, []);

//     //... Rest of the code
// }

// export default GuardBroadcastsScreen;

// const styles = StyleSheet.create({
//     container: { flex: 1, padding: 20, backgroundColor: '#fff', },
//     broadcastList: { paddingBottom: 20, },
//     broadcastItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#ccc', },
//     broadcastText: { fontSize: 16, },
//     dateAndTime: { flexDirection: 'row', gap: 10, },
//     timestamp: { fontSize: 12, color: '#888', },
// });











// src/screens/GuardBroadcastsScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Alert } from 'react-native';
import { collection, query, orderBy, onSnapshot, updateDoc, doc } from 'firebase/firestore';
import { db } from '../../firebaseConfig';
import { useRoute } from '@react-navigation/native';

function GuardBroadcastsScreen({ route }) {
    route = useRoute();
    const { userData } = route.params;
    const [broadcasts, setBroadcasts] = useState([]);

    useEffect(() => {
        const broadcastsRef = collection(db, 'Broadcasts');
        const q = query(broadcastsRef, orderBy('timestamp', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const broadcastList = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setBroadcasts(broadcastList);
            // Check for new messages and notify
            snapshot.docChanges().forEach(async (change) => {
                if (change.type === 'added') {
                    const newMessage = change.doc.data();
                    if (newMessage.isNew) {
                        Alert.alert('New Broadcast Message', newMessage.message);
                        await updateDoc(doc(db, "Broadcasts", change.doc.id), {
                            isNew: false
                        })
                    }
                }
            });
        });
        return () => unsubscribe();
    }, []);

    const renderBroadcastItem = ({ item }) => {
        const dateObj = new Date(item.timestamp);
        const formattedDate = dateObj.toLocaleDateString();
        const formattedTime = dateObj.toLocaleTimeString();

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
        <View style={styles.container}>
            <Text style={styles.timestamp}>Current user: {userData.firstName} {userData.surname}</Text>
            <FlatList
                data={broadcasts}
                keyExtractor={(item) => item.id}
                renderItem={renderBroadcastItem}
                contentContainerStyle={styles.broadcastList}
            />
        </View>
    );
}

export default GuardBroadcastsScreen;

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff', },
    broadcastList: { paddingBottom: 20, },
    broadcastItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#ccc', },
    broadcastText: { fontSize: 16, },
    dateAndTime: { flexDirection: 'row', gap: 10, },
    timestamp: { fontSize: 12, color: '#888', },
});