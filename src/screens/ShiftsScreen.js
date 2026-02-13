// ShiftsScreen.js
import React, { useState, useEffect } from 'react';
import { useRoute, useNavigation } from '@react-navigation/native';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet, Alert,
  TextInput, KeyboardAvoidingView, Platform, Modal, ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Picker } from '@react-native-picker/picker';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebaseConfig';

import CustomHeader from '../Components/CustomHeader';

const ShiftsScreen = () => {
  const [shifts, setShifts] = useState([]);
  const [guards, setGuards] = useState([]); // Store all guards here
  const [shiftName, setShiftName] = useState('');
  const [shiftDate, setShiftDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [selectedGuards, setSelectedGuards] = useState([]);
  const [selectedShift, setSelectedShift] = useState('Day Shift'); // Track which shift is selected
  const [isEditing, setIsEditing] = useState(false);
  const [currentShiftId, setCurrentShiftId] = useState(null);
  const [modalVisible, setModalVisible] = useState(false); // Track modal visibility

  const route = useRoute();
  const { userData } = route.params;
  const navigation = useNavigation();

  // Fetch all shifts and guards
  const fetchShiftsAndGuards = async () => {
    const shiftsCollection = collection(db, 'Shifts');
    const usersCollection = collection(db, 'Users'); // Assuming guards are in Users collection
    const shiftSnapshot = await getDocs(shiftsCollection);
    const usersSnapshot = await getDocs(usersCollection);
  
    const shiftList = shiftSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const guardList = usersSnapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }))
      .filter(user => user.role === 'Guard'); // Filter guards by role
  
    setShifts(shiftList);
    setGuards(guardList); // Now guards should be available
  };
  useEffect(() => {
    fetchShiftsAndGuards();
  }, []);

  // Create a new shift
  const createShift = async () => {
    setIsEditing(false);
    if (shiftName && startTime && endTime && selectedGuards.length) {
      const newShift = {
        name: shiftName,
        startTime: startTime,
        endTime: endTime,
        guards: selectedGuards,
      };

      try {
        await addDoc(collection(db, 'Shifts'), newShift);
        Alert.alert('Shift added successfully');
        fetchShiftsAndGuards(); // Refresh shift list
        clearForm();
        setModalVisible(false);
      } catch (error) {
        Alert.alert('Error adding shift', error.message);
      }
    } else {
      Alert.alert('Please fill all fields');
    }
    
  };

  // Update an existing shift
  const updateShift = async () => {
    setIsEditing(false);
    const shiftRef = doc(db, 'Shifts', currentShiftId);
    const updatedShift = {
      name: shiftName,
      startTime: startTime,
      endTime: endTime,
      guards: selectedGuards,
    };

    try {
      await updateDoc(shiftRef, updatedShift);
      Alert.alert('Shift updated successfully');
      fetchShiftsAndGuards();
      clearForm();
      setIsEditing(false);
      setModalVisible(false);
    } catch (error) {
      Alert.alert('Error updating shift', error.message);
    }
  };

  // Delete a shift
  const deleteShift = async (id) => {
    const shiftRef = doc(db, 'Shifts', id);
    try {
      await deleteDoc(shiftRef);
      Alert.alert('Shift deleted successfully');
      fetchShiftsAndGuards();
    } catch (error) {
      Alert.alert('Error deleting shift', error.message);
    }
  };

  // Clear form fields
  const clearForm = () => {
    setShiftName('');
    setStartTime('');
    setEndTime('');
    setSelectedGuards([]);
    setIsEditing(false);
    setCurrentShiftId(null);
  };

  
  // Set up editing for a shift
  const editShift = (shift) => {
    setIsEditing(true);
    setShiftName(shift.name);
    setStartTime(shift.startTime);
    setEndTime(shift.endTime);
    setSelectedGuards(shift.guards); // Set guards for the selected shift
    setCurrentShiftId(shift.id);
    setModalVisible(true);
  };

  // Get guards assigned to the selected shift
  const getGuardsForSelectedShift = () => {
    const selectedShiftData = shifts.find(shift => shift.name === selectedShift);
    return selectedShiftData ? selectedShiftData.guards : [];
  };

  // UI for rendering each guard in the selected shift
  // const renderGuard = ({ item }) => (
  //   <View style={styles.guardItem}>
  //     <Text>{item}</Text>
  //   </View>
  // );
  const renderShift = ({ item }) => {
    // Map guard IDs to guard names
    const guardNames = item.guards
      .map(guardId => guards.find(guard => guard.id === guardId))
      .filter(Boolean) // Ensure we only include valid guards
      .map(guard => `${guard.firstName} ${guard.surname}`)
      .join(', ');
  
    return (
      <View style={styles.shiftItem}>
        <Text>{`Shift: ${item.name}`}</Text>
        <Text>{`Date: ${item.date}`}</Text>
        <Text>{`Time: ${item.startTime} - ${item.endTime}`}</Text>
        <Text>{`Guards: ${guardNames}`}</Text>
        <View style={styles.actionsContainer}>
          <TouchableOpacity onPress={() => editShift(item)} style={styles.actionButton}>
            <Ionicons name="pencil" size={20} color="blue" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => deleteShift(item.id)} style={styles.actionButton}>
            <Ionicons name="trash" size={20} color="red" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  {guards.map(guard => (
    <TouchableOpacity
      key={guard.id}
      style={[styles.guardSelectItem, selectedGuards.includes(guard.id) && styles.selectedGuard]}
      onPress={() => toggleGuardSelection(guard.id)} // Custom function to toggle selection
    >
      <Text>{`${guard.firstName} ${guard.surname}`}</Text>
    </TouchableOpacity>
  ))}
  
  // Helper function to toggle guard selection
  const toggleGuardSelection = (guardId) => {
    setSelectedGuards(prevSelected => {
      if (prevSelected.includes(guardId)) {
        // If already selected, remove it
        return prevSelected.filter(id => id !== guardId);
      } else {
        // Otherwise, add it
        return [...prevSelected, guardId];
      }
    });
  };
  return (
    <View style={styles.mainContainer}>
      <CustomHeader
          title="Shifts" 
          navigation={navigation} 
          userData={userData} 
        />
      <View style={styles.container}>
        <View style={styles.mainHeader}>
          <Text style={styles.headerText}>Manage Shifts</Text>
          <View style={styles.headerButtons}>
            <TouchableOpacity onPress={() => setModalVisible(true)}>
              <Ionicons name="add-circle-outline" size={24} color="tomato" />
            </TouchableOpacity>
            {/* Edit button (add this section) */}
            {selectedShift && ( // Only show edit button if a shift is selected
              <TouchableOpacity onPress={() => editShift(shifts.find(shift => shift.name === selectedShift))}>
                <Ionicons name="pencil-outline" size={24} color="gray" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Switch/Tab for selecting between Day Shift, Night Shift, and Relief */}
        <View style={styles.shiftTabs}>
          {['Day Shift', 'Night Shift', 'Relief'].map((shift) => (
            <TouchableOpacity
              key={shift}
              style={[styles.shiftTab, selectedShift === shift && styles.selectedTab]}
              onPress={() => setSelectedShift(shift)}
            >
              <Text style={[styles.tabText, selectedShift === shift && styles.selectedTabText]}>
                {shift}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* List of Guards associated with the selected shift */}
          <FlatList
            data={shifts} // List of shifts from Firebase
            renderItem={renderShift} // Render function for each shift
            keyExtractor={(item) => item.id} // Ensure unique key
            ListEmptyComponent={<Text>No shifts available</Text>} // Show if no shifts
          />

        {/* Modal for creating/updating a shift */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() =>[setModalVisible(false), setIsEditing(false)] }
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalHeaderText}>{isEditing ? 'Edit Shift' : 'Create New Shift'}</Text>

              <TextInput
                style={styles.input}
                placeholder="Shift Name"
                value={shiftName}
                onChangeText={setShiftName}
              />
              <TextInput
                style={styles.input}
                placeholder="Start Time (HH:MM)"
                value={startTime}
                onChangeText={setStartTime}
              />
              <TextInput
                style={styles.input}
                placeholder="End Time (HH:MM)"
                value={endTime}
                onChangeText={setEndTime}
              />

              <Text>Assign Guards:</Text>
              <Picker
                selectedValue={selectedGuards}
                onValueChange={(itemValue) => setSelectedGuards([...selectedGuards, itemValue])}
                style={styles.picker}
                multiple
              >
                {guards.map(guard => (
                  <Picker.Item key={guard.id} label={`${guard.firstName} ${guard.surname}`} value={guard.id} />
                ))}
              </Picker>

              <TouchableOpacity
                onPress={isEditing ? updateShift : createShift}
                style={styles.submitButton}
              >
                <Text style={styles.submitText}>{isEditing ? 'Update Shift' : 'Create Shift'}</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={clearForm} style={styles.clearButton}>
                <Text style={styles.clearText}>Clear Form</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
};

export default ShiftsScreen;

const styles = StyleSheet.create({
  mainContainer: { flex: 1, width: '100%', paddingVertical: 5, paddingHorizontal: 2, backgroundColor: '#fff', },
  container: { flex: 1, padding: 20, backgroundColor: 'white', },
  container: { flex: 1, padding: 20, backgroundColor: 'white', },
  mainHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', },
  headerText: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, },
  headerButtons: { flexDirection: 'row', gap: 10, },
  shiftTabs: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20, },
  shiftTab: { padding: 10, borderWidth: 1, borderColor: 'grey', borderRadius: 5, },
  selectedTab: { backgroundColor: 'lightblue', },
  tabText: { fontSize: 16, },
  selectedTabText: { fontWeight: 'bold', },
  guardList: { marginBottom: 20, },
  guardItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: 'grey', },
  createButton: { padding: 15, backgroundColor: 'tomato', borderRadius: 5, alignItems: 'center', },
  createButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold', },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)', },
  modalContent: { width: '90%', padding: 20, backgroundColor: 'white', borderRadius: 10, },
  modalHeaderText: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, },
  input: { padding: 10, borderWidth: 1, borderColor: 'grey', borderRadius: 5, marginBottom: 10, },
  picker: { height: 50, width: '100%', marginBottom: 20, },
  submitButton: { padding: 15, backgroundColor: 'blue', borderRadius: 5, alignItems: 'center', marginBottom: 10, },
  submitText: { color: 'white', fontSize: 18, },
  clearButton: { padding: 15, backgroundColor: 'red', borderRadius: 5, alignItems: 'center', },
  clearText: { color: 'white', fontSize: 18, },
  guardSelectItem: { padding: 10, borderBottomWidth: 1, borderBottomColor: 'gray', },
  selectedGuard: { backgroundColor: 'lightgreen',
     // Highlight selected guard 
     },

  actionsContainer: { flexDirection: 'row', minWidth: '60%', gap: 50, marginBlock: 20, backgroundColor: 'blue', }
});
