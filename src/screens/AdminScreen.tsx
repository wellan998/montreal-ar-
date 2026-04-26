import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

export default function AdminScreen() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [artist, setArtist] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  const handleSubmit = () => {
    if (!name || !latitude || !longitude) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }
    Alert.alert('Succès', `Œuvre "${name}" ajoutée !`);
    setName('');
    setDescription('');
    setArtist('');
    setLatitude('');
    setLongitude('');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Ajouter une œuvre</Text>

      <Text style={styles.label}>Nom *</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Nom de l'œuvre"
        placeholderTextColor="#666"
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={styles.input}
        value={description}
        onChangeText={setDescription}
        placeholder="Description"
        placeholderTextColor="#666"
      />

      <Text style={styles.label}>Artiste</Text>
      <TextInput
        style={styles.input}
        value={artist}
        onChangeText={setArtist}
        placeholder="Nom de l'artiste"
        placeholderTextColor="#666"
      />

      <Text style={styles.label}>Latitude *</Text>
      <TextInput
        style={styles.input}
        value={latitude}
        onChangeText={setLatitude}
        placeholder="45.5088"
        placeholderTextColor="#666"
        keyboardType="decimal-pad"
      />

      <Text style={styles.label}>Longitude *</Text>
      <TextInput
        style={styles.input}
        value={longitude}
        onChangeText={setLongitude}
        placeholder="-73.5692"
        placeholderTextColor="#666"
        keyboardType="decimal-pad"
      />

      <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
        <Text style={styles.btnText}>➕ Ajouter l'œuvre</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#0a0a0a', padding: 20},
  title: {fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 25},
  label: {fontSize: 14, color: '#aaa', marginBottom: 8},
  input: {
    backgroundColor: '#1a1a2e',
    borderRadius: 10,
    padding: 15,
    color: '#fff',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  btn: {
    backgroundColor: '#00d4ff',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 40,
  },
  btnText: {color: '#000', fontSize: 16, fontWeight: 'bold'},
});