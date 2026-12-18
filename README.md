# Navigation Screens – React Native, VisionCamera & ExecuTorch

## 📌 Project Overview

This repository contains a collection of independent React Native screens and practical projects developed using **React Native, Expo, VisionCamera, and ExecuTorch**.

The main objective of this project is to explore and implement camera-based functionalities, on-device machine learning, image processing, face detection, and computer vision capabilities in React Native applications.

The project includes multiple screens demonstrating different functionalities, such as camera integration, native face detection, random action challenges, image classification, optical character recognition, and image inpainting.

Each screen is maintained as a separate JavaScript file to make the implementation easier to understand, maintain, and reuse.

## 🚀 Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | React Native development and native project configuration |
| JavaScript | Application development |
| React Navigation | Screen navigation |
| VisionCamera | Camera access and image/video capture |
| React Native Nitro Modules | Native module integration |
| React Native Nitro Image | Native image processing support |
| React Native ExecuTorch | On-device machine learning |
| React Native Skia | Drawing and image rendering |
| React Native Reanimated | Animations and interactions |
| Expo Image Picker | Selecting images from the gallery |
| Expo Media Library | Accessing and saving media |
| React Native SVG | SVG rendering |
| React Native Vision Camera Face Detector | Face detection |
| Expo Image Manipulator | Image manipulation |
| React Native Blob Util | Binary data and file handling |

## 📂 Project Structure

```text
navigation_screens/
│
├── App.js
├── app.json
├── package.json
│
├── VisionCameraScreen.js
│
├── NativeFaceDetectorScreen.js
│
├── RandomActionChallengeScreen.js
│
├── ImageClassificationScreen.js
│
├── Optical Character Recognition Screen.js
│
├── ImageInpaintingScreen.js
│
├── CameraIntegrationScreen.js
│
├── assets/
│
├── models/
│
└── README.md
```

*Note: The models and assets directories are included when required by the respective implementations. The exact project structure may vary depending on the models and resources used.*

---

# 📱 Implemented Screens

## 1. Vision Camera Screen

**File:** `VisionCameraScreen.js`

This screen demonstrates camera integration using React Native VisionCamera.

VisionCamera provides native camera functionality and allows applications to capture photos and videos using the device camera.

**Key concepts:**
- Camera device selection.
- Camera permissions.
- Front and back camera integration.
- Photo capture.
- Video recording.
- Saving captured media to the device gallery.

**Dependencies:**

```bash
npm install react-native-vision-camera

npm install react-native-nitro-modules react-native-nitro-image

npx expo install expo-media-library
```

## 2. Native Face Detector Screen

**File:** `NativeFaceDetectorScreen.js`

This screen demonstrates real-time face detection using the native face detection functionality provided by the VisionCamera Face Detector library.

The application accesses the camera frames and processes them to identify faces and obtain facial information.

**Key concepts:**
- Real-time face detection.
- Face tracking.
- Face position and bounding box detection.
- Facial landmarks.
- Facial classification.
- Face detection using native processing.

**Dependencies:**

```bash
npm install react-native-vision-camera-face-detector
```

## 3. Random Action Challenge Screen

**File:** `RandomActionChallengeScreen.js`

This screen implements a random facial action challenge using real-time face detection.

The application displays different facial action instructions and checks whether the user performs the requested action successfully.

**Implemented challenges:**
- Turn left.
- Turn right.
- Blink.
- Smile.
- Head nod.

**Key concepts:**
- Real-time facial movement detection.
- Face tracking.
- Eye probability analysis.
- Head rotation detection.
- Facial expression detection.
- Threshold-based action validation.
- Frame-based action verification.
- Pause and resume functionality.
- Random action generation.

This screen demonstrates how facial information can be used to implement interactive camera-based challenges.

## 4. Image Classification Screen

**File:** `ImageClassificationScreen.js`

This screen demonstrates image classification using React Native ExecuTorch.

Users can select an image from their device gallery and process it using an on-device machine learning model.

ExecuTorch enables machine learning inference directly on the mobile device without requiring an external machine learning server.

**Key concepts:**
- Image selection from the gallery.
- Image preprocessing.
- Image resizing and manipulation.
- Machine learning model loading.
- On-device inference.
- Image classification.
- Prediction results.

**Dependencies:**

```bash
npx expo install expo-image-picker

npm install react-native-executorch

npm install expo-image-manipulator

npm install react-native-blob-util@1.2.0

npm install react-native-reanimated@4.7.1 @shopify/react-native-skia@2.14.0
```

## 5. Optical Character Recognition (OCR) Screen

**File:** `Optical Character Recognition Screen.js`

This screen demonstrates Optical Character Recognition using on-device machine learning capabilities.

OCR is used to identify and extract text from images.

The implementation explores how ExecuTorch can be used to perform machine learning inference for text recognition on mobile devices.

**Key concepts:**
- Image input.
- Image preprocessing.
- Text recognition.
- On-device machine learning inference.
- OCR model integration.
- Extracting text from images.

**Dependency verification:**

```bash
npm ls react-native-executorch
```

This command checks whether React Native ExecuTorch is installed in the project.

## 6. Image Inpainting Screen

**File:** `ImageInpaintingScreen.js`

This screen demonstrates image inpainting using machine learning and image processing techniques.

Image inpainting is the process of reconstructing missing or selected portions of an image based on the surrounding image information.

The screen allows users to select an image and mark the areas that need to be reconstructed.

**Key concepts:**
- Image selection.
- Image rendering.
- Drawing and masking.
- Brush-based selection.
- Mask generation.
- Image preprocessing.
- Machine learning-based image reconstruction.
- Displaying the processed image.

**Dependencies:**

```bash
npx expo install react-native-svg

npx expo install expo-image-picker

npx expo install react-native-worklets
```

## 7. Camera Integration Screen

**File:** `CameraIntegrationScreen.js`

This screen demonstrates the integration of VisionCamera and ExecuTorch for camera-based machine learning applications.

It explores the integration of native camera functionality with on-device machine learning capabilities.

**Key concepts:**
- Real-time camera integration.
- Camera frame processing.
- Native module integration.
- ExecuTorch model integration.
- VisionCamera Resizer integration.
- React Native Worklets.
- Nitro Modules.
- On-device machine learning workflows.

**Dependencies:**

```bash
npm install react-native-executorch

npm install react-native-vision-camera

npm install react-native-vision-camera-resizer

npm install react-native-vision-camera-worklets

npm install react-native-worklets

npm install react-native-nitro-modules

npm install react-native-nitro-image
```

---

# ⚙️ Project Setup and Installation

## Step 1: Create a New Expo Project

Create a new Expo project using the following command:

```bash
npx create-expo-app@latest navigation_screens --template
```

Navigate to the project directory:

```bash
cd navigation_screens
```

## Step 2: Install Camera Dependencies

Install VisionCamera and Nitro Modules:

```bash
npm install react-native-vision-camera

npm install react-native-nitro-modules react-native-nitro-image
```

## Step 3: Install Navigation Dependencies

Install the required navigation libraries:

```bash
npx expo install react-native-screens react-native-safe-area-context react-native-gesture-handler

npm install @react-navigation/native

npm install @react-navigation/stack
```

These libraries provide navigation between the different screens of the application.

## Step 4: Configure app.json

Update the `app.json` file with the required native permissions.

Example configuration:

```json
{
  "expo": {
    "name": "navigation_screens",
    "slug": "navigation_screens",
    "newArchEnabled": true,
    "android": {
      "permissions": [
        "android.permission.CAMERA",
        "android.permission.RECORD_AUDIO"
      ]
    },
    "ios": {
      "infoPlist": {
        "NSCameraUsageDescription": "$(PRODUCT_NAME) needs access to your Camera to capture photos and videos.",
        "NSMicrophoneUsageDescription": "$(PRODUCT_NAME) needs access to your Microphone to record audio for video recordings."
      }
    }
  }
}
```

**Permission descriptions:**

- `CAMERA`: Allows the application to access the device camera.
- `RECORD_AUDIO`: Allows the application to record audio while capturing videos.
- `NSCameraUsageDescription`: Provides the camera permission description on iOS.
- `NSMicrophoneUsageDescription`: Provides the microphone permission description on iOS.

Additional permissions may be required depending on the screen functionality.

## Step 5: Configure Native Android and iOS Projects

Generate the native Android and iOS project files using:

```bash
npx expo prebuild
```

This command generates the native project directories and applies the required native configurations.

## Step 6: Run the Android Application

Build and run the application on an Android device or emulator:

```bash
npx expo run:android
```

This command builds the native Android application and installs it on the connected device or emulator.

---

# 🧭 React Navigation Setup

React Navigation is used to navigate between the different screens.

The main application can be configured using a Stack Navigator.

Example `App.js`:

```javascript
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import VisionCameraScreen from './VisionCameraScreen';
import NativeFaceDetectorScreen from './NativeFaceDetectorScreen';
import RandomActionChallengeScreen from './RandomActionChallengeScreen';
import ImageClassificationScreen from './ImageClassificationScreen';
import ImageInpaintingScreen from './ImageInpaintingScreen';
import CameraIntegrationScreen from './CameraIntegrationScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="VisionCamera">
        <Stack.Screen
          name="VisionCamera"
          component={VisionCameraScreen}
        />

        <Stack.Screen
          name="FaceDetector"
          component={NativeFaceDetectorScreen}
        />

        <Stack.Screen
          name="RandomActionChallenge"
          component={RandomActionChallengeScreen}
        />

        <Stack.Screen
          name="ImageClassification"
          component={ImageClassificationScreen}
        />

        <Stack.Screen
          name="ImageInpainting"
          component={ImageInpaintingScreen}
        />

        <Stack.Screen
          name="CameraIntegration"
          component={CameraIntegrationScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

*Note: Add the OCR screen to the navigator as well, using its actual filename and exported component name. This example assumes each screen exports a default React component.*

---

# 🔧 Important Development Notes

### 1. Expo Go Compatibility

VisionCamera, Nitro Modules, and ExecuTorch depend on native functionality.

Therefore, these implementations require a custom native development build rather than the standard Expo Go application.

### 2. New Architecture

Some of the native libraries used in this project require React Native's New Architecture.

Enable it in `app.json`:

```json
{
  "expo": {
    "newArchEnabled": true
  }
}
```

### 3. Native Dependency Changes

Whenever native dependencies or native configuration files are changed, rebuild the application.

```bash
npx expo prebuild

npx expo run:android
```

For a clean native regeneration when necessary:

```bash
npx expo prebuild --clean

npx expo run:android
```

**Important:** The clean prebuild command regenerates native project directories. Back up any manual changes made directly inside the Android or iOS native folders before using it.

### 4. Machine Learning Models

ExecuTorch requires compatible machine learning models for inference.

Ensure that:
- The model is compatible with the installed ExecuTorch version.
- Model files are available at the paths expected by the implementation.
- Input image dimensions and formats match the model requirements.
- The required inference backend is supported by the device.
- Model loading and inference are tested on the target Android device.

### 5. Device Permissions

Camera-based screens require camera permissions to be granted before accessing the camera.

Depending on the implementation, additional permissions may be necessary for:
- Microphone access.
- Gallery access.
- Saving captured images and videos.

---

# 🎯 Learning Objectives

Through these implementations, the project explores the following concepts:

1. Building mobile applications using React Native and Expo.
2. Integrating native camera functionality using VisionCamera.
3. Understanding native modules and Nitro Modules.
4. Implementing real-time face detection.
5. Performing facial movement and expression analysis.
6. Developing interactive facial action challenges.
7. Integrating machine learning models using ExecuTorch.
8. Performing on-device image classification.
9. Understanding Optical Character Recognition.
10. Implementing image masking and inpainting.
11. Processing camera frames for machine learning applications.
12. Working with Android native builds and Expo prebuild.

---

# 📌 Future Enhancements

- Add more machine learning models.
- Explore additional image processing techniques.
- Improve real-time camera frame processing.
- Implement additional facial gesture challenges.
- Explore object detection and pose estimation.
- Optimize model inference performance.
- Improve application UI and user experience.

---

# 👩‍💻 Author

**V. Davya Poojitha**

B.Tech – Information Technology

**GitHub:** [Davya25](https://github.com/Davya25)

---

## 📄 License

This project is intended for learning, experimentation, and educational purposes. Refer to the individual dependencies and model licenses for their respective usage terms.
