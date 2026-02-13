import React, { useState, useEffect } from 'react';
import { View, Text, Button, ScrollView, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { db } from '../../firebaseConfig';
import { collection, query, where, getDocs, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { useRoute, useNavigation } from '@react-navigation/native';
import CustomHeader from '../Components/CustomHeader';

const ManageShiftsScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { userData } = route.params || {};
  const [shifts, setShifts] = useState([]);
  const [selectedShift, setSelectedShift] = useState(null);
  const [newShiftData, setNewShiftData] = useState({
    startTime: '',
    endTime: '',
    location: '',
    guards: [],
    notes: '',
  });

  useEffect(() => {
    const fetchShifts = async () => {
      const shiftsRef = collection(db, 'Shifts');
      const querySnapshot = await getDocs(shiftsRef);
      const shiftsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setShifts(shiftsData);
    };

    fetchShifts();
  }, []);

  const handleShiftSelect = (shiftId) => {
    setSelectedShift(shiftId);
  };

  const handleCreateShift = async () => {
    try {
      const newShiftRef = await addDoc(collection(db, 'Shifts'), newShiftData);
      setShifts([...shifts, { id: newShiftRef.id, ...newShiftData }]);
      setNewShiftData({
        startTime: '',
        endTime: '',
        location: '',
        guards: [],
        notes: '',
      });
    } catch (error) {
      console.error('Error creating shift:', error);
    }
  };

  const handleUpdateShift = async (updatedShift) => {
    try {
      await updateDoc(doc(db, 'Shifts', updatedShift.id), updatedShift);
      const updatedShifts = shifts.map(shift => (shift.id === updatedShift.id ? updatedShift : shift));
      setShifts(updatedShifts);
    } catch (error) {
      console.error('Error updating shift:', error);
    }
  };

  const handleDeleteShift = async (shiftId) => {
    try {
      await deleteDoc(doc(db, 'Shifts', shiftId));
      const updatedShifts = shifts.filter(shift => shift.id !== shiftId);
      setShifts(updatedShifts);
    } catch (error) {
      console.error('Error deleting shift:', error);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <CustomHeader
        title="Manage Shifts" 
        navigation={navigation} 
        userData={userData} 
      />
      <ScrollView contentContainerStyle={styles.container}>
      {/* Shift Calendar */}
      <Calendar
        // ... calendar configuration
      />

      {/* Shift Details */}
      {selectedShift && (
        <View>
          {/* Display shift details */}
        </View>
      )}

      {/* Create New Shift Form */}
      <View>
        {/* Input fields for start time, end time, location, guards, and notes */}
        <Button title="Create New Shift" onPress={handleCreateShift} />
      </View>
      
      {/* Shift History */}
      <View>
      <FlatList
        data={shifts}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleShiftSelect(item.id)}>
            {/* Display shift summary */}
          </TouchableOpacity>
        )}
        keyExtractor={item => item.id}
      />
      </View>
    </ScrollView>
    </View>
  );
};

export default ManageShiftsScreen;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
  container: {
    padding: 16,
  },
  // ... styles for your components
});

