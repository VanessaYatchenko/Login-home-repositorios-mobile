import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Image,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const planetas = [
  {
    nome: 'Mercúrio',
    dias: '88 dias terrestres',
    uri: 'https://www.solarsystemscope.com/textures/download/2k_mercury.jpg',
    texto: 'O menor planeta do Sistema Solar e o mais próximo do Sol. Tem uma superfície cheia de crateras.',
  },
  {
    nome: 'Vênus',
    dias: '225 dias terrestres',
    uri: 'https://www.solarsystemscope.com/textures/download/2k_venus_surface.jpg',
    texto: 'O planeta mais quente do Sistema Solar. Sua atmosfera é extremamente densa e tóxica.',
  },
  {
    nome: 'Terra',
    dias: '365 dias terrestres',
    uri: 'https://www.solarsystemscope.com/textures/download/2k_earth_daymap.jpg',
    texto: 'Nosso planeta! O único conhecido por abrigar vida. 71% da superfície é coberta por água.',
  },
  {
    nome: 'Marte',
    dias: '687 dias terrestres',
    uri: 'https://www.solarsystemscope.com/textures/download/2k_mars.jpg',
    texto: 'Conhecido como o Planeta Vermelho. Possui as maiores montanhas e cânions do Sistema Solar.',
  },
  {
    nome: 'Júpiter',
    dias: '4.333 dias terrestres (quase 12 anos)',
    uri: 'https://www.solarsystemscope.com/textures/download/2k_jupiter.jpg',
    texto: 'O maior planeta do Sistema Solar. Tem uma Grande Mancha Vermelha que é uma tempestade gigante.',
  },
  {
    nome: 'Saturno',
    dias: '10.759 dias terrestres (quase 29 anos)',
    uri: 'https://www.solarsystemscope.com/textures/download/2k_saturn.jpg',
    texto: 'Famoso por seus belos anéis. É um gigante gasoso composto principalmente de hidrogênio e hélio.',
  },
  {
    nome: 'Urano',
    dias: '30.687 dias terrestres (84 anos)',
    uri: 'https://www.solarsystemscope.com/textures/download/2k_uranus.jpg',
    texto: 'Um gigante de gelo que gira "deitado" de lado. Tem um sistema de anéis fracos.',
  },
  {
    nome: 'Netuno',
    dias: '60.190 dias terrestres (quase 165 anos)',
    uri: 'https://www.solarsystemscope.com/textures/download/2k_neptune.jpg',
    texto: 'O planeta mais ventoso do Sistema Solar. Suas ventanias podem chegar a 2.100 km/h.',
  },
];

export default function SolarScreen() {
  const [visible, setVisible] = useState(false);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [carregando, setCarregando] = useState(true);

  const planeta = planetas[indiceAtual];

  const proximo = () => {
    setCarregando(true);
    setIndiceAtual((prev) => (prev + 1) % planetas.length);
  };

  const anterior = () => {
    setCarregando(true);
    setIndiceAtual((prev) => (prev - 1 + planetas.length) % planetas.length);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />

      <View style={styles.header}>
        <Text style={styles.titulo}>SISTEMA SOLAR</Text>
        <View style={styles.goldLine} />
        <Text style={styles.subtitle}>Exploração Espacial</Text>
      </View>

      <TouchableOpacity style={styles.botaoPrincipal} onPress={() => setVisible(true)}>
        <Text style={styles.textoBotaoPrincipal}>EXPLORAR PLANETAS</Text>
      </TouchableOpacity>

      <View style={styles.statusBox}>
        <Text style={styles.textoPlanetaAtual}>
          Foco atual: <Text style={styles.goldText}>{planeta.nome}</Text>
        </Text>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={visible}
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.modalFundo}>
          <View style={styles.modalConteudo}>
            
            <View style={styles.imagemOuterCircle}>
                <View style={styles.imagemContainer}>
                <Image
                    source={{ uri: planeta.uri }} 
                    style={styles.modalImagem}
                    onLoad={() => setCarregando(false)}
                />
                {carregando && (
                    <ActivityIndicator size="large" color="#C5A059" style={styles.loader} />
                )}
                </View>
            </View>

            <Text style={styles.modalNome}>{planeta.nome.toUpperCase()}</Text>
            <Text style={styles.modalDias}>{planeta.dias}</Text>
            <View style={styles.divider} />
            <Text style={styles.modalTexto}>{planeta.texto}</Text>

            <View style={styles.navegacao}>
              <TouchableOpacity style={styles.botaoNav} onPress={anterior}>
                <Text style={styles.textoNav}>◄ VOLTAR</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.botaoNav} onPress={proximo}>
                <Text style={styles.textoNav}>AVANÇAR ►</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.botaoFechar} onPress={() => setVisible(false)}>
              <Text style={styles.textoFechar}>ENCERRAR EXPLORAÇÃO</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    letterSpacing: 3,
  },
  goldLine: {
    height: 2,
    width: 60,
    backgroundColor: '#C5A059',
    marginVertical: 10,
  },
  subtitle: {
    color: '#A0A0A0',
    fontSize: 12,
    letterSpacing: 2,
  },
  botaoPrincipal: {
    backgroundColor: '#C5A059',
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  textoBotaoPrincipal: { 
    color: '#121212', 
    fontSize: 16, 
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  statusBox: {
    marginTop: 30,
    padding: 15,
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  textoPlanetaAtual: { 
    fontSize: 16, 
    color: '#FFF',
  },
  goldText: {
    color: '#C5A059',
    fontWeight: 'bold',
  },
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalConteudo: {
    width: '90%',
    backgroundColor: '#1E1E1E',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C5A059',
  },
  imagemOuterCircle: {
    padding: 5,
    borderRadius: 130,
    borderWidth: 1,
    borderColor: '#C5A059',
    marginBottom: 20,
  },
  imagemContainer: {
    width: 220,
    height: 220,
    borderRadius: 110,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  modalImagem: {
    width: '100%',
    height: '100%',
  },
  loader: {
    position: 'absolute',
    top: '40%',
    left: '42%',
  },
  modalNome: { 
    fontSize: 30, 
    fontWeight: 'bold', 
    color: '#FFF',
    letterSpacing: 2,
  },
  modalDias: { 
    fontSize: 14, 
    color: '#C5A059', 
    marginBottom: 15,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: '#333',
    marginBottom: 15,
  },
  modalTexto: { 
    fontSize: 15, 
    color: '#A0A0A0', 
    textAlign: 'center', 
    lineHeight: 22, 
    marginBottom: 25 
  },
  navegacao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  botaoNav: {
    backgroundColor: '#252525',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#333',
    width: '48%',
    alignItems: 'center',
  },
  textoNav: { 
    color: '#C5A059', 
    fontSize: 13, 
    fontWeight: 'bold' 
  },
  botaoFechar: {
    width: '100%',
    paddingVertical: 15,
    alignItems: 'center',
  },
  textoFechar: { 
    color: '#555', 
    fontSize: 14, 
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});