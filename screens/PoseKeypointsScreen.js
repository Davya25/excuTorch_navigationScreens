import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Dimensions,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import {
  models,
  useKeypointDetector,
} from 'react-native-executorch';

import { useImage } from '@shopify/react-native-skia';

const SCREEN_WIDTH = Dimensions.get('window').width;
const IMAGE_WIDTH = SCREEN_WIDTH - 40;

// COCO body skeleton connections
const SKELETON_CONNECTIONS = [
  ['nose', 'leftEye'],
  ['nose', 'rightEye'],
  ['leftEye', 'leftEar'],
  ['rightEye', 'rightEar'],

  ['leftShoulder', 'rightShoulder'],

  ['leftShoulder', 'leftElbow'],
  ['leftElbow', 'leftWrist'],

  ['rightShoulder', 'rightElbow'],
  ['rightElbow', 'rightWrist'],

  ['leftShoulder', 'leftHip'],
  ['rightShoulder', 'rightHip'],

  ['leftHip', 'rightHip'],

  ['leftHip', 'leftKnee'],
  ['leftKnee', 'leftAnkle'],

  ['rightHip', 'rightKnee'],
  ['rightKnee', 'rightAnkle'],
];

export default function PoseKeypointsScreen() {

  const detector = useKeypointDetector(
  models.keypointDetection.YOLO26_POSE.SIZE_384.XNNPACK_INT8
);

  const [imageUri, setImageUri] = useState(null);
  const [poses, setPoses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Decode selected image
  const skiaImage = useImage(imageUri);

  const imageWidth = skiaImage ? skiaImage.width() : 1;
  const imageHeight = skiaImage ? skiaImage.height() : 1;

  const displayHeight =
    IMAGE_WIDTH * (imageHeight / imageWidth);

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
        setPoses([]);
        setErrorMessage('');
      }

    } catch (error) {
      setErrorMessage(
        error.message || 'Unable to select image'
      );
    }
  };

  // Detect human body keypoints
  const detectPose = async () => {

    if (
      !imageUri ||
      !skiaImage ||
      !detector.isReady ||
      !detector.detectKeypoints
    ) {
      setErrorMessage(
        'Please wait until the image and AI model are ready.'
      );
      return;
    }

    try {
      setLoading(true);
      setErrorMessage('');
      setPoses([]);

      // Read image pixels
      const pixels = skiaImage.readPixels();

      if (!(pixels instanceof Uint8Array)) {
        throw new Error('Unable to read image pixels.');
      }

      // Create ExecuTorch ImageBuffer
      const imageBuffer = {
        data: pixels,
        width: imageWidth,
        height: imageHeight,
        format: 'rgba',
        layout: 'hwc',
      };

      // Run pose estimation
      const detections = await detector.detectKeypoints(
        imageBuffer,
        {
          confidenceThreshold: 0.25,
          iouThreshold: 0.7,
        }
      );

      setPoses(detections || []);

      if (!detections || detections.length === 0) {
        setErrorMessage(
          'No human pose detected. Try another image.'
        );
      }

    } catch (error) {
      setErrorMessage(
        error.message || 'Pose detection failed'
      );
    } finally {
      setLoading(false);
    }
  };

  // Convert original image coordinates to screen coordinates
  const getScreenPoint = (point) => ({
    x: (point.x / imageWidth) * IMAGE_WIDTH,
    y: (point.y / imageHeight) * displayHeight,
  });

  // Draw connecting skeleton lines
  const renderSkeletonLines = (landmarks) => {

    return SKELETON_CONNECTIONS.map(([start, end], index) => {

      const point1 = landmarks[start];
      const point2 = landmarks[end];

      if (
        !point1 ||
        !point2 ||
        point1.confidence < 0.25 ||
        point2.confidence < 0.25
      ) {
        return null;
      }

      const p1 = getScreenPoint(point1);
      const p2 = getScreenPoint(point2);

      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;

      const length = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx);

      return (
        <View
          key={`line-${index}`}
          style={[
            styles.skeletonLine,
            {
              left: (p1.x + p2.x) / 2 - length / 2,
              top: (p1.y + p2.y) / 2 - 1.5,
              width: length,
              transform: [{ rotate: `${angle}rad` }],
            },
          ]}
        />
      );
    });
  };

  // Draw keypoint circles
  const renderLandmarks = (landmarks) => {

    return Object.entries(landmarks).map(([name, point]) => {

      if (!point || point.confidence < 0.25) {
        return null;
      }

      const position = getScreenPoint(point);

      return (
        <View
          key={name}
          style={[
            styles.keypoint,
            {
              left: position.x - 5,
              top: position.y - 5,
            },
          ]}
        />
      );
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        Pose & Keypoints Detection
      </Text>

      <Text style={styles.subtitle}>
        Powered by React Native ExecuTorch AI
      </Text>

      {/* Model Status */}
      <View style={styles.modelBox}>

        {detector.isReady ? (
          <Text style={styles.ready}>
            AI Pose Model Ready
          </Text>
        ) : (
          <>
            <ActivityIndicator
              size="large"
              color="#2563EB"
            />

            <Text style={styles.modelText}>
              Loading Pose Detection Model...
            </Text>

            <Text style={styles.progress}>
              {Math.round(detector.downloadProgress || 0)}%
            </Text>
          </>
        )}

        {detector.error && (
          <Text style={styles.error}>
            {detector.error.message}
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

      {/* Image and Pose Overlay */}
      {imageUri && (

        <>
          {skiaImage ? (

            <View
              style={[
                styles.imageContainer,
                {
                  width: IMAGE_WIDTH,
                  height: displayHeight,
                },
              ]}
            >

              <Image
                source={{ uri: imageUri }}
                style={styles.image}
                resizeMode="stretch"
              />

              {/* Draw skeleton for every detected person */}
              {poses.map((pose, index) => (
                <View
                  key={`pose-${index}`}
                  style={StyleSheet.absoluteFill}
                  pointerEvents="none"
                >

                  {renderSkeletonLines(pose.landmarks)}

                  {renderLandmarks(pose.landmarks)}

                </View>
              ))}

            </View>

          ) : (

            <Text style={styles.modelText}>
              Preparing image...
            </Text>

          )}

          {/* Detect Button */}
          <TouchableOpacity
            style={[
              styles.detectButton,
              (!detector.isReady || !skiaImage || loading) &&
                styles.disabledButton,
            ]}
            onPress={detectPose}
            disabled={
              !detector.isReady || !skiaImage || loading
            }
          >
            <Text style={styles.buttonText}>
              Detect Pose & Keypoints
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
            Detecting Body Keypoints...
          </Text>

        </View>
      )}

      {/* Error */}
      {errorMessage !== '' && (
        <Text style={styles.error}>
          {errorMessage}
        </Text>
      )}

      {/* Results */}
      {poses.length > 0 && (

        <View style={styles.resultBox}>

          <Text style={styles.resultTitle}>
            Pose Detection Results
          </Text>

          <Text style={styles.summary}>
            Detected Persons: {poses.length}
          </Text>

          {poses.map((pose, index) => {

            const visibleLandmarks = Object.entries(
              pose.landmarks
            ).filter(
              ([name, point]) =>
                point && point.confidence >= 0.25
            );

            return (

              <View
                key={`result-${index}`}
                style={styles.personBox}
              >

                <Text style={styles.personTitle}>
                  Person {index + 1}
                </Text>

                <Text style={styles.confidence}>
                  Detection Confidence: {
                    (pose.confidence * 100).toFixed(2)
                  }%
                </Text>

                <Text style={styles.sectionTitle}>
                  Detected Body Keypoints:
                </Text>

                {visibleLandmarks.map(([name, point]) => (

                  <View
                    key={name}
                    style={styles.landmarkRow}
                  >

                    <Text style={styles.landmarkName}>
                      {name.replace(/([A-Z])/g, ' $1')}
                    </Text>

                    <Text style={styles.landmarkConfidence}>
                      {(point.confidence * 100).toFixed(1)}%
                    </Text>

                  </View>

                ))}

              </View>

            );
          })}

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

  detectButton: {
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

  imageContainer: {
    marginTop: 20,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  skeletonLine: {
    position: 'absolute',
    height: 3,
    backgroundColor: '#22C55E',
  },

  keypoint: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#EF4444',
    borderWidth: 1,
    borderColor: '#FFFFFF',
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15,
  },

  summary: {
    fontSize: 16,
    color: '#16A34A',
    fontWeight: 'bold',
    marginBottom: 15,
  },

  personBox: {
    padding: 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    marginBottom: 15,
  },

  personTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  confidence: {
    color: '#2563EB',
    fontSize: 14,
    marginTop: 7,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#334155',
    marginTop: 15,
    marginBottom: 10,
  },

  landmarkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },

  landmarkName: {
    fontSize: 14,
    color: '#334155',
    textTransform: 'capitalize',
  },

  landmarkConfidence: {
    fontSize: 14,
    color: '#2563EB',
  },

  error: {
    color: '#DC2626',
    marginTop: 15,
    textAlign: 'center',
  },

});