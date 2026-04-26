import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function ARScreen({route, navigation}: any) {
  const {artwork} = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.title}>{artwork.name}</Text>
        <Text style={styles.desc}>{artwork.description}</Text>
        <Text style={styles.coords}>
          📍 {artwork.latitude}, {artwork.longitude}
        </Text>
      </View>
      <View style={styles.arPlaceholder}>
        <Text style={styles.arText}>📷 Vue AR</Text>
        <Text style={styles.arSubText}>
          La caméra AR s'affichera ici
        </Text>
      </View>
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.goBack()}>
        <Text style={styles.backBtnText}>← Retour</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#0a0a0a'},
  info: {
    padding: 20,
    backgroundColor: '#1a1a2e',
    borderBottomWidth: 1,
    borderBottomColor: '#00d4ff',
  },
  title: {fontSize: 22, fontWeight: 'bold', color: '#fff'},
  desc: {fontSize: 14, color: '#aaa', marginTop: 5},
  coo