
import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Button } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { getReservas } from '../../src/db';

export default function HomeScreen({ navigation }) {
  const [reservas, setReservas] = React.useState([]);
  const isFocused = useIsFocused();

  React.useEffect(() => {
    if (isFocused) load();
  }, [isFocused]);

  function load() {
    getReservas(list => setReservas(list));
  }

  function renderItem({ item }) {
    return (
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Details', { id: item.id })}>
        <Text style={styles.destino}>{item.destino}</Text>
        <Text>{item.data_inicio} → {item.data_fim}</Text>
        <Text>{item.passageiros} passageiros</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <Button title="Nova Reserva" onPress={() => navigation.navigate('Create')} />
      {reservas.length === 0 ? (
        <View style={{marginTop:20}}><Text>Nenhuma reserva. Crie a primeira!</Text></View>
      ) : (
        <FlatList data={reservas} keyExtractor={item => String(item.id)} renderItem={renderItem} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 12, borderWidth: 1, borderRadius: 8, marginVertical: 8 },
  destino: { fontWeight: 'bold', fontSize: 16 }
});
