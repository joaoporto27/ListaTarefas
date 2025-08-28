import { StatusBar } from 'expo-status-bar';
import React, {useState, useEffect} from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
const [tarefa, setTarefa] = useState('');

const apagarTarefas = async () => {
  setTarefas([]);
  await AsyncStorage.removeItem('minhasTarefas');
  alert('Todas as tarefas foram apagadas!');
};
const [tarefas, setTarefas] = useState([]);

useEffect(() => {
  carregarTarefas();
}, []);

const carregarTarefas = async () => {
  const tarefasSalvas = await AsyncStorage.getItem('minhasTarefas');
  if (tarefasSalvas) {
    const arrayTarefas = tarefasSalvas.split(',');
    setTarefas(arrayTarefas);
  }
};
  
const salvarTarefa = async () => {
  if (tarefa === '') {
    alert('Digite primeiro uma tarefa');
    return;
  }
  
  const novaListaTarefas = [...tarefas, tarefa];
  setTarefas(novaListaTarefas);
  
  await AsyncStorage.setItem('minhasTarefas', novaListaTarefas.join(','));
  
  setTarefa('');
  alert('Tarefa adicionada!');
};

  const excluirTarefa = async (index) => {
    const novaListaTarefas = tarefas.filter((_, i) => i !== index);
    setTarefas(novaListaTarefas);
    await AsyncStorage.setItem('minhasTarefas', novaListaTarefas.join(','));
    alert('Tarefa excluída!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Tarefas</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Digite sua tarefa"
        value={tarefa}
        onChangeText={setTarefa}
      />

      <View style={styles.botoes}>
        <View style={styles.adicionar}>
        <Button
        title="Adicionar Tarefa"
        onPress={salvarTarefa}
        color="#3498db"
        />
        </View>
      <View style={styles.apagar}>

      <Button
        title="Apagar Todas as Tarefas"
        onPress={apagarTarefas}
        color="#e74c3c"
        />
        </View>
        </View>
      
      {tarefas.length === 0 ? (
        <View style={styles.lista}>
          <Text style={{ textAlign: 'center', marginTop: 50, fontSize: 16, color: '#7f8c8d' }}>
            Nenhuma tarefa adicionada ainda
          </Text> 
        </View>
      ) : (
        <FlatList
          data={tarefas}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.itemTarefa}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={styles.textoTarefa}>{item}</Text>
                <Button
                  title="Excluir"
                  onPress={() => excluirTarefa(index)}
                  color="#e74c3c"
                />
              </View>
            </View>
          )}
          style={styles.lista}
        />
      )}
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 28,
    marginLeft: 10,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#2c3e50',
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 55,
    borderColor: '#e1e8ed',
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  lista: {
    flex: 1,
    marginTop: 20,
  },
  itemTarefa: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 8,
    borderRadius: 12,
  },
  textoTarefa: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
  },
  botoes: {
    flexDirection: 'column',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  adicionar: {
    backgroundColor: '#3498db',
    borderRadius: 25,
    marginBottom: 10,
  },
  apagar: {
    backgroundColor: '#e74c3c',
    borderRadius: 25,
  },

});