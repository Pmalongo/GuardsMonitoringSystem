  import React, { useState, useEffect } from 'react';
  import { View, TextInput, TouchableOpacity, FlatList, Text, StyleSheet, Alert } from 'react-native';
  import { FontAwesome } from '@expo/vector-icons';
  import { format } from 'date-fns';
  import { collection, addDoc, query, orderBy, onSnapshot } from 'firebase/firestore';
  import { getAuth, signOut } from 'firebase/auth';
  import { db } from '../../firebaseConfig';
  import { useRoute, useNavigation } from '@react-navigation/native';

  const ChatScreen = ({ route }) => {
    route = useRoute();
    const navigation = useNavigation();
    const { userData } = route.params;
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const auth = getAuth();

    // Set custom header with user's first name and logout icon
    useEffect(() => {
      navigation.setOptions({
        title: 'Chat',
        headerRight: () => (
          <View style={styles.headerRightContainer}>
            <Text style={styles.headerText}>{userData.firstName}</Text>
            <TouchableOpacity onPress={handleLogout}>
              <FontAwesome name="sign-out" size={24} color="red" style={{ marginLeft: 10 }} />
            </TouchableOpacity>
          </View>
        ),
      });
    }, [navigation, userData]);
    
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
                navigation.replace('Login'); // Redirect to Login
              } catch (error) {
                Alert.alert('Error', error.message);
              }
            },
          },
        ],
        { cancelable: false }
      );
    };

    useEffect(() => {
     const messagesRef = collection(db, 'Chats');
     const q = query(messagesRef, orderBy('createdAt', 'desc'));
     const unsubscribe = onSnapshot(q, (snapshot) => {
       const fetchedMessages = snapshot.docs.map((doc) => ({
         id: doc.id,
         ...doc.data(),
       }));
       setMessages(fetchedMessages);
     });
     return () => unsubscribe();
   }, []);
 
     const [isSending, setIsSending] = useState(false);
     const sendMessage = async () => {
       if (message.trim()) {
         setIsSending(true); // Show loading state
       try {
           await addDoc(collection(db, 'Chats'), {
             text: message,
             createdAt: new Date(),
             senderId: userData.empNo, 
             senderName: `${userData.firstName} ${userData.surname}`, // Sender's full name
           });
           setMessage(''); // Clear input after sending
         } catch (error) {
           alert("Failed to send message! Please try again.");
         } finally {
           setIsSending(false); // Hide loading state
         }
       }
     };
     const isMessageSentByUser = (senderId) => senderId === userData.empNo;

     const formatTimestamp = (timestamp) => {
      if (!timestamp) {
        return ''; // Return an empty string if timestamp is missing
      }
      let date;
      if (timestamp.toDate) {
        date = timestamp.toDate(); // Convert Firestore Timestamp to Date
      } else {
        date = new Date(timestamp);
      }
      if (isNaN(date)) {
        return 'Invalid date'; // Return if the date is invalid
      }
      return `${format(date, 'p')}  ${format(date, 'PP')}`; // Custom format string
    };
    
    return (
      <View style={styles.container}>
        <FlatList
          data={messages}
          renderItem={({ item }) => (
            <View
              style={[
                styles.messageContainer,
                isMessageSentByUser(item.senderId) ? styles.sentMessage : styles.receivedMessage,
              ]}
            >
             <Text style={[styles.senderName, isMessageSentByUser(item.senderId) ? styles.senderNameSelf : null]}>{item.senderName || 'Unknown Sender'}</Text>
              <Text style={styles.messageText}>{item.text}</Text>
              <Text style={styles.timestamp}>{formatTimestamp(item.createdAt)}</Text>
            </View>
          )}
          keyExtractor={(item) => item.id}
          inverted
        />
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type your message..."
            value={message}
            onChangeText={setMessage}
            multiline={true}
            numberOfLines={1}
          />
          <TouchableOpacity style={styles.sendBtnCover} onPress={sendMessage} disabled={isSending}>
           {isSending ? (
             <Text style={{ color: 'gray' }}>Sending...</Text>
           ) : (
            <FontAwesome name="send" size={20} color="tomato" />
           )}
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  export default ChatScreen;
  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 5, },
    headerRightContainer: { flexDirection: 'row', alignItems: 'center', marginRight: 10, },
    headerText: { fontSize: 16, fontWeight: 'bold', color: '#333', },
    messageContainer: { padding: 10, marginVertical: 5, maxWidth: '90%', borderRadius: 10, },
    sentMessage: { alignSelf: 'flex-end', backgroundColor: '#a4d2ee', borderTopLeftRadius: 10, borderTopRightRadius: 10, borderBottomLeftRadius: 10, borderBottomRightRadius: 0, elevation: 2, },
    receivedMessage: { alignSelf: 'flex-start', backgroundColor: '#E5E5EA', borderTopLeftRadius: 0, borderTopRightRadius: 10, borderBottomLeftRadius: 10, borderBottomRightRadius: 10, },
    senderName: { color: '#353535', fontSize: 12, fontWeight: 900, marginBottom: 5, },
    senderNameSelf: { color: '#353535', textAlign:'right', fontWeight: 900, marginBottom: 5, },
    messageText: { fontSize: 14, marginBottom: 0, },
    timestamp: { fontSize: 12, color: '#353535', textAlign: 'right', marginTop: 5, },
    inputContainer: { flexDirection: 'row', alignItems: 'flex-end', gap: 5, padding: 5, borderTopColor: '#ccc', borderTopWidth: 1, },
    sendBtnCover: { paddingHorizontal: 15, paddingVertical: 11, backgroundColor: 'transparent', borderRadius: 3, },
    input: { flex: 1, borderColor: '#ccc', fontSize: 15, borderWidth: 1, borderRadius: 10, paddingHorizontal: 15, paddingVertical: 10, maxHeight: 120, minHeight: 40, textAlignVertical: 'top', },
  });


