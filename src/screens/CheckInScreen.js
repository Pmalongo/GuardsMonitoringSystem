import React, { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import MapView, { Marker, Circle } from 'react-native-maps';
import { db } from '../../firebaseConfig';
import { collection, doc, getDoc, getDocs } from 'firebase/firestore';
import { useRoute, useNavigation } from '@react-navigation/native';
import CustomHeader from '../Components/CustomHeader';

const CheckInScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { userData } = route.params || {};
  const userEmail = userData?.email;

  const [location, setLocation] = useState(null);
  const [shift, setShift] = useState('');
  const [locationName, setLocationName] = useState('');
  const [locationAddress, setLocationAddress] = useState('');
  const [errorMsg, setErrorMsg] = useState(null);
  const [assignedLocation, setAssignedLocation] = useState({
    latitude: -13.9626,
    longitude: 33.7741,
    radius: 200,
  });
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [checkInHistory, setCheckInHistory] = useState([]);

  const fetchAssignedLocation = async () => {
    try {
      const usersQuery = collection(db, 'Users');
      const querySnapshot = await getDocs(usersQuery);

      const userDoc = querySnapshot.docs.find(doc => doc.data().email === userEmail);

      if (userDoc) {
        const userData = userDoc.data();
        const locationId = userData.locationId;

        const locationDocRef = doc(db, 'Location', locationId);
        const locationDoc = await getDoc(locationDocRef);

        if (locationDoc.exists()) {
          const locationData = locationDoc.data();
          setAssignedLocation({
            latitude: locationData.locationCoordinates.latitude,
            longitude: locationData.locationCoordinates.longitude,
            radius: 100,
          });
          setLocationName(locationData.locationName);
          setLocationAddress(locationData.locationAddress);
        } else {
          setErrorMsg('Assigned location not found.');
        }
      } else {
        setErrorMsg('User data not found.');
      }
    } catch (error) {
      setErrorMsg('Failed to fetch assigned location.');
    }
  };

  const fetchAssignedShift = async () => {
    try {
      const shiftsQuery = collection(db, 'Shifts');
      const querySnapshot = await getDocs(shiftsQuery);

      querySnapshot.forEach(doc => {
        const shiftData = doc.data();
        if (shiftData.guardId === userData.id) {
          setShift(`${shiftData.name} ${shiftData.startTime} - ${shiftData.endTime}`);
        }
      });

      if (!shift) {
        setErrorMsg('No shift assigned for this guard.');
      }
    } catch (error) {
      setErrorMsg('Failed to fetch assigned shift.');
    }
  };

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location.coords);

      fetchAssignedLocation();
      fetchAssignedShift();
    })();

    setCheckInHistory([
      { date: '2024-09-20', time: '06:05 AM' },
      { date: '2024-09-19', time: '06:10 AM' },
    ]);
  }, []);

  const handleCheckIn = () => {
    if (!location || !assignedLocation) return;

    const distance = getDistanceFromLatLonInMeters(
      location.latitude,
      location.longitude,
      assignedLocation.latitude,
      assignedLocation.longitude
    );

    if (distance <= assignedLocation.radius) {
      setIsCheckingIn(true);
      setTimeout(() => {
        Alert.alert('Check-In Successful', 'You have successfully checked in.');
        setIsCheckingIn(false);
      }, 2000);
    } else {
      Alert.alert('Check-In Failed', 'You are not at your assigned location.');
    }
  };

  const getDistanceFromLatLonInMeters = (lat1, lon1, lat2, lon2) => {
    const deg2rad = deg => deg * (Math.PI / 180);
    const R = 6371e3;
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  return (
    <View style={styles.mainContainer}>
      <CustomHeader
        title="Guard Check-In" 
        navigation={navigation} 
        userData={userData} 
      />
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerSubtitle}>Ensure you are at your assigned location before checking in.</Text>
          <Text style={styles.headerSubtitle}>Name: {userEmail}</Text>
        </View>

      <View style={styles.locationInfo}>
        <FontAwesome name="map-marker" size={24} color="tomato" />
        <View style={styles.locationDetails}>
          <Text style={styles.locationText}>Assigned Location: {locationName}</Text>
          <Text style={styles.locationText}>Address: {locationAddress}</Text>
          <Text style={styles.locationText}>Shift: {shift}</Text>
        </View>
      </View>

      <View style={styles.mapContainer}>
        {location ? (
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: location.latitude || assignedLocation.latitude,
              longitude: location.longitude || assignedLocation.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
          >
            <Marker
              coordinate={assignedLocation}
              title="Assigned Location"
              description="You must be within this area to check in."
            />
            <Marker coordinate={location} title="Your Location" pinColor="blue" />
            <Circle
              center={assignedLocation}
              radius={assignedLocation.radius}
              strokeColor="rgba(255, 140, 0, 0.5)"
              fillColor="rgba(255, 140, 0, 0.2)"
            />
          </MapView>
        ) : (
          <ActivityIndicator size={40} color="#ff8c00" />
        )}
      </View>

      <View style={styles.checkInButtonContainer}>
        <TouchableOpacity
          style={[
            styles.checkInButton,
            { backgroundColor: isCheckingIn ? 'gray' : 'tomato' },
          ]}
          disabled={isCheckingIn}
          onPress={handleCheckIn}
        >
          {isCheckingIn ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.checkInButtonText}>Check In</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.historyContainer}>
        <Text style={styles.historyTitle}>Check-In History</Text>
        {checkInHistory.map((entry, index) => (
          <View key={index} style={styles.historyEntry}>
            <Text style={styles.historyText}>{`Date: ${entry.date}`}</Text>
            <Text style={styles.historyText}>{`Time: ${entry.time}`}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
  header: {
    padding: 20,
    backgroundColor: '#ffffff',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ff8c00',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6e6e6e',
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    margin: 10,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  locationDetails: {
    marginLeft: 10,
  },
  locationText: {
    fontSize: 16,
    color: '#333333',
  },
  mapContainer: {
    height: 250,
    margin: 10,
    borderRadius: 8,
    overflow: 'hidden',
  },
  map: {
    flex: 1,
  },
  checkInButtonContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  checkInButton: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    width: '90%',
  },
  checkInButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  historyContainer: {
    padding: 15,
    backgroundColor: '#ffffff',
    margin: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  historyEntry: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  historyText: {
    fontSize: 16,
    color: '#666666',
  },
});

export default CheckInScreen;


