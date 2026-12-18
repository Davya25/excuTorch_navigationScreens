
import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

const Home = (props) => {
  const navigation = useNavigation();

  const GotoVisionCameraScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("VisionCameraScreen");
  };

  const ImageClassificationScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("ImageClassificationScreen");
  };

  const ObjectDetectionScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("ObjectDetectionScreen");
  };

  const RandomActionChallengeScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("RandomActionChallengeScreen");
  };

  const GotoNativeFaceDetectorScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("NativeFaceDetectorScreen");
  };

  const PoseKeypointsScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("PoseKeypointsScreen");
  };

  const OpticalCharacterRecognitionScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("OpticalCharacterRecognitionScreen");
  };

    const SemanticSegmentationScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("SemanticSegmentationScreen");
  };

    const InstanceSegmentationScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("InstanceSegmentationScreen");
  };

  const StyleTransferScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("StyleTransferScreen");
  };
  const ImageEmbeddingsScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("ImageEmbeddingsScreen");
  };

  const TextToImageScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("TextToImageScreen");
  };

    const ImageInpaintingScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("ImageInpaintingScreen");
  };

    const CameraIntegrationScreen = () => {
    console.log("Button Clicked");
    navigation.navigate("CameraIntegrationScreen");
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Home Page</Text>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >

        <View style={styles.outerbutton}>

          <TouchableOpacity
            onPress={GotoVisionCameraScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              VisionCameraScreen
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={GotoNativeFaceDetectorScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              NativeFaceDetectorScreen
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={RandomActionChallengeScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              RandomActionChallengeScreen
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={ImageClassificationScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              ImageClassificationScreen
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={ObjectDetectionScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              ObjectDetectionScreen
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={PoseKeypointsScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              PoseKeypointsScreen
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={OpticalCharacterRecognitionScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              OpticalCharacterRecognitionScreen
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={SemanticSegmentationScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              SemanticSegmentationScreen
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={InstanceSegmentationScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              InstanceSegmentationScreen
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={StyleTransferScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              StyleTransferScreen
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={ImageEmbeddingsScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              ImageEmbeddingsScreen
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={TextToImageScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              TextToImageScreen
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={ImageInpaintingScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              ImageInpaintingScreen
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={CameraIntegrationScreen}
            style={styles.innerbutton}
          >
            <Text style={styles.innerbuttontext}>
              CameraIntegrationScreen
            </Text>
          </TouchableOpacity>

        </View>

        

      </ScrollView>

    </View>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingTop: 25,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#102C57',
    textAlign: 'center',
    marginBottom: 20,
  },

  scrollView: {
    flex: 1,
    width: '100%',
  },

  scrollContent: {
    paddingHorizontal: 12,
    paddingBottom: 30,
  },

  outerbutton: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    width: '100%',
  },

  innerbutton: {
    width: '48%',
    minHeight: 100,
    paddingHorizontal: 10,
    paddingVertical: 15,
    marginBottom: 12,
    backgroundColor: '#102C57',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  innerbuttontext: {
    color: '#E0AF6C',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },

});

export default Home;
