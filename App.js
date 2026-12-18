import * as React from "react"
import { NavigationContainer } from "@react-navigation/native"
import { createStackNavigator } from "@react-navigation/stack"

import Home from "./screens/Home"
import VisionCameraScreen from "./screens/VisionCameraScreen"
import NativeFaceDetectorScreen from "./screens/NativeFaceDetectorScreen"
import RandomActionChallengeScreen from "./screens/RandomActionChallengeScreen"
import ImageClassificationScreen from "./screens/ImageClassificationScreen"
import ObjectDetectionScreen from "./screens/ObjectDetectionScreen"
import PoseKeypointsScreen from "./screens/PoseKeypointsScreen"
import OpticalCharacterRecognitionScreen from "./screens/OpticalCharacterRecognitionScreen"
import SemanticSegmentationScreen from "./screens/SemanticSegmentationScreen"
import InstanceSegmentationScreen from "./screens/InstanceSegmentationScreen"
import StyleTransferScreen from "./screens/StyleTransferScreen"
import ImageEmbeddingsScreen from "./screens/ImageEmbeddingsScreen"
import TextToImageScreen from "./screens/TextToImageScreen"
import ImageInpaintingScreen from "./screens/ImageInpaintingScreen"
import CameraIntegrationScreen from "./screens/CameraIntegrationScreen"

// import Screen2 from "./screens/Screen2"
// import Screen3 from "./screens/Screen3"

const Stack = createStackNavigator()

const App = () => {
return (
<NavigationContainer>
<Stack.Navigator screenOptions={{ headerShown : false }}>

<Stack.Screen name="Home" component={Home} />

<Stack.Screen name="VisionCameraScreen" component={VisionCameraScreen} />
<Stack.Screen name="NativeFaceDetectorScreen" component={NativeFaceDetectorScreen} />
<Stack.Screen name="RandomActionChallengeScreen" component={RandomActionChallengeScreen} />
<Stack.Screen name="ImageClassificationScreen" component={ImageClassificationScreen} />
<Stack.Screen name="ObjectDetectionScreen" component={ObjectDetectionScreen} />
<Stack.Screen name="PoseKeypointsScreen" component={PoseKeypointsScreen} />
<Stack.Screen name="OpticalCharacterRecognitionScreen" component={OpticalCharacterRecognitionScreen} />
<Stack.Screen name="SemanticSegmentationScreen" component={SemanticSegmentationScreen} />
<Stack.Screen name="InstanceSegmentationScreen" component={InstanceSegmentationScreen} />
<Stack.Screen name="StyleTransferScreen" component={StyleTransferScreen} />
<Stack.Screen name="ImageEmbeddingsScreen" component={ImageEmbeddingsScreen} />
<Stack.Screen name="TextToImageScreen" component={TextToImageScreen} />
<Stack.Screen name="ImageInpaintingScreen" component={ImageInpaintingScreen} />
<Stack.Screen name="CameraIntegrationScreen" component={CameraIntegrationScreen} />
</Stack.Navigator>
</NavigationContainer>
)
}

export default App