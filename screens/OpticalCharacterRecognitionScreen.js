import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import {
  models,
  useOpticalCharacterRecognizer,
} from 'react-native-executorch';

import { useImage } from '@shopify/react-native-skia';

export default function OpticalCharacterRecognitionScreen() {

  const ocr = useOpticalCharacterRecognizer(
    models.ocr.PADDLE.PPOCRV6_SMALL.DEFAULT
  );

  const [imageUri, setImageUri] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Decode selected image using Skia
  const skiaImage = useImage(imageUri);

  // Select image from gallery
  const selectImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled && result.assets?.length > 0) {
        setImageUri(result.assets[0].uri);
        setResults([]);
        setErrorMessage('');
      }

    } catch (error) {
      setErrorMessage(
        error.message || 'Unable to select image'
      );
    }
  };

  // Recognize text from selected image
  const recognizeText = async () => {

    if (
      !imageUri ||
      !skiaImage ||
      !ocr.isReady ||
      !ocr.recognizeCharacters
    ) {
      setErrorMessage(
        'Please wait until the image and OCR model are ready.'
      );
      return;
    }

    try {
      setLoading(true);
      setErrorMessage('');
      setResults([]);

      // Read image pixels
      const pixels = skiaImage.readPixels();

      if (!(pixels instanceof Uint8Array)) {
        throw new Error('Unable to read image pixels.');
      }

      // Create ExecuTorch ImageBuffer
      const imageBuffer = {
        data: pixels,
        width: skiaImage.width(),
        height: skiaImage.height(),
        format: 'rgba',
        layout: 'hwc',
      };

      // Run OCR
      const textLines = await ocr.recognizeCharacters(
        imageBuffer,
        {
          confidenceThreshold: 0.5,
        }
      );

      setResults(textLines || []);

      if (!textLines || textLines.length === 0) {
        setErrorMessage(
          'No readable text found. Please try another image.'
        );
      }

    } catch (error) {
      setErrorMessage(
        error.message || 'Text recognition failed'
      );
    } finally {
      setLoading(false);
    }
  };

  // Copy all extracted text
  const copyExtractedText = async () => {
    try {
      const text = results
        .map((item) => item.text)
        .join('\n');

      await import('react-native').then(({ Clipboard }) => {
        Clipboard.setString(text);
      });

    } catch (error) {
      setErrorMessage(
        'Unable to copy text: ' + error.message
      );
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        Optical Character Recognition
      </Text>

      <Text style={styles.subtitle}>
        Powered by React Native ExecuTorch AI
      </Text>

      {/* OCR Model Status */}
      <View style={styles.modelBox}>

        {ocr.isReady ? (
          <Text style={styles.ready}>
            OCR Model Ready
          </Text>
        ) : (
          <>
            <ActivityIndicator
              size="large"
              color="#2563EB"
            />

            <Text style={styles.modelText}>
              Loading OCR Model...
            </Text>

            <Text style={styles.progress}>
              {Math.round(ocr.downloadProgress || 0)}%
            </Text>
          </>
        )}

        {ocr.error && (
          <Text style={styles.error}>
            {ocr.error.message}
          </Text>
        )}

      </View>

      {/* Gallery Button */}
      <TouchableOpacity
        style={styles.pickButton}
        onPress={selectImage}
      >
        <Text style={styles.buttonText}>
          Select Image from Gallery
        </Text>
      </TouchableOpacity>

      {/* Selected Image */}
      {imageUri && (
        <>
          <Image
            source={{ uri: imageUri }}
            style={styles.image}
            resizeMode="contain"
          />

          {!skiaImage && (
            <Text style={styles.modelText}>
              Preparing image...
            </Text>
          )}

          <TouchableOpacity
            style={[
              styles.recognizeButton,
              (!ocr.isReady || !skiaImage || loading) &&
                styles.disabledButton,
            ]}
            onPress={recognizeText}
            disabled={!ocr.isReady || !skiaImage || loading}
          >
            <Text style={styles.buttonText}>
              Extract Text
            </Text>
          </TouchableOpacity>
        </>
      )}

      {/* Loading */}
      {loading && (
        <View style={styles.loadingBox}>

          <ActivityIndicator
            size="large"
            color="#2563EB"
          />

          <Text style={styles.modelText}>
            Recognizing Text...
          </Text>

        </View>
      )}

      {/* Error */}
      {errorMessage !== '' && (
        <Text style={styles.error}>
          {errorMessage}
        </Text>
      )}

      {/* OCR Results */}
      {results.length > 0 && (
        <View style={styles.resultBox}>

          <Text style={styles.resultTitle}>
            Extracted Text
          </Text>

          <Text style={styles.summary}>
            Detected Text Lines: {results.length}
          </Text>

          {results.map((item, index) => (

            <View
              key={`text-${index}`}
              style={styles.resultItem}
            >

              <Text style={styles.lineNumber}>
                Line {index + 1}
              </Text>

              <Text style={styles.extractedText}>
                {item.text}
              </Text>

              <Text style={styles.confidence}>
                Confidence: {
                  (item.confidence * 100).toFixed(2)
                }%
              </Text>

              <Text style={styles.coordinates}>
                Text region: {
                  item.quad
                    .map(
                      (point) =>
                        `(${point.x.toFixed(1)}, ${point.y.toFixed(1)})`
                    )
                    .join('  ')
                }
              </Text>

            </View>

          ))}

          <TouchableOpacity
            style={styles.copyButton}
            onPress={copyExtractedText}
          >
            <Text style={styles.buttonText}>
              Copy Extracted Text
            </Text>
          </TouchableOpacity>

        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    backgroundColor: '#F1F5F9',
    padding: 20,
    alignItems: 'center',
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 25,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
    marginBottom: 25,
  },

  modelBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },

  ready: {
    color: '#16A34A',
    fontSize: 17,
    fontWeight: 'bold',
  },

  modelText: {
    color: '#475569',
    marginTop: 10,
    fontSize: 15,
    textAlign: 'center',
  },

  progress: {
    color: '#2563EB',
    marginTop: 5,
  },

  pickButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },

  recognizeButton: {
    backgroundColor: '#16A34A',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginTop: 15,
  },

  disabledButton: {
    opacity: 0.5,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  image: {
    width: '100%',
    height: 280,
    marginTop: 20,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },

  loadingBox: {
    padding: 20,
    alignItems: 'center',
  },

  resultBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginTop: 25,
    marginBottom: 30,
  },

  resultTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15,
  },

  summary: {
    fontSize: 15,
    color: '#16A34A',
    fontWeight: 'bold',
    marginBottom: 15,
  },

  resultItem: {
    padding: 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    marginBottom: 12,
  },

  lineNumber: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: 'bold',
    marginBottom: 7,
  },

  extractedText: {
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '600',
  },

  confidence: {
    fontSize: 13,
    color: '#2563EB',
    marginTop: 7,
  },

  coordinates: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 6,
  },

  copyButton: {
    backgroundColor: '#7C3AED',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },

  error: {
    color: '#DC2626',
    marginTop: 15,
    textAlign: 'center',
  },

});