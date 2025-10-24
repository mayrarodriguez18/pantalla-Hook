

import React from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';

import { useNoteManager } from '../hooks/infoNote'; 

const NoteCreationScreen = () => {
 
  const { 
    noteTitle, 
    noteContent, 
    allNotes, 
    setTitle, 
    setContent, 
    saveNote, 
    loadNote 
  } = useNoteManager(); 


  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.noteItem}>
      <View style={{ flexShrink: 1 }}>
        <Text style={styles.noteTitle}>{item.title}</Text>
        <Text style={styles.noteContent} numberOfLines={1}>{item.content}</Text>
      </View>
      <TouchableOpacity 
        onPress={() => loadNote(item)} 
        style={styles.editButton}
      >
        <Text style={styles.editButtonText}>Editar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Aplicación de Notas 📝</Text>

   
      <TextInput
        style={styles.input}
        placeholder="Título de la Nota"
        value={noteTitle}
        onChangeText={setTitle} 
      />

      <TextInput
        style={[styles.input, styles.contentInput]}
        placeholder="Contenido de la Nota..."
        multiline
        value={noteContent}
        onChangeText={setContent} 
      />

      <Button 
        title="GUARDAR NOTA" 
        onPress={saveNote} 
        color="#2ecc71"
      />

      <Text style={styles.subHeader}>Lista de Notas ({allNotes.length})</Text>
      <FlatList
        data={allNotes}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        style={styles.list}
      />
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f4f4f4' },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#2c3e50' },
  input: { backgroundColor: 'white', borderWidth: 1, borderColor: '#bdc3c7', padding: 12, borderRadius: 8, marginBottom: 10, fontSize: 16 },
  contentInput: { height: 100, textAlignVertical: 'top' },
  subHeader: { fontSize: 20, fontWeight: '600', marginTop: 20, marginBottom: 10, color: '#34495e' },
  list: { flex: 1 },
  noteItem: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderLeftWidth: 5, borderLeftColor: '#3498db', elevation: 2 },
  noteTitle: { fontWeight: 'bold', fontSize: 16, color: '#2c3e50' },
  noteContent: { fontSize: 14, color: '#7f8c8d' },
  editButton: { backgroundColor: '#3498db', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 5 },
  editButtonText: { color: 'white', fontWeight: 'bold' }
});

export default NoteCreationScreen;