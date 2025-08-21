import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput, Image } from 'react-native';
import  Modal  from 'react-native-modal';
import { useState } from 'react';

export default function App() {

const [modalErroVisivel, setModalErroVisivel] = useState(false);
const [modalSalvoVisivel, setModalSalvoVisivel] = useState(false);
const [modalDadosVisivel, setModalDadosVisivel] = useState(false);


  const trocarErro = () => {
    setModalErroVisivel(!modalErroVisivel);
  }

  const trocarSalvo = () => {
    setModalSalvoVisivel(!modalSalvoVisivel);
  }

  const trocarDados = () => {
    setModalDadosVisivel(!modalDadosVisivel);
  }

   const [cpf, setCpf] = useState('');


  return (
    <View style={styles.container}>
      <Text>projeto modal</Text>
      <Button title='Abrir modal' onPress={trocarErro}/>

      <Modal isVisible={modalErroVisivel} style={styles.modal}>
        <Image source={require('./assets/danger.jpg')}
        style={styles.image}
        />
    <Text style={styles.errorText}>Ocorreu um erro!</Text>
      <Button title='Fechar modal' onPress={trocarErro}/>

      </Modal>
      
      <Button title='Abrir modal' onPress={trocarSalvo}/>
      <Modal isVisible={modalSalvoVisivel} style={styles.modal}>
        <TextInput placeholder='informe seu nome...'/>
        <Text>Salvo com sucesso</Text>
      <Button title='Fechar modal' onPress={trocarSalvo}/>

      </Modal>

      <Button title='Abrir modal' onPress={trocarDados}/>
      <Modal isVisible={modalDadosVisivel} style={styles.modal}>
        <Text style={styles.modalText}>Informe seu CPF:</Text>
          <TextInput
            style={styles.input}
            placeholder="000.000.000-00"
            keyboardType="numeric"
            value={cpf}
            onChangeText={setCpf}
          />
      <Button title='Fechar modal' onPress={trocarDados}/>

      </Modal>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffdcdcff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modal: {
    backgroundColor: '#ffdcdcff',
    width: '50%',
    marginTop: '65%',
    marginBottom: '65%',
    marginLeft: '25%',
    marginRight: '25%',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#f10000ff',
    borderWidth: 5,
    borderRadius: 20,
  },

  errorText: {
  fontSize: 20,
  color: 'red',
  fontWeight: 'bold',
  marginBottom: 10,
},

image: {
  width: 80,
  height: 80,
  marginBottom: 15,
},
});
