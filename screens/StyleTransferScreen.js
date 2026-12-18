import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

import {
  Canvas,
  Image as SkiaImage,
  Skia,
  ColorType,
  AlphaType,
  useImage,
} from '@shopify/react-native-skia';

import {
  models,
  useStyleTransfer,
} from 'react-native-executorch';

const MODEL = models.styleTransfer.MOSAIC.XNNPACK_INT8;

export default function StyleTransferScreen() {
  const styler = useStyleTransfer(MODEL);

  const [imageUri, setImageUri] = useState(null);
  const [styledImage, setStyledImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [processingTime, setProcessingTime] = useState(null);

  const skiaImage = useImage(imageUri);

  const pickImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission required',
          'Please allow photo library access.'
        );
        return;
      }

      const result =
        await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          quality: 1,
        });

      if (result.canceled || !result.assets?.[0]) {
        return;
      }

      setLoading(true);
      setError('');

      // Resize the image to make processing more manageable.
      const resized = await ImageManipulator.manipulate(
        result.assets[0].uri
      )
        .resize({ width: 512 })
        .renderAsync();

      const saved = await resized.saveAsync({
        format: SaveFormat.PNG,
      });

      setImageUri(saved.uri);
      setStyledImage(null);
      setProcessingTime(null);
    } catch (e) {
      setError(e.message || 'Unable to select image.');
    } finally {
      setLoading(false);
    }
  };

  const applyStyle = async () => {
    if (!skiaImage || !styler.isReady || !styler.transferStyle) {
      return;
    }

    try {
      setLoading(true);
      setError('');
      setStyledImage(null);
      setProcessingTime(null);

      // Convert the selected image into an RGBA image buffer.
      const pixels = skiaImage.readPixels();

      if (!(pixels instanceof Uint8Array)) {
        throw new Error('Unable to read image pixels.');
      }

      const inputBuffer = {
        data: pixels,
        width: skiaImage.width(),
        height: skiaImage.height(),
        format: 'rgba',
        layout: 'hwc',
      };

      // Apply neural style transfer.
      const startTime = Date.now();

      const output = await styler.transferStyle(inputBuffer);

      const elapsed = Date.now() - startTime;

      // Convert the returned RGBA buffer into a Skia image.
      const result = Skia.Image.MakeImage(
        {
          width: output.width,
          height: output.height,
          colorType: ColorType.RGBA_8888,
          alphaType: AlphaType.Premul,
        },
        Skia.Data.fromBytes(output.data),
        output.width * 4
      );

      if (!result) {
        throw new Error('Could not display the styled image.');
      }

      setStyledImage(result);
      setProcessingTime(elapsed);
    } catch (e) {
      setError(e.message || 'Style transfer failed.');
    } finally {
      setLoading(false);
    }
  };

  const clearImage = () => {
    setImageUri(null);
    setStyledImage(null);
    setError('');
    setProcessingTime(null);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Neural Style Transfer</Text>

      <Text style={styles.subtitle}>
        Transform your photos into artistic images using AI.
      </Text>

      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>AI Model Status</Text>

        {styler.isReady ? (
          <Text style={styles.ready}>● Model Ready</Text>
        ) : styler.error ? (
          <Text style={styles.error}>
            Model error: {String(styler.error.message || styler.error)}
          </Text>
        ) : (
          <>
            <ActivityIndicator size="small" color="#2563EB" />
            <Text style={styles.statusText}>
              Downloading and loading model...
            </Text>
            <Text style={styles.progress}>
              {Math.round(styler.downloadProgress || 0)}%
            </Text>
          </>
        )}
      </View>

      <TouchableOpacity
        style={styles.pickButton}
        onPress={pickImage}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          Select Photo
        </Text>
      </TouchableOpacity>

      {imageUri && (
        <View style={styles.section}>
          <Text style={styles.heading}>Original Image</Text>

          <Image
            source={{ uri: imageUri }}
            style={styles.preview}
            resizeMode="contain"
          />

          <TouchableOpacity
            style={[
              styles.applyButton,
              (!styler.isReady || !skiaImage || loading) &&
                styles.disabledButton,
            ]}
            onPress={applyStyle}
            disabled={!styler.isReady || !skiaImage || loading}
          >
            <Text style={styles.buttonText}>
              Apply Mosaic Style
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={styles.statusText}>
            {imageUri
              ? 'Applying artistic style...'
              : 'Preparing image...'}
          </Text>
        </View>
      )}

      {styledImage && (
        <View style={styles.section}>
          <Text style={styles.heading}>Styled Image</Text>

          <View style={styles.resultContainer}>
            <Canvas style={styles.canvas}>
              <SkiaImage
                image={styledImage}
                x={0}
                y={0}
                width={320}
                height={320}
                fit="contain"
              />
            </Canvas>
          </View>

          {processingTime !== null && (
            <Text style={styles.timeText}>
              Processing time: {processingTime} ms
            </Text>
          )}

          <TouchableOpacity
            style={styles.clearButton}
            onPress={clearImage}
          >
            <Text style={styles.buttonText}>
              Choose Another Photo
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {!!error && (
        <Text style={styles.error}>{error}</Text>
      )}

      <Text style={styles.modelInfo}>
        Model: Mosaic Neural Style Transfer
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginTop: 15,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
    gap: 8,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  ready: {
    color: '#16A34A',
    fontWeight: 'bold',
  },
  statusText: {
    color: '#4B5563',
    marginTop: 8,
    textAlign: 'center',
  },
  progress: {
    color: '#2563EB',
    fontWeight: 'bold',
  },
  pickButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  applyButton: {
    backgroundColor: '#7C3AED',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 18,
  },
  disabledButton: {
    backgroundColor: '#9CA3AF',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  section: {
    marginTop: 25,
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 15,
  },
  preview: {
    width: '100%',
    height: 280,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
  },
  resultContainer: {
    width: '100%',
    height: 320,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  canvas: {
    width: 320,
    height: 320,
  },
  timeText: {
    color: '#16A34A',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
  },
  clearButton: {
    backgroundColor: '#374151',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 18,
  },
  loadingContainer: {
    alignItems: 'center',
    marginTop: 25,
  },
  error: {
    color: '#DC2626',
    textAlign: 'center',
    marginTop: 15,
  },
  modelInfo: {
    color: '#6B7280',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 25,
  },
});