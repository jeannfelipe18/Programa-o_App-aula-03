import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {StyleSheet,Text,View,TextInput,Button,Switch} from 'react-native';

export default function App() {

  const [dinheiro, setDinheiro] = useState('');
  const [opcao, setOpcao] = useState(0);
  const [arredondar, setArredondar] = useState(false);
  const [resultado, setResultado] = useState(0);

  function calcular() {

    const valor = Number(dinheiro);

    let juros = 0;

    if (opcao == 0) {
      juros = 0.20;
    } else if (opcao == 1) {
      juros = 0.15;
    } else if (opcao == 2) {
      juros = 0.10;
    } else {
      juros = 0.05;
    }

    let total = valor + (valor * juros);

    if (arredondar) {
      total = Math.round(total);
    }

    setResultado(total);
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Calculadora de juros
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Dinheiro emprestado"
        keyboardType="numeric"
        value={dinheiro}
        onChangeText={setDinheiro}
      />

      <Text style={styles.pergunta}>
        Quanto a pessoa é confiavel?
      </Text>

      {/* Familia */}
      <View style={styles.opcao}>
        <Button
          title={opcao == 0 ? '◉' : '○'}
          onPress={() => setOpcao(0)}
          color="#060101"
        />

        <Text style={styles.textoOpcao}>
          Familia (20%)
        </Text>
      </View>

      {/* Melhor Amigo */}
      <View style={styles.opcao}>
        <Button
          title={opcao == 1 ? '◉' : '○'}
          onPress={() => setOpcao(1)}
          color="#060202"
        />

        <Text style={styles.textoOpcao}>
          Melhor Amigo (15%)
        </Text>
      </View>

      {/* Colega */}
      <View style={styles.opcao}>
        <Button
          title={opcao == 2 ? '◉' : '○'}
          onPress={() => setOpcao(2)}
          color="#090202"
        />

        <Text style={styles.textoOpcao}>
          Colega (10%)
        </Text>
      </View>

      {/* Desconhecido */}
      <View style={styles.opcao}>
        <Button
          title={opcao == 3 ? '◉' : '○'}
          onPress={() => setOpcao(3)}
          color="#090202"
        />

        <Text style={styles.textoOpcao}>
          Desconhecido (5%)
        </Text>
      </View>

      {/* Arredondar */}
      <View style={styles.arredondar}>
        <Text>
          Arredondar o valor?
        </Text>

        <Switch
          value={arredondar}
          onValueChange={setArredondar}
        />
      </View>

      <Text style={styles.pagar}>
        A pessoa deve te pagar:
      </Text>

      <Text style={styles.resultado}>
        R$ {resultado.toFixed(2).replace('.', ',')}
      </Text>

      <View style={styles.botao}>
        <Button
          title="Calcular"
          onPress={calcular}
          color="#040010"
        />
      </View>

      <StatusBar style="auto" />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 25,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#444',
    marginBottom: 25,
  },

  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#999',
    paddingVertical: 8,
    marginBottom: 15,
    fontSize: 16,
  },

  pergunta: {
    color: '#e25a36',
    fontWeight: 'bold',
    marginBottom: 10,
  },

  opcao: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },

  textoOpcao: {
    fontSize: 14,
    marginLeft: 5,
  },

  arredondar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 25,
  },

  pagar: {
    fontSize: 14,
    color: '#555',
  },

  resultado: {
    fontSize: 24,
    color: '#028b39',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 60,
  },

  botao: {
    borderRadius: 20,
    overflow: 'hidden',
  },

});
