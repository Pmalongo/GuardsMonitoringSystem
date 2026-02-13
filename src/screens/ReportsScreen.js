
// Reports Screen
import React, { useEffect, useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Animated, 
  Dimensions,
  RefreshControl,
  Alert,
  Modal,
  ScrollView
} from 'react-native';
import { 
  FontAwesome, 
  MaterialIcons, 
  Ionicons,
  Feather 
} from '@expo/vector-icons';
import { collection, getDocs, query, orderBy, where, doc, getDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { db } from '../../firebaseConfig';
import { useRoute, useNavigation } from '@react-navigation/native';
import CustomHeader from '../Components/CustomHeader';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

function ReportsScreen({ route }) {
  route = useRoute();
  const { userData } = route.params;
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [stats, setStats] = useState({
    total: 0,
    thisWeek: 0,
    thisMonth: 0,
    pending: 0,
    resolved: 0
  });
  
  const auth = getAuth();
  const navigation = useNavigation();
  const fadeAnim = new Animated.Value(0);
  const slideAnim = new Animated.Value(50);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);
      const reportsRef = collection(db, 'reports');
      let q;
      
      // Check if user is authenticated
      const currentUser = auth.currentUser;
      if (!currentUser) {
        console.error('No authenticated user found');
        Alert.alert('Error', 'Please login to view reports');
        return;
      }
      
      if (userData.role === 'supervisor') {
        q = query(reportsRef, orderBy('createdAt', 'desc'));
      } else {
        q = query(reportsRef, where('guardId', '==', currentUser.uid), orderBy('createdAt', 'desc'));
      }
      
      const querySnapshot = await getDocs(q);
      const reportsData = [];
      
      for (const doc of querySnapshot.docs) {
        const reportData = { id: doc.id, ...doc.data() };
        
        // Fetch guard details
        if (reportData.guardId) {
          const guardDoc = await getDoc(doc(db, 'users', reportData.guardId));
          if (guardDoc.exists()) {
            reportData.guardName = guardDoc.data().name || 'Unknown Guard';
          }
        }
        
        reportsData.push(reportData);
      }
      
      setReports(reportsData);
      calculateStats(reportsData);
    } catch (error) {
      console.error('Error fetching reports:', error);
      Alert.alert('Error', 'Failed to fetch reports');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [userData.role]);

  const calculateStats = (reportsData) => {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    
    const newStats = {
      total: reportsData.length,
      thisWeek: reportsData.filter(r => r.createdAt?.toDate() >= weekAgo).length,
      thisMonth: reportsData.filter(r => r.createdAt?.toDate() >= monthAgo).length,
      pending: reportsData.filter(r => r.status === 'pending').length,
      resolved: reportsData.filter(r => r.status === 'resolved').length
    };
    
    setStats(newStats);
  };

  useEffect(() => {
    // Add auth state listener
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        fetchReports();
      } else {
        console.log('User not authenticated');
        Alert.alert('Error', 'Please login to view reports');
      }
    });
    
    return () => unsubscribe();
  }, [fetchReports]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchReports();
  };

  const getReportTypeIcon = (type) => {
    switch (type) {
      case 'incident': return 'exclamation-triangle';
      case 'checkin': return 'check-circle';
      case 'emergency': return 'emergency';
      case 'maintenance': return 'wrench';
      default: return 'file-text';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#FFA500';
      case 'resolved': return '#4CAF50';
      case 'investigating': return '#2196F3';
      default: return '#9E9E9E';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#F44336';
      case 'medium': return '#FF9800';
      case 'low': return '#4CAF50';
      default: return '#9E9E9E';
    }
  };

  const StatCard = ({ icon, title, value, color, bgColor }) => (
    <Animated.View 
      style={[
        styles.statCard, 
        { backgroundColor: bgColor, transform: [{ translateY: slideAnim }] }
      ]}
    >
      <View style={styles.statIconContainer}>
        <FontAwesome name={icon} size={20} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </Animated.View>
  );

  const ReportItem = ({ item, index }) => (
    <Animated.View 
      style={[
        styles.reportItem,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
      ]}
    >
      <TouchableOpacity 
        onPress={() => {
          setSelectedReport(item);
          setModalVisible(true);
        }}
        style={styles.reportContent}
      >
        <View style={styles.reportHeader}>
          <View style={styles.reportTypeContainer}>
            <FontAwesome 
              name={getReportTypeIcon(item.type)} 
              size={20} 
              color="#2196F3" 
            />
            <Text style={styles.reportType}>{item.type?.toUpperCase() || 'GENERAL'}</Text>
          </View>
          <View style={styles.reportMeta}>
            <View style={[styles.priorityDot, { backgroundColor: getPriorityColor(item.priority) }]} />
            <Text style={styles.reportTime}>
              {item.createdAt?.toDate()?.toLocaleDateString() || 'Unknown date'}
            </Text>
          </View>
        </View>
        
        <Text style={styles.reportTitle} numberOfLines={2}>
          {item.title || 'Untitled Report'}
        </Text>
        
        <Text style={styles.reportDescription} numberOfLines={3}>
          {item.description || 'No description available'}
        </Text>
        
        <View style={styles.reportFooter}>
          <View style={styles.reportStatus}>
            <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.status) }]} />
            <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
              {item.status?.toUpperCase() || 'PENDING'}
            </Text>
          </View>
          {item.guardName && (
            <Text style={styles.guardName}>
              <FontAwesome name="user" size={12} color="#666" /> {item.guardName}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  const FilterButton = ({ type, label }) => (
    <TouchableOpacity
      style={[styles.filterButton, filterType === type && styles.activeFilter]}
      onPress={() => setFilterType(type)}
    >
      <Text style={[styles.filterText, filterType === type && styles.activeFilterText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const filteredReports = reports.filter(report => {
    if (filterType === 'all') return true;
    if (filterType === 'pending') return report.status === 'pending';
    if (filterType === 'resolved') return report.status === 'resolved';
    if (filterType === 'incident') return report.type === 'incident';
    return true;
  });

  return (
    <View style={styles.mainContainer}>
      <CustomHeader
        title="Reports Dashboard" 
        navigation={navigation} 
        userData={userData} 
      />
      
      <ScrollView 
        style={styles.container}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Stats Cards */}
        <Animated.View style={styles.statsContainer}>
          <StatCard 
            icon="file-text" 
            title="Total" 
            value={stats.total} 
            color="#2196F3" 
            bgColor="#E3F2FD" 
          />
          <StatCard 
            icon="clock-o" 
            title="This Week" 
            value={stats.thisWeek} 
            color="#FF9800" 
            bgColor="#FFF3E0" 
          />
          <StatCard 
            icon="calendar" 
            title="This Month" 
            value={stats.thisMonth} 
            color="#4CAF50" 
            bgColor="#E8F5E8" 
          />
          <StatCard 
            icon="exclamation-circle" 
            title="Pending" 
            value={stats.pending} 
            color="#F44336" 
            bgColor="#FFEBEE" 
          />
        </Animated.View>

        {/* Filter Buttons */}
        <View style={styles.filterContainer}>
          <FilterButton type="all" label="All" />
          <FilterButton type="pending" label="Pending" />
          <FilterButton type="resolved" label="Resolved" />
          <FilterButton type="incident" label="Incidents" />
        </View>

        {/* Reports List */}
        <View style={styles.reportsListContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Loading reports...</Text>
            </View>
          ) : filteredReports.length === 0 ? (
            <View style={styles.emptyContainer}>
              <FontAwesome name="folder-open" size={60} color="#ccc" />
              <Text style={styles.emptyText}>No reports found</Text>
              <Text style={styles.emptySubtext}>
                {filterType === 'all' 
                  ? 'No reports have been created yet' 
                  : `No ${filterType} reports found`}
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredReports}
              renderItem={({ item, index }) => <ReportItem item={item} index={index} />}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              scrollEnabled={false}
            />
          )}
        </View>
      </ScrollView>

      {/* Report Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedReport && (
              <>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Report Details</Text>
                  <TouchableOpacity onPress={() => setModalVisible(false)}>
                    <Ionicons name="close" size={24} color="#333" />
                  </TouchableOpacity>
                </View>
                
                <ScrollView style={styles.modalBody}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Type:</Text>
                    <Text style={styles.detailValue}>{selectedReport.type?.toUpperCase() || 'GENERAL'}</Text>
                  </View>
                  
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Priority:</Text>
                    <View style={styles.priorityContainer}>
                      <View style={[styles.priorityDot, { backgroundColor: getPriorityColor(selectedReport.priority) }]} />
                      <Text style={styles.detailValue}>{selectedReport.priority?.toUpperCase() || 'MEDIUM'}</Text>
                    </View>
                  </View>
                  
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Status:</Text>
                    <View style={styles.statusContainer}>
                      <View style={[styles.statusDot, { backgroundColor: getStatusColor(selectedReport.status) }]} />
                      <Text style={styles.detailValue}>{selectedReport.status?.toUpperCase() || 'PENDING'}</Text>
                    </View>
                  </View>
                  
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Date:</Text>
                    <Text style={styles.detailValue}>
                      {selectedReport.createdAt?.toDate()?.toLocaleString() || 'Unknown'}
                    </Text>
                  </View>
                  
                  {selectedReport.guardName && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Guard:</Text>
                      <Text style={styles.detailValue}>{selectedReport.guardName}</Text>
                    </View>
                  )}
                  
                  <View style={styles.detailSection}>
                    <Text style={styles.detailLabel}>Title:</Text>
                    <Text style={styles.detailTitle}>{selectedReport.title || 'Untitled'}</Text>
                  </View>
                  
                  <View style={styles.detailSection}>
                    <Text style={styles.detailLabel}>Description:</Text>
                    <Text style={styles.detailDescription}>{selectedReport.description || 'No description'}</Text>
                  </View>
                </ScrollView>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default ReportsScreen;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  
  // Stats Cards
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 16,
    gap: 12,
  },
  statCard: {
    width: (width - 48) / 2,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 8,
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  
  // Filter Buttons
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#e0e0e0',
  },
  activeFilter: {
    backgroundColor: '#2196F3',
  },
  filterText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#fff',
  },
  
  // Reports List
  reportsListContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  reportItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  reportContent: {
    padding: 16,
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  reportTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  reportType: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  reportMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  reportTime: {
    fontSize: 11,
    color: '#666',
  },
  reportTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    lineHeight: 22,
  },
  reportDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  reportFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reportStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  guardName: {
    fontSize: 11,
    color: '#666',
  },
  
  // Loading and Empty States
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: width - 32,
    maxHeight: height * 0.8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  modalBody: {
    padding: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  detailValue: {
    fontSize: 14,
    color: '#666',
    flex: 2,
    textAlign: 'right',
  },
  priorityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailSection: {
    marginBottom: 20,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
    lineHeight: 22,
  },
  detailDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
    lineHeight: 20,
  },
});
