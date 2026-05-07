import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  ScrollView
} from 'react-native';
// TROCA AQUI: Importando do pacote correto
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }: any) {
  const [isLogin, setIsLogin] = useState(true);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email.trim() || !senha.trim() || (!isLogin && !nome.trim())) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }
    setLoading(true);
    try {
      const dados = await AsyncStorage.getItem('@usuarios_app');
      const usuariosBase = dados ? JSON.parse(dados) : [];

      if (isLogin) {
        const usuario = usuariosBase.find(
          (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.senha === senha
        );
        if (usuario) {
          navigation.replace('Home', { usuarioNome: usuario.nome });
        } else {
          Alert.alert("Erro", "E-mail ou senha incorretos.");
        }
      } else {
        const existe = usuariosBase.some((u: any) => u.email === email);
        if (existe) {
          Alert.alert("Erro", "E-mail já cadastrado.");
        } else {
          usuariosBase.push({ email, nome, senha });
          await AsyncStorage.setItem('@usuarios_app', JSON.stringify(usuariosBase));
          Alert.alert("Sucesso", "Conta criada! Faça o login.");
          setIsLogin(true);
          setNome('');
        }
      }
    } catch (e) {
      Alert.alert("Erro", "Falha no armazenamento.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.avoidingView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.title}>Vanessa Macedo</Text>
            <View style={styles.goldLine} />
            <Text style={styles.subtitle}>{isLogin ? 'SISTEMA DE ACESSO' : 'NOVO CADASTRO'}</Text>
          </View>

          <View style={styles.formCard}>
            {!isLogin && (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>NOME COMPLETO</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ex: Vanessa Macedo"
                  placeholderTextColor="#444"
                  value={nome}
                  onChangeText={setNome}
                />
              </View>
            )}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>E-MAIL</Text>
              <TextInput
                style={styles.input}
                placeholder="seu@email.com"
                placeholderTextColor="#444"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>SENHA</Text>
              <TextInput
                style={styles.input}
                placeholder="••••••"
                placeholderTextColor="#444"
                secureTextEntry
                value={senha}
                onChangeText={setSenha}
              />
            </View>
            <TouchableOpacity style={styles.mainButton} onPress={handleAuth} disabled={loading}>
              {loading ? <ActivityIndicator color="#121212" /> : <Text style={styles.buttonText}>{isLogin ? 'ENTRAR' : 'CADASTRAR'}</Text>}
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.switchButton} onPress={() => setIsLogin(!isLogin)}>
            <Text style={styles.switchText}>{isLogin ? "Não tem uma conta? Crie aqui" : "Já possui conta? Entre aqui"}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  avoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 30,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    letterSpacing: 2,
  },
  goldLine: {
    height: 2,
    width: 50,
    backgroundColor: '#C5A059',
    marginVertical: 12,
  },
  subtitle: {
    fontSize: 11,
    color: '#A0A0A0',
    letterSpacing: 4,
  },
  formCard: {
    backgroundColor: '#1E1E1E',
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: '#C5A059',
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#121212',
    color: '#FFF',
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#444',
  },
  mainButton: {
    backgroundColor: '#C5A059',
    height: 55,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#121212',
    fontWeight: 'bold',
    fontSize: 15,
  },
  switchButton: {
    marginTop: 25,
    alignItems: 'center',
  },
  switchText: {
    color: '#A0A0A0',
    fontSize: 12,
    textDecorationLine: 'underline',
  },
});