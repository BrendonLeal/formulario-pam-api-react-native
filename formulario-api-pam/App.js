import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native';


export default function App() {
  const [cep, setCep] = useState("");
  const [logradouro, setLogradouro] = useState("");
  const [bairro, setBairro] = useState("");
  const [estado, setEstado] = useState("");
  const [cidade, setCidade] = useState("");

  const buscaCep = async () => {
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();
      setLogradouro(data.logradouro);
      setBairro(data.bairro);
      setCidade(data.localidade);
      setEstado(data.uf);
    } catch (error) {
      alert("CEP não encontrado");
      setBairro("");
      setCidade("");
      setEstado("");
      setLogradouro("");
      console.error(error);
    }
  }
  
  return (
    <View style={styles.container}>
      <View style={styles.container2}>
        <View style={styles.dados}>
          <Text style={styles.label}>CEP: </Text>
          <TextInput
            placeholder="Informe um CEP"
            onChangeText={setCep}
            value={cep}
            style={styles.input}
            keyboardType="numeric"
            maxLength={12}
          />
          <Pressable onPress={buscaCep} style={styles.button}>Enviar</Pressable>
        </View>

        <Text style={styles.resultado}><strong>CEP:</strong> {cep}</Text>
        <Text style={styles.resultado}><strong>Logradouro:</strong> {logradouro}</Text>
        <Text style={styles.resultado}><strong>Bairro:</strong> {bairro}</Text>
        <Text style={styles.resultado}><strong>Estado:</strong> {estado}</Text>
        <Text style={styles.resultado}><strong>Cidade:</strong> {cidade}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container2: {
    backgroundColor: '#c1c0c0ff',
    padding: '30px',
    borderRadius: '12px',
    borderWidth: 2,
    borderColor: 'black',
  },
  dados: {
    backgroundColor: 'white',
    padding: '10px',
    borderRadius: '12px',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    margin: '5px'
  },
  button: {
    backgroundColor: '#4373daff',
    fontWeight: 'bold',
    padding: 16,
    borderRadius: 20,
    textAlign: 'center',
    fontFamily: 'arial'
  },
  input: {
    borderWidth: 2,
    backgroundColor: '#ffffffff',
    padding: '10px',
    margin: '10px'
  },
  resultado: {
    margin: '5px',
    fontSize: 16
  }
});
