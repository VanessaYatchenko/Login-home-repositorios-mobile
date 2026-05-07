import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  Alert, 
  ScrollView, 
  StatusBar 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';

const Cores = {
  fundo: '#121212',
  cartao: '#1E1E1E',
  dourado: '#C5A059',
  textoClaro: '#FFFFFF',
  textoSecundario: '#A0A0A0',
  borda: '#333333',
};

const produtos = [
  { label: 'Hambúrguer Le Vanis', value: 'Hambúrguer', price: 35.90, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&h=400&auto=format&fit=crop' },
  { label: 'Pizza Le Vanis', value: 'Pizza', price: 68.90, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&h=400&auto=format&fit=crop' },
  { label: 'Hot Dog Le Vanis', value: 'Hot Dog', price: 22.90, image: 'https://images.unsplash.com/photo-1541214113241-21578d2d9b62?q=80&w=600&h=400&auto=format&fit=crop' },
];

const bebidas = [
  { label: 'Refrigerante Importado Vanis', value: 'Refrigerante', price: 12.90, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&h=400&auto=format&fit=crop' },
  { label: 'Suco Natural Vanis', value: 'Suco', price: 15.90, image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=600&h=400&auto=format&fit=crop' },
  { label: 'Água Le Vanis', value: 'Água', price: 9.90, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=600&h=400&auto=format&fit=crop' },
];

export default function PedidosScreen() {
  const [produto, setProduto] = useState<string | null>(null);
  const [bebida, setBebida] = useState<string | null>(null);

  const produtoSelecionado = produtos.find(p => p.value === produto);
  const bebidaSelecionada = bebidas.find(b => b.value === bebida);
  
  const total = (produtoSelecionado?.price || 0) + (bebidaSelecionada?.price || 0);

  const confirmarPedido = () => {
    if (!produto || !bebida) {
      Alert.alert("Atenção", "Por favor, selecione um prato e uma bebida antes de confirmar.");
      return;
    }
    Alert.alert(
      "🥂 Pedido Confirmado!",
      `Item: ${produtoSelecionado?.label}\nBebida: ${bebidaSelecionada?.label}\n\nTotal: R$ ${total.toFixed(2)}`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Cores.fundo} />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Le Vanis Gourmet</Text>
          <View style={styles.titleDivider} />
          <Text style={styles.subtitle}>Sua melhor experiência gastronômica </Text>
        </View>

        <View style={styles.content}>
          <View style={styles.cardPicker}>
            <Text style={styles.labelPicker}>1. Prato Principal</Text>
            <View style={styles.pickerBox}>
              <Picker
                selectedValue={produto}
                onValueChange={(itemValue) => setProduto(itemValue)}
                style={styles.picker}
                dropdownIconColor={Cores.dourado}
              >
                <Picker.Item label="Selecione um prato..." value={null} color="#888" />
                {produtos.map(item => (
                  <Picker.Item key={item.value} label={item.label} value={item.value} color="#000" />
                ))}
              </Picker>
            </View>
          </View>

          <View style={styles.cardPicker}>
            <Text style={styles.labelPicker}>2. Bebida</Text>
            <View style={styles.pickerBox}>
              <Picker
                selectedValue={bebida}
                onValueChange={(itemValue) => setBebida(itemValue)}
                style={styles.picker}
                dropdownIconColor={Cores.dourado}
              >
                <Picker.Item label="Selecione uma bebida..." value={null} color="#888" />
                {bebidas.map(item => (
                  <Picker.Item key={item.value} label={item.label} value={item.value} color="#000" />
                ))}
              </Picker>
            </View>
          </View>

          {produto && bebida && produtoSelecionado && bebidaSelecionada ? (
            <>
              <View style={styles.imagesRow}>
                <View style={styles.itemCard}>
                  <Image source={{ uri: produtoSelecionado.image }} style={styles.image} />
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName}>{produtoSelecionado.label}</Text>
                    <Text style={styles.price}>R$ {produtoSelecionado.price.toFixed(2)}</Text>
                  </View>
                </View>

                <View style={styles.itemCard}>
                  <Image source={{ uri: bebidaSelecionada.image }} style={styles.image} />
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName}>{bebidaSelecionada.label}</Text>
                    <Text style={styles.price}>R$ {bebidaSelecionada.price.toFixed(2)}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.summary}>
                <Text style={styles.summaryTitle}>Resumo da Experiência</Text>
                <Text style={styles.summaryText}>
                  {produtoSelecionado.label} & {bebidaSelecionada.label}
                </Text>
                <View style={styles.totalContainer}>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.totalValue}>R$ {total.toFixed(2)}</Text>
                </View>
              </View>
            </>
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderText}>Aguardando suas escolhas...</Text>
            </View>
          )}

          <TouchableOpacity style={styles.button} onPress={confirmarPedido}>
            <Text style={styles.buttonText}>Finalizar Pedido</Text>
          </TouchableOpacity>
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
    paddingTop: 20, // Ajustado para o SafeAreaView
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
    marginBottom: 20,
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
  },
  image: {
    width: '100%',
    height: 110,
  },
  itemInfo: {
    padding: 10,
    alignItems: 'center',
  },
  itemName: {
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#C5A059',
    marginTop: 4,
  },
  summary: {
    backgroundColor: '#1E1E1E',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C5A059',
    alignItems: 'center',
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
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#555',
    fontSize: 16,
    fontStyle: 'italic',
  },
  button: {
    backgroundColor: '#C5A059',
    paddingVertical: 18,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#121212',
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});