/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { Alert, Button, Image, Modal, Pressable, ScrollView, StatusBar, StyleSheet, Switch, Text, TouchableHighlight, TouchableOpacity, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useState } from 'react';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  // implicit declaration = declare based on initial value (kalau tak ada <>)
  // explicit declation - specify the data type 
  const [isEnabled, setIsEnabled] = useState<boolean>(false);

  // State to store modal visible or invisible
  const [visible, setVisible] = useState<boolean>(false);

  // State to store selected Image / to show or hide Image modal 
  const [selectedImage, setSelectedImage] = useState<string>('');


  // Store the label of the button
  // Change the label when the button in is pressed
  const [opacityText, setOpacityText] = useState('TouchableOpacity Button');
  const [highlightText, setHighlightText] = useState("HighlightText Button");
  const [pressableText, setPressableText] = useState('PressableText Button');


  const images = [
    { uri: 'https://picsum.photos/id/1018/400/200', caption: 'Mountain View' },
    { uri: 'https://picsum.photos/id/1015/400/200', caption: 'River in Forest' },
    { uri: 'https://picsum.photos/id/1016/400/200', caption: 'Green Nature' },
  ];


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={{ padding: 20 }} >
        <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
          Welcome to React Native!
        </Text>
        <Text style={{
          fontSize: 18, fontWeight: 'bold', color: '#1E90FF',
          textAlign: 'center', marginVertical: 10
        }}>
          This is my first app.
        </Text>
        <Text style={{ marginBottom: 10 }}>
          I hope you enjoy it!
        </Text>
        <Button title='Click me' onPress={() => Alert.alert("Hello World",
          "This is our first app!",
          [

            { text: 'Cancel', style: 'cancel' },
            { text: 'OK', style: 'default' }
            // Are you sure you want delete? -> style destructive

          ]
        )}
          color={'red'} />
        <TouchableOpacity style={styles.button} onPress={() => Alert.alert("Test lagi",
          "THis is another test button")}>
          <Text style={styles.buttonText}>Learm More</Text>
        </TouchableOpacity>

        <Image
          source={{ uri: 'https://www.exin.com/app/uploads/2025/11/PolarServer-6898.png' }}
          style={{ width: 240, height: 100 }}>
        </Image>
        <Image
          source={require('./assets/logo.png')}
          style={{ width: 200, height: 150 }}
        />
        <Switch
          value={isEnabled}
          onValueChange={(value) => setIsEnabled(value)} />
        <Text>{
          isEnabled ? 'Switch is On' : 'Switch is Offed'
        }</Text>
        <Button title='Show Modal' onPress={() => setVisible(true)}></Button>
        {
          images.map((item, index) =>
            <TouchableOpacity onPress={() => setSelectedImage(item.uri)}>
              <View key={index}>
                <Image source={{ uri: item.uri }} style={styles.image} />
                <Text style={styles.caption}>{item.caption}</Text>
              </View>
            </TouchableOpacity>
           
          )
        }
        <TouchableOpacity style={styles.opacityButton} activeOpacity={0.6} onPress={() =>
          setOpacityText('OpacityText Button pressed')
        }>
          <Text style={styles.buttonText}>{opacityText}</Text>
        </TouchableOpacity>
         <TouchableHighlight 
            onPress={()=> setHighlightText('HighlightText Button Pressed ')}
            style={styles.highlightButton}
            underlayColor="#1E90FF"
            >
              <Text style={styles.buttonText}>{highlightText}</Text>
          </TouchableHighlight>
          <Pressable
          onPress={()=>setPressableText('Pressable Button Pressed!!')}
          style={({pressed})=>[
            // Style
            styles.pressableButton,
            // Style when the button is pressed
            pressed && {backgroundColor:'#32Cd32'}
          ]}
          >
            <Text style={styles.buttonText}>{pressableText}</Text>
          </Pressable>

        <Modal
          visible={visible}
          transparent={true}
          animationType='slide'
          // handle back on Android
          onRequestClose={() => setVisible(false)}
        >
          {/* Background */}
          <View style={styles.modalBackground}>
            {/* Modal */}
            <View style={styles.modalContainer}>
              {/* Apa di dalam modal */}
              <Text style={{ fontSize: 20, marginBottom: 20 }}>Hello world</Text>
              <Button title="Goodbye world" onPress={() => setVisible(false)}></Button>
            </View>
          </View>

        </Modal>
        <Modal visible={selectedImage !== ''} transparent animationType='fade'
          onRequestClose={() => setSelectedImage('')}>
          <View style={styles.modalBackground}>
            <View style={styles.modalContainer}>
              <TouchableOpacity onPress={() => setSelectedImage('')}>
                <Image source={{ uri: selectedImage }} style={styles.modalImage} />
                <Text style={styles.closeText}>Tap image to close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)'
  },
  modalContainer: {
    width: 350,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center'
  },
  image: {
    width: '100%',
    height: 200,
    marginVertical: 10,
    borderRadius: 10
  },
  caption: {
    fontSize: 16,
    lineHeight: 22,
    borderRadius: 10
  },
  button: {
    backgroundColor: '#1E90FF',
    paddingVertical: 14,
    borderRadius: 10,
    marginVertical: 20
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  modalImage: {
    width: 300,
    height: 300,
    borderRadius: 10
  },
  closeText: {
    textAlign: 'center',
    marginTop: 10
  },
  opacityButton: {
    backgroundColor:'#FF6347',
    padding:15,
    borderRadius:8,
    marginBottom:20
  },
  highlightButton: {
    backgroundColor:'#4682B4',
    padding:15,
    borderRadius:8,
    marginBottom:20
  },
  pressableButton: {
    backgroundColor:'#3CB371',
    padding:15,
    borderRadius:8
  }
}
);

export default App;
