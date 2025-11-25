
import React from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { addReserva } from '../../src/db';

export default function CreateReservationScreen({ navigation }) {
  const [destino, setDestino] = React.useState('');
  const [dataInicio, setDataInicio] = React.useState('');
  const [dataFim, setDataFim] = React.useState('');
  const [passageiros, setPassageiros] = React.useState('1');
  const [observacoes, setObservacoes] = React.useState('');

  function save() {
    if (!destino.trim()) {
      Alert.alert('Erro', 'Destino é obrigatório');
      return;
    }

    addReserva({ destino, data_inicio: dataInicio, data_fim: dataFim, passageiros: Number(passageiros), observacoes }, () => {
      navigation.goBack();
    });
  }

  return (
    <View style={styles.container}>
      <Text>Destino</Text>
      <TextInput style={styles.input} value={destino} onChangeText={setDestino} placeholder="Ex: Rio de Janeiro" />

      <Text>Data Início</Text>
      <TextInput style={styles.input} value={dataInicio} onChangeText={setDataInicio} placeholder="YYYY-MM-DD" />

      <Text>Data Fim</Text>
      <TextInput style={styles.input} value={dataFim} onChangeText={setDataFim} placeholder="YYYY-MM-DD" />

      <Text>Passageiros</Text>
      <TextInput style={styles.input} value={passageiros} onChangeText={setPassageiros} keyboardType="number-pad" />

      <Text>Observações</Text>
      <TextInput style={[styles.input, { height: 80 }]} value={observacoes} onChangeText={setObservacoes} multiline />

      <Button title="Salvar Reserva" onPress={save} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: { borderWidth: 1, padding: 8, borderRadius: 6, marginBottom: 12 }
});
