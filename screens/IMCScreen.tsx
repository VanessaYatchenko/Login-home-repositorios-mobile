import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  Alert, 
  ActivityIndicator 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Scale } from 'lucide-react-native';

// --- DEFINIÇÕES MATEMÁTICAS ---
const obterClassificacao = (imc: number): string => {
  if (imc < 18.5) return 'Abaixo do peso';
  if (imc >= 18.5 && imc < 24.9) return 'Peso normal';
  if (imc >= 25 && imc < 29.9) return 'Sobrepeso';
  return 'Obesidade';
};

const calcularValorIMC = (p: number, a: number): number => {
  return parseFloat((p / (a * a)).toFixed(2));
};

export default function IMCScreen() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [resultado, setResultado] = useState<{valor: number, classe: string} | null>(null);
  const [historico, setHistorico] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const salvarNoFirebase = async (imc: number, classe: string) => {
    try {
      setLoading(true);
      const novoRegistro = {
        id: Math.random().toString(),
        valor: imc,
        classe: classe,
        data: new Date().toLocaleDateString(),
        detalhes: `${peso}kg | ${altura}m`
      };
      setHistorico([novoRegistro, ...historico]);
    } catch (error) {
      Alert.alert("Erro", "Falha ao salvar no banco de dados.");
    } finally {
      setLoading(false);
    }
  };

  const handleCalcular = () => {
    const p = parseFloat(peso.replace(',', '.'));
    const a = parseFloat(altura.replace(',', '.'));

    if (p > 0 && a > 0) {
      const imc = calcularValorIMC(p, a);
      const classe = obterClassificacao(imc);
      setResultado({ valor: imc, classe });
      salvarNoFirebase(imc, classe);
    } else {
      Alert.alert("Atenção", "Por favor, insira valores válidos.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.header}>
          <Scale color="#C5A059" size={48} strokeWidth={1.5} />
          <Text style={styles.title}>IMC GOLD</Text>
          <View style={styles.goldLine} />
        </View>

        <View style={styles.cardForm}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>PESO ATUAL (KG)</Text>
            <TextInput 
              style={styles.input} 
              placeholder="00.0" 
              placeholderTextColor="#444"
              keyboardType="numeric"
              value={peso}
              onChangeText={setPeso}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>ALTURA (M)</Text>
            <TextInput 
              style={styles.input} 
              placeholder="0.00" 
              placeholderTextColor="#444"
              keyboardType="numeric"
              value={altura}
              onChangeText={setAltura}
            />
          </View>

          <TouchableOpacity 
            style={styles.btnCalcular} 
            onPress={handleCalcular}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#121212" />
            ) : (
              <Text style={styles.btnText}>CALCULAR E REGISTRAR</Text>
            )}
          </TouchableOpacity>
        </View>

        {resultado && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultNumber}>{resultado.valor}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{resultado.classe.toUpperCase()}</Text>
            </View>
          </View>
        )}

        <View style={styles.historyBox}>
          <Text style={styles.historyTitle}>HISTÓRICO DE CÁLCULOS</Text>
          {historico.map((item) => (
            <View key={item.id} style={styles.historyItem}>
              <View>
                <Text style={styles.hDate}>{item.data}</Text>
                <Text style={styles.hDetails}>{item.detalhes}</Text>
              </View>
              <View style={styles.hValueContainer}>
                <Text style={styles.hValue}>{item.valor}</Text>
                <Text style={styles.hClass}>{item.classe}</Text>
              </View>
            </View>
          ))}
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
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginVertical: 30,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
    letterSpacing: 3,
    marginTop: 10,
  },
  goldLine: {
    height: 2,
    width: 40,
    backgroundColor: '#C5A059',
    marginTop: 8,
  },
  cardForm: {
    width: '100%',
    backgroundColor: '#1E1E1E',
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#333',
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    color: '#C5A059',
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 8,
    letterSpacing: 1,
  },
  input: {
    backgroundColor: '#121212',
    color: '#FFF',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#444',
    fontSize: 16,
  },
  btnCalcular: {
    backgroundColor: '#C5A059',
    padding: 18,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  btnText: {
    color: '#121212',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  resultContainer: {
    alignItems: 'center',
    marginVertical: 30,
  },
  resultNumber: {
    fontSize: 60,
    fontWeight: 'bold',
    color: '#FFF',
  },
  badge: {
    backgroundColor: '#C5A059',
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgeText: {
    color: '#121212',
    fontWeight: 'bold',
    fontSize: 12,
  },
  historyBox: {
    width: '100%',
    marginTop: 20,
  },
  historyTitle: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 15,
    borderLeftWidth: 3,
    borderLeftColor: '#C5A059',
    paddingLeft: 10,
  },
  historyItem: {
    backgroundColor: '#1E1E1E',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#222',
  },
  hDate: {
    color: '#666',
    fontSize: 10,
  },
  hDetails: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '500',
  },
  hValueContainer: {
    alignItems: 'flex-end',
  },
  hValue: {
    color: '#C5A059',
    fontSize: 18,
    fontWeight: 'bold',
  },
  hClass: {
    color: '#888',
    fontSize: 9,
  }
});