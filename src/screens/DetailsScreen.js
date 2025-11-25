
import React from 'react';
import { View, Text, Button, StyleSheet, TextInput, Alert } from 'react-native';
import { getReservaById, deleteReserva, updateReserva } from '../../src/db';

export default function DetailsScreen({ route, navigation }) {
  const { id } = route.params;
  const [reserva, setReserva] = React.useState(null);
  const [editing, setEditing] = React.useState(false);

  React.useEffect(() => {
    load();
  }, []);

  function load() {
    getReservaById(id, r => setReserva(r));
  }

  function remove() {
    Alert.alert('Confirmar', 'Deseja excluir esta reserva?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => deleteReserva(id, () => navigation.navigate('Home')) }
    ]);
  }

  function saveChanges() {
    updateReserva(reserva, () => { setEditing(false); load(); });
  }

  if (!reserva) return <View style={styles.container}><Text>Carregando...</Text></View>;

  return (
    <View style={styles.container}>
      {editing ? (
        <>
          <Text>Destino</Text>
          <TextInput style={styles.input} value={reserva.destino} onChangeText={t => setReserva({ ...reserva, destino: t })} />

          <Text>Data Início</Text>
          <TextInput style={styles.input} value={reserva.data_inicio} onChangeText={t => setReserva({ ...reserva, data_inicio: t })} />

          <Text>Data Fim</Text>
          <TextInput style={styles.input} value={reserva.data_fim} onChangeText={t => setReserva({ ...reserva, data_fim: t })} />

          <Text>Passageiros</Text>
          <TextInput style={styles.input} value={String(reserva.passageiros)} onChangeText={t => setReserva({ ...reserva, passageiros: Number(t) })} keyboardType="number-pad" />

          <Text>Observações</Text>
          <TextInput style={[styles.input, {height:80}]} value={reserva.observacoes} onChangeText={t => setReserva({ ...reserva, observacoes: t })} multiline />

          <Button title="Salvar" onPress={saveChanges} />
          <Button title="Cancelar" onPress={() => { setEditing(false); load(); }} />
        </>
      ) : (
        <>
          <Text style={styles.title}>{reserva.destino}</Text>
          <Text>{reserva.data_inicio} → {reserva.data_fim}</Text>
          <Text>{reserva.passageiros} passageiros</Text>
          <Text style={{marginTop:12}}>{reserva.observacoes}</Text>

          <View style={{marginTop:20}}>
            <Button title="Editar" onPress={() => setEditing(true)} />
            <View style={{height:8}} />
            <Button title="Excluir" color="red" onPress={remove} />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold' },
  input: { borderWidth: 1, padding: 8, borderRadius: 6, marginBottom: 12 }
});
