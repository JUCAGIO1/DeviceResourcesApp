//src/components/imagePickerComponent.js

//importa as bibliotecas necessarias
import React, { useState, useEffect } from "react";
import { View, Button, Image, StyleSheet, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";

// Define o componente funcional
const ImagePickerComponent = () => {
  // Estado para armazenar a URI da imagem selecionada
  const [imageUri, setImageUri] = useState(null);

  useEffect(() => {
    async function checarPermissaoNoTerminal() {
      // Obtém o status atual da galeria sem abrir nenhuma janela na tela
      const permissaoAtual = await ImagePicker.getMediaLibraryPermissionsAsync();
      
      console.log("\n====== [TESTE DE PERMISSÃO DA GALERIA] ======");
      console.log(`> Status do sistema: "${permissaoAtual.status}"`); 
      console.log(`> Concedida pelo usuário?: ${permissaoAtual.granted ? "✅ SIM" : "❌ NÃO"}`);
      console.log(`> Pode perguntar novamente?: ${permissaoAtual.canAskAgain ? "👍 SIM" : "👎 NÃO"}`);
      console.log("=============================================\n");
    }

    checarPermissaoNoTerminal();
  }, []);

  // Função para solicitar permissão e abrir a galeria
  const selectImage = async () => {
    // Solicita permissão para acessar a galeria
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    // Verifica se a permissão foi concedida
    if (status !== "granted") {
      Alert.alert(
        "Permissão Negada", 
        "Permissão para acessar a galeria foi negada.",
      );
      return;
    }

    // Abre a galeria para seleção de imagem
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"], // 💡 Correção: formato de array
      allowsEditing: true,
      quality: 1,
    });

    // Verifica se o usuário cancelou a operação
    if (result.canceled) {
      Alert.alert("Operação Cancelada", "Você cancelou a seleção de imagem.");
      return;
    }

    // Define a URI da imagem selecionada no estado
    setImageUri(result.assets[0].uri);
  };

  return (
    // Contêiner principal com estilo centralizado
    <View style={styles.container}>
      {/* Botão para selecionar imagem */}
      <Button title="Selecionar Imagem" onPress={selectImage} />
      {/* Exibe a imagem selecionada, se houver */}
      {imageUri && (
        <Image
          source={{ uri: imageUri }} // Fonte da imagem
          style={styles.image} // Estilo da imagem
        />
      )}
    </View>
  );
};

//Define os estilos utilizados no componente
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  image: {
    width: 200,
    height: 200,
    marginTop: 20,
    borderRadius: 10,
  },
});

//exporta o componente para ser utilizado em outros arquivos
export default ImagePickerComponent;