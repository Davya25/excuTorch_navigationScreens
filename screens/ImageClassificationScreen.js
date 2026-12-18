
import React, { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';

import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';

import {
  models,
  useClassifier,
} from 'react-native-executorch';

import ReactNativeBlobUtil from 'react-native-blob-util';

import {
  Skia,
  ColorType,
  AlphaType,
} from '@shopify/react-native-skia';


export default function ImageClassificationScreen() {

  // Load the EfficientNet V2-S image classification model.
  const classifier = useClassifier(
    models.classification.EFFICIENTNET_V2_S.DEFAULT
  );

  // Selected image URI.
  const [imageUri, setImageUri] = useState(null);

  // Classification results.
  const [predictions, setPredictions] = useState([]);

  // Loading and error states.
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');


  // Select an image from the device gallery.
  const pickImage = async () => {

    try {

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled) {

        setImageUri(result.assets[0].uri);

        setPredictions([]);
        setError('');

      }

    } catch (err) {

      console.log('Image picker error:', err);

      setError(err.message || 'Unable to select image.');

    }

  };


  // Convert selected image URI into an ExecuTorch ImageBuffer.
  const convertImageToBuffer = async (uri) => {

    // Step 1: Read the image as Base64.
    const base64 = await ReactNativeBlobUtil.fs.readFile(
      uri,
      'base64'
    );


    // Step 2: Convert Base64 into Skia data.
    const encodedData = Skia.Data.fromBase64(base64);


    // Step 3: Decode the image.
    const image = Skia.Image.MakeImageFromEncoded(encodedData);

    if (!image) {
      throw new Error('Unable to decode the selected image.');
    }


    // Step 4: Get image dimensions.
    const width = image.width();
    const height = image.height();


    // Step 5: Read image pixels in RGBA format.
    const pixels = image.readPixels(0, 0, {
      width: width,
      height: height,
      colorType: ColorType.RGBA_8888,
      alphaType: AlphaType.Unpremul,
    });

    if (!(pixels instanceof Uint8Array)) {
      throw new Error('Unable to read image pixels.');
    }


    // Step 6: Create the ExecuTorch ImageBuffer.
    return {
      data: pixels,
      width: width,
      height: height,
      format: 'rgba',
      layout: 'hwc',
    };

  };


  // Classify the selected image.
  const handleClassify = async () => {

    if (!classifier.isReady) {
      return;
    }

    if (!imageUri) {
      setError('Please select an image first.');
      return;
    }

    try {

      setLoading(true);
      setError('');
      setPredictions([]);


      // Step 1: Convert the image URI into ImageBuffer.
      const imageBuffer = await convertImageToBuffer(imageUri);


      // Step 2: Run image classification.
      const results = await classifier.classify(
        imageBuffer,
        { topk: 5 }
      );


      // Step 3: Display classification results.
      setPredictions(results);

    } catch (err) {

      console.log('Classification error:', err);

      setError(err.message || 'Classification failed.');

    } finally {

      setLoading(false);

    }

  };


  return (

    <ScrollView contentContainerStyle={styles.container}>

      {/* Screen heading */}

      <Text style={styles.title}>
        Image Classification
      </Text>

      <Text style={styles.subtitle}>
        Powered by React Native ExecuTorch
      </Text>


      {/* AI model loading status */}

      {!classifier.isReady && !classifier.error && (

        <View style={styles.statusContainer}>

          <ActivityIndicator size="large" color="#36D399" />

          <Text style={styles.status}>
            Downloading and loading AI model...
          </Text>

          <Text style={styles.progress}>
            {Math.round(classifier.downloadProgress)}%
          </Text>

        </View>

      )}


      {/* AI model error */}

      {classifier.error && (

        <Text style={styles.error}>
          Model Error: {classifier.error.message}
        </Text>

      )}


      {/* AI model ready status */}

      {classifier.isReady && (

        <Text style={styles.ready}>
          AI Model Ready
        </Text>

      )}


      {/* Select image button */}

      <TouchableOpacity
        style={styles.button}
        onPress={pickImage}
        disabled={loading}
      >

        <Text style={styles.buttonText}>
          Select Image
        </Text>

      </TouchableOpacity>


      {/* Selected image preview */}

      {imageUri && (

        <Image
          source={{ uri: imageUri }}
          style={styles.preview}
          resizeMode="contain"
        />

      )}


      {/* Classify image button */}

      <TouchableOpacity
        style={[
          styles.button,
          styles.classifyButton,
          (!classifier.isReady || loading || !imageUri) &&
          styles.disabledButton,
        ]}
        onPress={handleClassify}
        disabled={!classifier.isReady || loading || !imageUri}
      >

        <Text style={styles.buttonText}>
          {loading ? 'Classifying...' : 'Classify Image'}
        </Text>

      </TouchableOpacity>


      {/* Classification loading indicator */}

      {loading && (

        <ActivityIndicator
          size="large"
          color="#36D399"
          style={styles.loader}
        />

      )}


      {/* Error message */}

      {error !== '' && (

        <Text style={styles.error}>
          {error}
        </Text>

      )}


      {/* Classification results */}

      {predictions.length > 0 && (

        <View style={styles.resultsContainer}>

          <Text style={styles.resultTitle}>
            Classification Results
          </Text>

          {predictions.map((item, index) => (

            <View
              key={`${item.label}-${index}`}
              style={styles.resultCard}
            >

              <Text style={styles.label}>
                {index + 1}. {item.label}
              </Text>

              <Text style={styles.confidence}>
                Confidence: {(item.confidence * 100).toFixed(2)}%
              </Text>

            </View>

          ))}

        </View>

      )}

    </ScrollView>

  );

}


// Screen styles.
const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    backgroundColor: '#101820',
    padding: 24,
    justifyContent: 'center',
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#AAB4BE',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 35,
  },

  statusContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },

  status: {
    color: '#FFFFFF',
    marginTop: 15,
  },

  progress: {
    color: '#36D399',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
  },

  ready: {
    color: '#36D399',
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#36D399',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
  },

  classifyButton: {
    marginTop: 20,
  },

  disabledButton: {
    opacity: 0.5,
  },

  buttonText: {
    color: '#101820',
    fontSize: 17,
    fontWeight: 'bold',
  },

  preview: {
    width: '100%',
    height: 250,
    marginTop: 20,
    borderRadius: 12,
    backgroundColor: '#253341',
  },

  loader: {
    marginTop: 25,
  },

  resultsContainer: {
    marginTop: 30,
  },

  resultTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  resultCard: {
    backgroundColor: '#253341',
    padding: 17,
    borderRadius: 10,
    marginBottom: 12,
  },

  label: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  confidence: {
    color: '#36D399',
    fontSize: 14,
    marginTop: 8,
  },

  error: {
    color: '#FF7777',
    textAlign: 'center',
    marginTop: 15,
  },

});
