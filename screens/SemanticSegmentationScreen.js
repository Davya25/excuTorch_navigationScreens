import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import {
  models,
  useSemanticSegmenter,
} from 'react-native-executorch';

import {
  Canvas,
  Image as SkiaImage,
  Skia,
  AlphaType,
  ColorType,
} from '@shopify/react-native-skia';

import { useImage } from '@shopify/react-native-skia';

export default function SemanticSegmentationScreen() {
  const segmenter = useSemanticSegmenter(
    models.semanticSegmentation.DEEPLAB_V3_RESNET50.DEFAULT
  );

  const [imageUri, setImageUri] = useState(null);
  const [maskImage, setMaskImage] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const skiaImage = useImage(imageUri);

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      setError('Please allow gallery access.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setMaskImage(null);
      setError('');
    }
  };

  const runSegmentation = async () => {
    if (!skiaImage) {
      setError('Please wait for the image to load.');
      return;
    }

    if (!segmenter.isReady || !segmenter.segment) {
      setError('The segmentation model is not ready yet.');
      return;
    }

    setProcessing(true);
    setError('');
    setMaskImage(null);

    try {
      const pixels = skiaImage.readPixels();

      if (!pixels) {
        throw new Error('Unable to read image pixels.');
      }

      const imageBuffer = {
        data: pixels,
        width: skiaImage.width(),
        height: skiaImage.height(),
        format: 'rgba',
        layout: 'hwc',
      };

      const result = await segmenter.segment(imageBuffer);

      const output = result.buffer;

      const skiaData = Skia.Data.fromBytes(output.data);

      const generatedImage = Skia.Image.MakeImage(
        {
          width: output.width,
          height: output.height,
          alphaType: AlphaType.Unpremul,
          colorType: ColorType.RGBA_8888,
        },
        skiaData,
        output.width * 4
      );

      if (!generatedImage) {
        throw new Error('Could not create segmentation mask.');
      }

      setMaskImage(generatedImage);
    } catch (err) {
      setError(err.message || 'Segmentation failed.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Semantic Segmentation</Text>

      <Text style={styles.description}>
        Identify different regions of an image using AI.
      </Text>

      <View style={styles.modelBox}>
        {segmenter.isReady ? (
          <Text style={styles.ready}>Model Ready</Text>
        ) : segmenter.error ? (
          <Text style={styles.error}>
            Model Error: {String(segmenter.error)}
          </Text>
        ) : (
          <>
            <ActivityIndicator size="small" color="#2563eb" />
            <Text style={styles.modelText}>
              Downloading model... {Math.round(segmenter.downloadProgress)}%
            </Text>
          </>
        )}
      </View>

      <TouchableOpacity style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Choose Image</Text>
      </TouchableOpacity>

      {imageUri && (
        <>
          <Text style={styles.heading}>Original Image</Text>

          <Image
            source={{ uri: imageUri }}
            style={styles.preview}
            resizeMode="contain"
          />

          <TouchableOpacity
            style={[
              styles.button,
              (!segmenter.isReady || processing || !skiaImage) &&
                styles.disabledButton,
            ]}
            onPress={runSegmentation}
            disabled={!segmenter.isReady || processing || !skiaImage}
          >
            <Text style={styles.buttonText}>
              {processing ? 'Processing...' : 'Run Segmentation'}
            </Text>
          </TouchableOpacity>
        </>
      )}

      {processing && (
        <ActivityIndicator
          size="large"
          color="#2563eb"
          style={styles.loader}
        />
      )}

      {maskImage && (
        <>
          <Text style={styles.heading}>Segmentation Result</Text>

          <View style={styles.resultContainer}>
            <Canvas style={styles.canvas}>
              <SkiaImage
                image={maskImage}
                x={0}
                y={0}
                width={300}
                height={300}
              />
            </Canvas>
          </View>

          <Text style={styles.success}>
            Image segmented successfully!
          </Text>
        </>
      )}

      {!!error && <Text style={styles.error}>{error}</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 20,
  },
  description: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  modelBox: {
    width: '100%',
    padding: 15,
    backgroundColor: '#e8efff',
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  ready: {
    color: 'green',
    fontWeight: 'bold',
  },
  modelText: {
    marginTop: 8,
    color: '#333',
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginVertical: 10,
  },
  disabledButton: {
    backgroundColor: '#999',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#222',
  },
  preview: {
    width: 300,
    height: 250,
    backgroundColor: '#ddd',
    borderRadius: 10,
  },
  resultContainer: {
    width: 300,
    height: 300,
    backgroundColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',
  },
  canvas: {
    width: 300,
    height: 300,
  },
  loader: {
    margin: 20,
  },
  success: {
    color: 'green',
    fontWeight: 'bold',
    marginTop: 15,
  },
  error: {
    color: 'red',
    marginTop: 15,
    textAlign: 'center',
  },
});