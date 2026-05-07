import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  Alert,
  ScrollView,
  StatusBar 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';

const exchangeRates: Record<string, number> = {
  BRL: 1,
  USD: 5.0,
  EUR: 5.4,
  GBP: 6.3,
};

const currencyImages: Record<string, string> = {
  BRL: 'https://flagcdn.com/w320/br.png',
  USD: 'https://flagcdn.com/w320/us.png',
  EUR: 'https://flagcdn.com/w320/eu.png',
  GBP: 'https://flagcdn.com/w320/gb.png',
};

const currencyNames: Record<string, string> = {
  BRL: 'Real Brasileiro',
  USD: 'Dólar Americano',
  EUR: 'Euro',
  GBP: 'Libra Esterlina',
};

export default function CurrencyConverter() {
  const [value, setValue] = useState('');
  const [fromCurrency, setFromCurrency] = useState('BRL');
  const [toCurrency, setToCurrency] = useState('USD');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<{id: string, text: string}[]>([]);

  const formatCurrency = (val: number | string, currency: string) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: currency,
    }).format(Number(val));
  };

  const handleConvert = () => {
    if (!value || isNaN(Number(value))) {
      Alert.alert("Erro", "Insira um valor numérico.");
      return;
    }
    if (fromCurrency === toCurrency) {
      Alert.alert("Erro", "As moedas devem ser diferentes.");
      return;
    }

    const converted = (parseFloat(value) * exchangeRates[fromCurrency]) / exchangeRates[toCurrency];
    setResult(converted);

    const newEntry = {
      id: Date.now().toString(),
      text: `${formatCurrency(value, fromCurrency)} → ${formatCurrency(converted, toCurrency)}`,
    };
    setHistory([newEntry, ...history]);
  };

  const handleSwap = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
    setResult(null);
  };

  const handleReset = () => {
    setValue('');
    setResult(null);
    setFromCurrency('BRL');
    setToCurrency('USD');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.header}>
          <Text style={styles.title}>Conversor</Text>
          <View style={styles.titleDivider} />
          <Text style={styles.subtitle}>Vanessa Macedo</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.cardPicker}>
            <Text style={styles.labelPicker}>Origem</Text>
            <View style={styles.pickerBox}>
              <Picker
                selectedValue={fromCurrency}
                onValueChange={(v) => setFromCurrency(v)}
                style={styles.picker}
                dropdownIconColor="#C5A059"
              >
                <Picker.Item label="Real (BRL)" value="BRL" />
                <Picker.Item label="Dólar (USD)" value="USD" />
                <Picker.Item label="Euro (EUR)" value="EUR" />
                <Picker.Item label="Libra (GBP)" value="GBP" />
              </Picker>
            </View>
          </View>

          <TouchableOpacity style={styles.swapCircle} onPress={handleSwap}>
             <Text style={styles.swapIcon}>⇅</Text>
          </TouchableOpacity>

          <View style={styles.cardPicker}>
            <Text style={styles.labelPicker}>Destino</Text>
            <View style={styles.pickerBox}>
              <Picker
                selectedValue={toCurrency}
                onValueChange={(v) => setToCurrency(v)}
                style={styles.picker}
                dropdownIconColor="#C5A059"
              >
                <Picker.Item label="Real (BRL)" value="BRL" />
                <Picker.Item label="Dólar (USD)" value="USD" />
                <Picker.Item label="Euro (EUR)" value="EUR" />
                <Picker.Item label="Libra (GBP)" value="GBP" />
              </Picker>
            </View>
          </View>

          <View style={styles.imagesRow}>
            <View style={styles.itemCard}>
              <Image source={{ uri: currencyImages[fromCurrency] }} style={styles.image} />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{currencyNames[fromCurrency]}</Text>
              </View>
            </View>
            <View style={styles.itemCard}>
              <Image source={{ uri: currencyImages[toCurrency] }} style={styles.image} />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{currencyNames[toCurrency]}</Text>
              </View>
            </View>
          </View>

          <TextInput
            style={styles.input}
            placeholder="Digite o valor"
            placeholderTextColor="#555"
            keyboardType="numeric"
            value={value}
            onChangeText={setValue}
          />

          <TouchableOpacity style={styles.button} onPress={handleConvert}>
            <Text style={styles.buttonText}>Converter Agora</Text>
          </TouchableOpacity>

          {result !== null ? (
            <View style={styles.summary}>
              <Text style={styles.summaryTitle}>Conversão Realizada</Text>
              <Text style={styles.summaryText}>Câmbio fixo aplicado com sucesso.</Text>
              <View style={styles.totalContainer}>
                <Text style={styles.totalLabel}>Total:</Text>
                <Text style={styles.totalValue}>{formatCurrency(result, toCurrency)}</Text>
              </View>
            </View>
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderText}>Aguardando valores...</Text>
            </View>
          )}

          <TouchableOpacity onPress={handleReset} style={styles.resetButton}>
            <Text style={styles.resetButtonText}>Limpar Tudo</Text>
          </TouchableOpacity>

          <Text style={[styles.labelPicker, {marginTop: 40}]}>Histórico Recente</Text>
          {history.map((item) => (
            <View key={item.id} style={styles.historyBox}>
              <Text style={styles.historyText}>{item.text}</Text>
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
    paddingBottom: 40,
  },
  header: {
    paddingTop: 20, 
    paddingBottom: 30,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  title: {
    fontSize: 28,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  titleDivider: {
    height: 2,
    width: 60,
    backgroundColor: '#C5A059',
    marginTop: 10,
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 14,
    color: '#A0A0A0',
    fontWeight: '300',
  },
  content: {
    padding: 20,
  },
  cardPicker: {
    marginBottom: 10,
  },
  labelPicker: {
    fontSize: 13,
    fontWeight: '600',
    color: '#C5A059',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  pickerBox: {
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
    overflow: 'hidden',
  },
  picker: {
    height: 50,
    color: '#FFFFFF',
  },
  swapCircle: {
    alignSelf: 'center',
    backgroundColor: '#1E1E1E',
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#C5A059',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    marginVertical: -5,
  },
  swapIcon: {
    color: '#C5A059',
    fontSize: 20,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#1E1E1E',
    height: 60,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
    color: '#FFF',
    paddingHorizontal: 15,
    fontSize: 18,
    marginVertical: 15,
  },
  imagesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  itemCard: {
    width: '48%',
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  image: {
    width: '100%',
    height: 90,
  },
  itemInfo: {
    padding: 10,
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
  },
  itemName: {
    fontSize: 11,
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '500',
  },
  summary: {
    backgroundColor: '#1E1E1E',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C5A059',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 12,
    color: '#C5A059',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  summaryText: {
    fontSize: 15,
    color: '#FFFFFF',
    fontStyle: 'italic',
    marginBottom: 15,
    textAlign: 'center',
  },
  totalContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    borderTopWidth: 1,
    borderTopColor: '#333',
    paddingTop: 10,
    width: '100%',
    justifyContent: 'center',
  },
  totalLabel: {
    fontSize: 16,
    color: '#A0A0A0',
    marginRight: 10,
  },
  totalValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#C5A059',
  },
  placeholder: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#444',
    fontSize: 16,
    fontStyle: 'italic',
  },
  button: {
    backgroundColor: '#C5A059',
    paddingVertical: 18,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#121212',
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  resetButton: {
    alignItems: 'center', 
    marginTop: 20
  },
  resetButtonText: {
    color: '#A0A0A0', 
    textTransform: 'uppercase', 
    fontSize: 12, 
    letterSpacing: 1,
    textDecorationLine: 'underline'
  },
  historyBox: {
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 6,
    marginBottom: 10,
    borderLeftWidth: 2,
    borderLeftColor: '#C5A059',
  },
  historyText: {
    color: '#888',
    fontSize: 13,
  }
});