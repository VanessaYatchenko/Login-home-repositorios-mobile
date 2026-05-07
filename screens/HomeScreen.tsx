import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Scale, Orbit, ShoppingCart, Banknote, LogOut } from 'lucide-react-native';

export default function HomeScreen({ navigation, route }: any) {
  const nomeUsuario = route.params?.usuarioNome || 'Visitante';

  const handleLogout = () => {
    Alert.alert("Sair", "Encerrar sessão?", [
      { text: "Não", style: "cancel" },
      { text: "Sim", onPress: () => navigation.replace('Login'), style: "destructive" }
    ]);
  };

  const myApps = [
    { id: '1', title: 'CALCULADORA IMC', screen: 'IMC', icon: <Scale color="#C5A059" size={40} /> },
    { id: '2', title: 'SISTEMA SOLAR', screen: 'Solar', icon: <Orbit color="#C5A059" size={40} /> },
    { id: '3', title: 'APP DE PEDIDOS', screen: 'Pedidos', icon: <ShoppingCart color="#C5A059" size={40} /> },
    { id: '4', title: 'CONVERSOR GOLD', screen: 'Conversor', icon: <Banknote color="#C5A059" size={40} /> },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.welcome}>Bem-vindo,</Text>
            <Text style={styles.userName}>{nomeUsuario}</Text>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <LogOut color="#C5A059" size={24} />
          </TouchableOpacity>
        </View>

        <View style={styles.goldLine} />
        
        <View style={styles.grid}>
          {myApps.map((app) => (
            <TouchableOpacity 
              key={app.id} 
              style={styles.card} 
              onPress={() => navigation.navigate(app.screen)}
            >
              <View style={styles.iconCircle}>{app.icon}</View>
              <Text style={styles.cardText}>{app.title}</Text>
              <View style={styles.actionBadge}>
                <Text style={styles.actionText}>ABRIR</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Criador: Vanessa Macedo © 2026</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  scrollContent: {
    padding: 25,
    paddingTop: 10, 
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcome: {
    color: '#A0A0A0',
    fontSize: 14,
    letterSpacing: 2,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 4,
  },
  logoutBtn: {
    padding: 12,
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  goldLine: {
    height: 3,
    width: 45,
    backgroundColor: '#C5A059',
    marginTop: 15,
    marginBottom: 35,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#1E1E1E',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1.5,
    borderColor: '#C5A059',
  },
  cardText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    height: 30,
  },
  actionBadge: {
    backgroundColor: '#C5A059',
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 10,
  },
  actionText: {
    color: '#121212',
    fontSize: 9,
    fontWeight: 'bold',
  },
  footer: {
    marginTop: 40,
    alignItems: 'center',
    paddingBottom: 20,
  },
  footerText: {
    color: '#444',
    fontSize: 10,
    letterSpacing: 2,
  },
});