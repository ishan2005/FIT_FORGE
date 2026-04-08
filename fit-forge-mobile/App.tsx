import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { initialize, requestPermission, readRecords } from 'react-native-health-connect';

export default function App() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [records, setRecords] = useState<any[]>([]);
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    async function initHealthConnect() {
      try {
        const isSupported = await initialize();
        setIsInitialized(isSupported);
      } catch (e) {
        console.error("Health Connect initialization failed", e);
      }
    }
    initHealthConnect();
  }, []);

  const requestPermissionsAndRead = async () => {
    try {
      await requestPermission([
        { accessType: 'read', recordType: 'ActiveCaloriesBurned' },
        { accessType: 'read', recordType: 'ExerciseSession' },
      ]);
      
      const timeRangeFilter = {
        operator: 'between' as const,
        startTime: new Date(Date.now() - 86400000).toISOString(),
        endTime: new Date().toISOString(),
      };
      
      const calories = await readRecords('ActiveCaloriesBurned', { timeRangeFilter });
      setRecords(calories.records);
      console.log("Health Records:", calories.records);
    } catch (e) {
      console.error("Permission or reading failed", e);
    }
  };

  const syncToBackend = async () => {
    // In a real scenario, this sends auth cookies or JWT
    try {
      // Mocking fetch call to Next.js Supabase backend
      // await fetch('https://fit-forge-api.com/sync', { ... })
      setTimeout(() => {
        setSynced(true);
      }, 1500);
    } catch (e) {
      console.error("Sync failed", e);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.title}>FIT FORGE</Text>
          <Text style={styles.subtitle}>Mobile Health Sync</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Status: {isInitialized ? 'Ready' : 'Unavailable'}</Text>
          <Text style={styles.cardText}>
            Connect your device's Health Connect to pull historical bio-metrics and feed the AI engine.
          </Text>
          <TouchableOpacity 
            style={[styles.button, !isInitialized && styles.buttonDisabled]} 
            onPress={requestPermissionsAndRead}
            disabled={!isInitialized}
          >
            <Text style={styles.buttonText}>Authorize Health Connect</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Data Sync</Text>
          <Text style={styles.cardText}>
            Found {records.length} recent calorie burn records.
          </Text>
          <TouchableOpacity 
            style={[styles.button, styles.syncButton, synced && styles.syncedButton]} 
            onPress={syncToBackend}
          >
            <Text style={styles.buttonText}>{synced ? 'Synced ✓' : 'Sync to Web Backend'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scroll: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    color: '#d946ef',
    fontWeight: '600',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#111111',
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333333',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  cardText: {
    color: '#888888',
    marginBottom: 24,
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#d946ef',
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#444444',
  },
  syncButton: {
    backgroundColor: '#6366f1',
  },
  syncedButton: {
    backgroundColor: '#10b981',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
