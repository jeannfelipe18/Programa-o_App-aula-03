import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {StyleSheet,Text,View,Pressable} from 'react-native';

export default function App() {

  const [numero, setNumero] = useState(1);

  const pontosPorFace = [
    [4],
    [0, 8],
    [0, 4, 8],
    [0, 2, 6, 8],
    [0, 2, 4, 6, 8],
    [0, 2, 3, 5, 6, 8],
  ];

  const posicoesPontos = [
    styles.ponto0,
    styles.ponto1,
    styles.ponto2,
    styles.ponto3,
    styles.ponto4,
    styles.ponto5,
    styles.ponto6,
    styles.ponto7,
    styles.ponto8,
  ];

  const frases = [
    'Otima jogada',
    'tente novamente',
    'jogada rapida',
    'Jogada especial',
    'Jogada perfeita',
    'Boa jogada'
  ];

  function sortear() {
    const resultado = Math.floor(Math.random() * 6);
    setNumero(resultado);
  }

  return (
    <View style={styles.container}>

      <StatusBar style="dark" />

      <Text style={styles.titulo}>
        Jogue o Dado
      </Text>

      <Text style={styles.frase}>
        {frases[numero]}
      </Text>

      <View style={styles.dado} accessibilityLabel={`Dado mostrando ${numero + 1}`}>
        <View style={styles.dadoBrilho} />
        {pontosPorFace[numero].map((posicao) => (
          <View key={posicao} style={[styles.ponto, posicoesPontos[posicao]]} />
        ))}
      </View>

      <Pressable
        style={styles.botao}
        onPress={sortear}
      >
        <Text style={styles.textoBotao}>
          Sortear
        </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fffaff',
    alignItems: 'center',
    paddingTop: 100,
  },

  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#444',
    marginBottom: 18,
  },

  frase: {
    fontSize: 14,
    color: '#555',
    marginBottom: 40,
  },

  dado: {
    width: 148,
    height: 148,
    backgroundColor: '#f5f0e7',
    borderColor: '#d8cfc2',
    borderWidth: 2,
    borderRadius: 24,
    marginBottom: 20,
    position: 'relative',
    shadowColor: '#8f8173',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 7,
  },

  dadoBrilho: {
    position: 'absolute',
    top: 5,
    left: 12,
    right: 12,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#fffdf9',
  },

  ponto: {
    position: 'absolute',
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: '#b52d2d',
    shadowColor: '#762020',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.35,
    shadowRadius: 1,
    elevation: 1,
  },

  ponto0: { top: 24, left: 24 },
  ponto1: { top: 24, left: 61 },
  ponto2: { top: 24, right: 24 },
  ponto3: { top: 61, left: 24 },
  ponto4: { top: 61, left: 61 },
  ponto5: { top: 61, right: 24 },
  ponto6: { bottom: 24, left: 24 },
  ponto7: { bottom: 24, left: 61 },
  ponto8: { bottom: 24, right: 24 },

  botao: {
    backgroundColor: 'green',
    paddingVertical: 7,
    paddingHorizontal: 25,
    borderRadius: 20,
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },

});
