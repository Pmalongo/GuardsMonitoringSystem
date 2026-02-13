import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import CustomHeader from '../Components/CustomHeader';

const HomeScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { userData } = route.params || {};
  const [guardsCount, setGuardsCount] = useState(0);
  const [supervisorsCount, setSupervisorsCount] = useState(0);
  const [checkedInGuards, setCheckedInGuards] = useState(0);
  const [unreadMessages, setUnreadMessages] = useState(0);

  useEffect(() => {
    // Fetch data from Firestore or API
    const fetchGuardsCount = async () => {
      // ...
    };
    const fetchSupervisorsCount = async () => {
      // ...
    };
    const fetchCheckedInGuards = async () => {
      // ...
    };
    const fetchUnreadMessages = async () => {
      // ...
    };

    fetchGuardsCount();
    fetchSupervisorsCount();
    fetchCheckedInGuards();
    fetchUnreadMessages();
  }, []);

  return (
    <View style={styles.mainContainer}>
      <CustomHeader
        title="Dashboard" 
        navigation={navigation} 
        userData={userData} 
      />
      <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.title}>Guards</Text>
        <Text style={styles.count}>{guardsCount}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.title}>Supervisors</Text>
        <Text style={styles.count}>{supervisorsCount}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.title}>Guards Checked In</Text>
        <Text style={styles.count}>{checkedInGuards}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.title}>Unread Messages</Text>
        <Text style={styles.count}>{unreadMessages}</Text>
      </View>
    </View>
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
    padding: 20,
  },
  section: {
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  count: {
    fontSize: 24,
    color: 'tomato',
  },
});

export default SupervisorHomeScreen;
