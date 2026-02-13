import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import CustomHeader from '../Components/CustomHeader';

const SupervisorHomeScreen = () => {
  const [guardsCount, setGuardsCount] = useState(10);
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
    <View style={styles.container}>
      <CustomHeader
          title="Home" 
          navigation={navigation} 
          userData={userData} 
        />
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
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    flexWrap: 'wrap',
    flexDirection: 'row',
    gap: 10,
    padding: 25,
  },
  section: {
    // marginBottom: 20,
    borderRadius: 8,
    padding: 20,
    backgroundColor: '#ff9',
    width: 120,
  },
  title: {
    color: '#777',
    fontSize: 14,
    fontWeight: 'bold',
  },
  count: {
    fontSize: 14,
    color: 'tomato',
  },
});

export default SupervisorHomeScreen;
