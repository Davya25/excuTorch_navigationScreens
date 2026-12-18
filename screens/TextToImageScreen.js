
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import {
  models,
  useTextToImage,
} from 'react-native-executorch';

import {
  Canvas,
  Image as SkiaImage,
  Skia,
  ColorType,
  AlphaType,
} from '@shopify/react-native-skia';

// SDXS 512 DreamShaper model
// const MODEL = models.textToImage.SDXS_512_DREAMSHAPER.DEFAULT;
const MODEL = models.textToImage.SDXS_512_DREAMSHAPER.XNNPACK_INT8;

export default function TextToImageScreen() {
  const generator = useTextToImage(MODEL);

  const [prompt, setPrompt] = useState(
    'A beautiful landscape with mountains, a lake, and sunset'
  );

  const [image, setImage] = useState(null);
  const [busy, setBusy] = useState(false);
  const [modelError, setModelError] = useState(null);
  const [generationError, setGenerationError] = useState(null);

  // Monitor screen lifecycle
  useEffect(() => {
    console.log('[TextToImage] Screen mounted');

    return () => {
      console.log('[TextToImage] Screen unmounted');
    };
  }, []);

  // Monitor model initialization
  useEffect(() => {
    console.log('[TextToImage] Model state:', {
      isReady: generator.isReady,
      downloadProgress: generator.downloadProgress,
      hasGenerateFunction: typeof generator.generate === 'function',
      resource: generator.resource ?? null,
      error: generator.error?.message ?? null,
    });

    if (generator.error) {
      setModelError(generator.error.message || String(generator.error));
    } else {
      setModelError(null);
    }
  }, [
    generator.isReady,
    generator.downloadProgress,
    generator.generate,
    generator.resource,
    generator.error,
  ]);

  // Convert generated image buffer into Skia image
//   const displayImage = (result) => {
//     try {
//       if (!result || !result.data) {
//         throw new Error('Generated image data is empty.');
//       }

//       const skImage = Skia.Image.MakeImage(
//         {
//           width: result.width,
//           height: result.height,
//           colorType: ColorType.RGBA_8888,
//           alphaType: AlphaType.Unpremul,
//         },
//         result.data,
//         result.width * 4
//       );

//       if (!skImage) {
//         throw new Error('Unable to create image preview.');
//       }

//       setImage(skImage);
//     } catch (error) {
//       console.error('[TextToImage] Image display error:', error);
//       setGenerationError(error.message || String(error));
//     }
//   };

     
const displayImage = (result) => {
  try {
    if (!result || !result.data) {
      throw new Error('Generated image data is empty.');
    }

    // Convert generated pixel data into Uint8Array
    const pixelBytes =
      result.data instanceof Uint8Array
        ? result.data
        : new Uint8Array(result.data);

    // Convert pixel bytes into Skia Data
    const skData = Skia.Data.fromBytes(pixelBytes);

    // Create Skia image
    const skImage = Skia.Image.MakeImage(
      {
        width: result.width,
        height: result.height,
        colorType: ColorType.RGBA_8888,
        alphaType: AlphaType.Unpremul,
      },
      skData,
      result.width * 4
    );

    if (!skImage) {
      throw new Error('Unable to create image preview.');
    }

    setImage(skImage);
    console.log('[TextToImage] Image displayed successfully');

  } catch (error) {
    console.error('[TextToImage] Image display error:', error);
    setGenerationError(error.message || String(error));
  }
};


  // Generate image
  const handleGenerate = async () => {
    if (
      !generator.isReady ||
      typeof generator.generate !== 'function' ||
      !prompt.trim() ||
      busy
    ) {
      return;
    }

    try {
      setBusy(true);
      setGenerationError(null);
      setImage(null);

      console.log('[TextToImage] Starting generation...');
      console.log('[TextToImage] Prompt:', prompt.trim());

      const result = await generator.generate(prompt.trim());

      console.log('[TextToImage] Generation completed:', {
        width: result.width,
        height: result.height,
      });

      displayImage(result);
    } catch (error) {
      console.error('[TextToImage] Generation failed:', error);
      setGenerationError(error.message || String(error));
    } finally {
      setBusy(false);
    }
  };

  const clearImage = () => {
    setImage(null);
    setGenerationError(null);
  };

  const canGenerate =
    generator.isReady &&
    typeof generator.generate === 'function' &&
    prompt.trim().length > 0 &&
    !busy &&
    !modelError;

  const progress = Math.min(
    100,
    Math.max(0, generator.downloadProgress || 0)
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Text to Image</Text>

      <Text style={styles.subtitle}>
        Generate images from text using ExecuTorch AI.
      </Text>

      {/* Model status */}
      <View style={styles.statusCard}>
        <View style={styles.statusHeader}>
          <Text style={styles.sectionTitle}>AI Model Status</Text>

          <View
            style={[
              styles.statusBadge,
              generator.isReady
                ? styles.readyBadge
                : styles.loadingBadge,
            ]}
          >
            <Text style={styles.statusBadgeText}>
              {generator.isReady ? 'Ready' : 'Loading'}
            </Text>
          </View>
        </View>

        <Text style={styles.statusText}>
          {generator.isReady
            ? 'Model initialized successfully.'
            : progress < 100
              ? 'Downloading model files...'
              : 'Initializing model and tokenizer...'}
        </Text>

        {!generator.isReady && (
          <>
            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progress}%` },
                ]}
              />
            </View>

            <Text style={styles.progressText}>
              Download progress: {progress.toFixed(0)}%
            </Text>

            {progress === 100 && (
              <View style={styles.initializingRow}>
                <ActivityIndicator size="small" color="#16A34A" />
                <Text style={styles.initializingText}>
                  Preparing AI model...
                </Text>
              </View>
            )}
          </>
        )}
      </View>

      {/* Model error */}
      {modelError && (
        <View style={styles.errorCard}>
          <Text style={styles.errorTitle}>Model Initialization Error</Text>
          <Text style={styles.errorText}>{modelError}</Text>
        </View>
      )}

      {/* Prompt */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Describe your image</Text>

        <TextInput
          style={styles.input}
          placeholder="Describe the image you want to create..."
          placeholderTextColor="#999"
          multiline
          value={prompt}
          onChangeText={setPrompt}
          editable={!busy}
        />

        <Text style={styles.characterCount}>
          {prompt.length} characters
        </Text>
      </View>

      {/* Example prompts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Try these prompts</Text>

        {[
          'A cute golden retriever puppy sitting in a garden',
          'A futuristic city at night with neon lights',
          'A peaceful beach with palm trees and blue water',
          'A magical forest with glowing butterflies',
        ].map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.promptButton}
            onPress={() => setPrompt(item)}
            disabled={busy}
          >
            <Text style={styles.promptButtonText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Generate button */}
      <TouchableOpacity
        style={[
          styles.generateButton,
          !canGenerate && styles.disabledButton,
        ]}
        onPress={handleGenerate}
        disabled={!canGenerate}
      >
        {busy ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.generateButtonText}>
            {generator.isReady
              ? 'Generate Image'
              : 'Waiting for Model...'}
          </Text>
        )}
      </TouchableOpacity>

      {!generator.isReady && !modelError && (
        <Text style={styles.waitingText}>
          The Generate button will become available after model
          initialization completes.
        </Text>
      )}

      {/* Generation error */}
      {generationError && (
        <View style={styles.errorCard}>
          <Text style={styles.errorTitle}>Generation Error</Text>
          <Text style={styles.errorText}>{generationError}</Text>
        </View>
      )}

      {/* Generated image */}
      {image && (
        <View style={styles.imageSection}>
          <Text style={styles.sectionTitle}>Generated Image</Text>

          <View style={styles.imageContainer}>
            <Canvas style={styles.canvas}>
              <SkiaImage
                image={image}
                x={0}
                y={0}
                width={320}
                height={320}
                fit="contain"
              />
            </Canvas>
          </View>

          <TouchableOpacity
            style={styles.clearButton}
            onPress={clearImage}
          >
            <Text style={styles.clearButtonText}>Clear Image</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#171717',
    marginTop: 15,
  },

  subtitle: {
    fontSize: 14,
    color: '#737373',
    marginTop: 7,
    marginBottom: 22,
  },

  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#171717',
    marginBottom: 12,
  },

  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  readyBadge: {
    backgroundColor: '#DCFCE7',
  },

  loadingBadge: {
    backgroundColor: '#FEF3C7',
  },

  statusBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#333333',
  },

  statusText: {
    fontSize: 13,
    color: '#525252',
    marginTop: 8,
  },

  progressBackground: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 16,
  },

  progressFill: {
    height: 8,
    backgroundColor: '#16A34A',
    borderRadius: 10,
  },

  progressText: {
    fontSize: 12,
    color: '#737373',
    marginTop: 8,
  },

  initializingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    gap: 9,
  },

  initializingText: {
    fontSize: 13,
    color: '#16A34A',
    fontWeight: '600',
  },

  section: {
    marginBottom: 22,
  },

  input: {
    minHeight: 120,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D4D4D4',
    padding: 14,
    fontSize: 15,
    color: '#171717',
    textAlignVertical: 'top',
  },

  characterCount: {
    fontSize: 11,
    color: '#737373',
    textAlign: 'right',
    marginTop: 6,
  },

  promptButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },

  promptButtonText: {
    fontSize: 13,
    color: '#404040',
  },

  generateButton: {
    backgroundColor: '#15803D',
    borderRadius: 12,
    padding: 17,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 55,
  },

  disabledButton: {
    backgroundColor: '#A3A3A3',
  },

  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  waitingText: {
    fontSize: 12,
    color: '#737373',
    textAlign: 'center',
    marginTop: 12,
  },

  errorCard: {
    backgroundColor: '#FEE2E2',
    borderRadius: 10,
    padding: 14,
    marginBottom: 18,
  },

  errorTitle: {
    color: '#991B1B',
    fontWeight: '700',
    marginBottom: 6,
  },

  errorText: {
    color: '#7F1D1D',
    fontSize: 13,
  },

  imageSection: {
    marginTop: 28,
  },

  imageContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 10,
    alignItems: 'center',
  },

  canvas: {
    width: 320,
    height: 320,
  },

  clearButton: {
    backgroundColor: '#404040',
    borderRadius: 10,
    padding: 13,
    alignItems: 'center',
    marginTop: 12,
  },

  clearButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
