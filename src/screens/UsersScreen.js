
// UsersScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, TextInput, KeyboardAvoidingView, Platform, ScrollView, Modal} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { FontAwesome } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { db } from '../../firebaseConfig';
import { collection, addDoc, deleteDoc, getDocs, doc, setDoc, } from 'firebase/firestore';
import { getAuth, signOut } from 'firebase/auth';
import { useRoute, useNavigation } from '@react-navigation/native';
import CustomHeader from '../Components/CustomHeader';

function UsersScreen() {
  const route = useRoute();
  const { userData } = route.params;
  console.log('UsersScreen userData:', userData); // Add this line
  const navigation = useNavigation();
  const auth = getAuth();

  //const userData = routeData.params ? routeData.params.userData : null;

  const [users, setUsers] = useState([]);
  const [Location, setLocation] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('');



useEffect(() => {
  navigation.setOptions({
    title: 'Users',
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
            navigation.replace('Login'); // Same as BroadcastScreen
          } catch (error) {
            Alert.alert('Error', error.message);
          }
        },
      },
    ],
    { cancelable: false }
  );
};

  




  
  const openLocationPicker = (userId) => {
    setSelectedUserId(userId);
    setShowLocationPicker(true); // Show modal
  };
  
  const assignLocation = async () => {
    try {
      const userRef = doc(db, 'Users', selectedUserId);
      await setDoc(userRef, { locationId: selectedLocation }, { merge: true });
      Alert.alert('Location assigned successfully');
      setShowLocationPicker(false);
      fetchUsers(); // Refresh the user list
    } catch (error) {
      console.error('Error assigning location:', error);
    }
  };

  const [newUser, setNewUser] = useState({
    empNo: '',
    firstName: '',
    surname: '',
    email: '',
    password: '',
    role: 'Guard', // Default to 'Guard'
    phone: '',
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [editingUserId, setEditingUserId] = useState(null);

  useEffect(() => {
    fetchUsers();
    fetchLocation();
  }, []);

  const fetchUsers = async () => {
    try {
      const usersRef = collection(db, 'Users');
      const querySnapshot = await getDocs(usersRef);
      const userList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setUsers(userList);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };
  const fetchLocation = async () => {
    try {
      const locationRef = collection(db, 'Location');
      const querySnapshot = await getDocs(locationRef);
      const locationList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setLocation(locationList);
    } catch (error) {
      console.error('Error fetching locations:', error);
    }
  };

  // Function to clear input fields
  const clearFields = () => {
    setNewUser({
      empNo: '',
      firstName: '',
      surname: '',
      email: '',
      password: '',
      role: 'Guard', // Reset to default 'Guard'
      phone: '',
    });
    setSelectedLocation(''); 
    setEditingUserId(null); // Also reset editingUserId
  };

  const addUser = async () => {
    if (
      !newUser.empNo ||
      !newUser.firstName ||
      !newUser.surname ||
      !newUser.phone||
      !selectedLocation 
    ) {
      Alert.alert('All fields are required');
      return;
    }
    const userData = {
      ...newUser,
      locationId: selectedLocation, 
    };
    try {
      if (editingUserId) {
        // Update existing user
        const userRef = doc(db, 'Users', editingUserId);
        await setDoc(userRef, userData, { merge: true }); // Make sure to pass the updated userData
        Alert.alert('User updated successfully');
        setEditingUserId(null); // Reset after updating
      } else {
        // Add new user
        await addDoc(collection(db, 'Users'), userData); // Include the location when adding
        Alert.alert('User added successfully');
      }
  
      clearFields(); // Automatically clear the fields after saving
      fetchUsers();
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const editUser = (userId, userData) => {
    setNewUser({
      empNo: userData.empNo || '',
      firstName: userData.firstName || '',
      surname: userData.surname || '',
      email: userData.email || '',
      password: userData.password || '',
      role: userData.role || 'Guard', // Default to 'Guard' if not provided
      phone: userData.phone || '',
      
    });
    setSelectedLocation(userData.locationId || '');
    setEditingUserId(userId);
  };

  const removeUser = async (userId, userName) => {
    Alert.alert('Confirm', `Are you sure you want to delete ${userName}?`, [
      { text: 'Cancel' },
      {
        text: 'Delete',
        onPress: async () => {
          try {
            await deleteDoc(doc(db, 'Users', userId));
            Alert.alert('User deleted');
            fetchUsers();
          } catch (error) {
            console.error('Error deleting user:', error);
          }
        },
      },
    ]);
  };

  const filteredUsers = users.filter((user) =>
    (user.firstName
      ? user.firstName.toLowerCase()
      : ''
    ).includes(searchTerm.toLowerCase()) ||
    (user.surname
      ? user.surname.toLowerCase()
      : ''
    ).includes(searchTerm.toLowerCase())
  );

  const renderUserItem = ({ item }) => {
    const userName = `${item.firstName} ${item.surname}`;

    return (
      <View style={styles.userItem}>
        <View style={styles.userInfo}>
          <Text style={styles.userText}>{userName}</Text>
          <Text style={styles.userSubText}>Role: {item.role}</Text>
          <Text style={styles.userSubText}>Phone: {item.phone}</Text>
        </View>
        <View style={styles.itemIconsCover}>
          <TouchableOpacity onPress={() => editUser(item.id, item)}>
            <Ionicons name="create-outline" size={24} color="red" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => removeUser(item.id, userName)}>
            <Ionicons name="trash" size={24} color="red" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => openLocationPicker(item.id)}>
          <Ionicons name="location-outline" size={24} color="blue" />
        </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <CustomHeader
        title="Users"
        navigation={navigation}
        userData={userData}
      />
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingcontainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={200}
      >
        <ScrollView Style={styles.scrollableContainer}>     {/* contentContainer */}

          <View style={styles.formCover}>
            {/* Search Bar */}
            <TextInput
              style={styles.searchInput}
              placeholder="Search by name"
              value={searchTerm}
              onChangeText={setSearchTerm}
            />

            {/* Add/Edit User Form */}
            <View style={styles.addUserForm}>
              <TextInput
                style={styles.input}
                placeholder="Email"
                value={newUser.email}
                onChangeText={(text) =>
                  setNewUser({ ...newUser, email: text })
                }
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <TextInput
                style={styles.input}
                placeholder="Employee Number"
                value={newUser.empNo}
                onChangeText={(text) =>
                  setNewUser({ ...newUser, empNo: text })
                }
              />
              <TextInput
                style={styles.input}
                placeholder="First Name"
                value={newUser.firstName}
                onChangeText={(text) =>
                  setNewUser({ ...newUser, firstName: text })
                }
              />
              <TextInput
                style={styles.input}
                placeholder="Surname"
                value={newUser.surname}
                onChangeText={(text) =>
                  setNewUser({ ...newUser, surname: text })
                }
              />
              <TextInput
                style={styles.input}
                placeholder="Phone Number"
                value={newUser.phone}
                onChangeText={(text) =>
                  setNewUser({ ...newUser, phone: text })
                }
                keyboardType="phone-pad"
              />

              

              <TextInput
                style={styles.input}
                placeholder="Password"
                value={newUser.password}
                onChangeText={(text) =>
                  setNewUser({ ...newUser, password: text })
                }
                secureTextEntry
              />

              {/* Buttons: Save User and Clear Fields */}
              <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.saveButton} onPress={addUser}>
                  <Text style={styles.addButtonText}>
                    {editingUserId ? 'Update User' : 'Save'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.clearButton} onPress={clearFields}>
                  <Text style={styles.addButtonText}>Clear</Text>
                </TouchableOpacity>
              </View>

              <Modal visible={showLocationPicker} transparent={true}>
                <View style={styles.modalContainer}>
                  <View style={styles.modalContent}>
                    <Text>Select Location</Text>
                    <Picker
                      selectedValue={selectedLocation}
                      onValueChange={(itemValue) => setSelectedLocation(itemValue)}
                      style={styles.picker}
                    >
                      {Location.map((loc) => (
                        <Picker.Item key={loc.id} label={loc.locationName} value={loc.id} />
                      ))}
                    </Picker>
                    <TouchableOpacity onPress={assignLocation} style={styles.saveButton}>
                      <Text style={styles.addButtonText}>Assign Location</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setShowLocationPicker(false)} style={styles.clearButton}>
                      <Text style={styles.addButtonText}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                  </View>
                </Modal>
            </View>
          </View>
        </ScrollView>

        {/* Users List */}
        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.id}
          renderItem={renderUserItem}
          contentContainerStyle={styles.usersList}
        />
      </KeyboardAvoidingView>
    </View>
  );
}

export default UsersScreen;

const styles = StyleSheet.create({
  // mainContainer: { width: '100%', paddingHorrizontal: 20, paddingHorizontal: 1, backgroundColor: '#fff', },
  // container: { paddingVertical: 1, backgroundColor: '#fff', },
  //backgroundColor: '#db9e9eff',
keyboardAvoidingcontainer: {
  width: '100%', paddingHorizontal: 20, backgroundColor: '#db9e9eff', 
},
scrollableContainer: {
  flex: 1, width: '100%', paddingHorrizontal: '20%', paddingHorizontal: 1, backgroundColor: '#714f4fff',justifyContent: 'center',
},

  // headerRightContainer: { flexDirection: 'row', alignItems: 'center', marginRight: 10 },
  // headerText: { fontSize: 16, fontWeight: 'bold', color: '#333' },

  searchInput: { height: 40, borderColor: 'gray', borderWidth: 1, borderRadius: 5, paddingHorizontal: 10, marginHorizontal: 15, marginVertical: 20, },
  addUserForm: { flex: 1, width: '100%', paddingHorizontal: 10, marginBottom: 20, alignItems: 'center', },
  input: { width: '100%', height: 40, borderColor: 'gray', borderWidth: 1, borderRadius: 10, marginHorizontal: 15, marginBottom: 8, },
  pickerContainer: { borderWidth: 1, borderColor: 'gray', borderRadius: 10, marginBottom: 5, },
  pickerLabel: { marginLeft: 10, marginTop: 10, },
  picker: { height: 40, },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-between', },
  saveButton: { backgroundColor: 'tomato', /* backgroundColor: '#4CAF50',*/ backgroundColor: '#f44336', padding: 10, borderRadius: 10, width: '48%', marginTop:5, },
  clearButton: { backgroundColor: 'gray', padding: 10, borderRadius: 10, width: '48%', marginTop:5, },
  addButtonText: { color: '#fff', textAlign: 'center', },
  usersList: { paddingBottom: 20, },
  userItem: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderBottomColor: '#ccc', },
  userInfo: {},
  userText: { fontSize: 16, fontWeight: 'bold', },
  userSubText: { fontSize: 14, color: '#888', },
  itemIconsCover: { flexDirection: 'row', alignItems: 'center', gap: 10, },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)', },
  modalContent: { backgroundColor: 'white', padding: 20, borderRadius: 10, width: '80%', },
});


