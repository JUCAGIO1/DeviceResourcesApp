// App.js

// Importa as bibliotecas necessárias
import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native'; // 💡 Adicionado View
import ImagePickerComponent from './src/components/ImagePickerComponent';
import ContactsComponent from './src/components/ContactsComponent';

// Define o componente principal do aplicativo
const App = () => {
  return (
    // SafeAreaView para garantir que o conteúdo não ultrapasse áreas seguras do dispositivo
    <SafeAreaView style={styles.container}>
      
      {/* Container superior para a Imagem (Centralizado no meio da tela) */}
      <View style={styles.imageArea}>
        <ImagePickerComponent />
      </View>

      {/* Container inferior para os Contatos */}
      <View style={styles.contactsArea}>
        <ContactsComponent />
      </View>

    </SafeAreaView>
  );
};

// Define os estilos utilizados no aplicativo principal
const styles = StyleSheet.create({
  container: {
    flex: 1, // Ocupa todo o espaço disponível na tela
    backgroundColor: '#f0f0f0', // Cor de fundo cinza claro
    paddingTop: 40, // Afasta o primeiro botão do topo da tela/notch do celular
  },
  imageArea: {
    flex: 1, // Ocupa metade da tela
    justifyContent: 'center', // Centraliza o botão de imagem verticalmente
    alignItems: 'center', // Centraliza o botão de imagem horizontalmente
  },
  contactsArea: {
    flex: 1, // Ocupa a outra metade da tela para a lista e botão de contatos
  },
});

// Exporta o componente principal
export default App;
