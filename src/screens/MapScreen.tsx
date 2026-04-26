import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';

const ARTWORKS = [
  {
    id: '1',
    name: 'Œuvre 1',
    description: 'Place des Arts',
    latitude: 45.5088,
    longitude: -73.5692,
  },
  {
    id: '2',
    name: 'Œuvre 2',
    description: 'Vieux-Montréal',
    latitude: 45.5050,
    longitude: -73.5543,
  },
];

export default function MapScreen({navigation}: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Œuvres à Montréal</Text>
      <FlatList
        data={ARTWORKS}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('AR', {artwork: item})}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardDesc}>{item.description}</Text>
            <Text style={styles.cardAction}>Voir en AR →</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity
        style={styles.adminBtn}
        onPress={() => navigation.navigate('Admin')}>
        <Text style={styles.adminBtnText}>⚙️ Admin</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#0a0a0a', padding: 20},
  title: {fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 20},
  card: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#00d4ff',
  },
  cardTitle: {fontSize: 18, fontWeight: 'bold', color: '#fff'},
  cardDesc: {fontSize: 14, color: '#aaa', marginTop: 5},
  cardAction: {fontSize: 14, color: '#00d4ff', marginTop: 10},
  adminBtn: {
    backgroundColor: '#1a1a2e',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  adminBtnText: {color: '#fff', fontSize: 16},
});