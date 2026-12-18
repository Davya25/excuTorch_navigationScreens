
// import React, { useState } from 'react';
// import { File } from 'expo-file-system';
// import { fetch } from 'expo/fetch';

// import {
//   View,
//   Text,
//   Button,
//   Image,
//   StyleSheet,
//   ActivityIndicator,
//   TextInput,
//   ScrollView,
//   Alert,
// } from 'react-native';

// import {
//   Camera,
//   useCameraDevice,
//   useCameraPermission,
//   usePhotoOutput,
// } from 'react-native-vision-camera';

// import * as MediaLibrary from 'expo-media-library';

// export default function VisionCameraScreen() {

//   const [cameraPosition, setCameraPosition] = useState('back');

//   const device = useCameraDevice(cameraPosition);

//   const switchCamera = () => {
//     setCameraPosition(current =>
//       current === 'back' ? 'front' : 'back'
//     );
//   };

//   const {
//     hasPermission,
//     requestPermission,
//   } = useCameraPermission();

//   const photoOutput = usePhotoOutput();

//   const [photoUri, setPhotoUri] = useState(null);
//   const [galleryUri, setGalleryUri] = useState(null);

//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState('');

//   const [customName, setCustomName] = useState('my_photo');

//   // Replace this with your laptop's current reachable IP.
//   const SERVER_URL =
//   'http://enter-ipv4-address/camera-api/upload.php';


//   // 1. Capture photo.
//   const capturePhoto = async () => {
//     try {
//       setLoading(true);
//       setMessage('');

//       const { filePath } =
//         await photoOutput.capturePhotoToFile({}, {});

//       const uri = `file://${filePath}`;

//       setPhotoUri(uri);
//       setGalleryUri(null);

//       console.log('Captured image path:', filePath);
//       console.log('Captured image URI:', uri);

//       setMessage('Photo captured successfully!');

//     } catch (error) {
//       console.log('Capture error:', error);
//       setMessage(error.message);

//     } finally {
//       setLoading(false);
//     }
//   };


//   // 2. Save photo to Android Gallery.
//   const saveToGallery = async () => {
//     try {
//       if (!photoUri) {
//         setMessage('Capture a photo first.');
//         return;
//       }

//       setLoading(true);

//       const permission =
//         await MediaLibrary.requestPermissionsAsync(
//           true,
//           ['photo']
//         );

//       if (!permission.granted) {
//         setMessage('Gallery permission denied.');
//         return;
//       }

//       const asset = await MediaLibrary.Asset.create(photoUri);

//       const assetInfo = await asset.getInfo();

//       setGalleryUri(assetInfo.uri);

//       console.log('Gallery asset ID:', asset.id);
//       console.log('Gallery image URI:', assetInfo.uri);

//       setMessage('Photo saved to gallery!');

//     } catch (error) {
//       console.log('Gallery error:', error);
//       setMessage(error.message);

//     } finally {
//       setLoading(false);
//     }
//   };

//   const uploadPhoto = async () => {
//   try {
//     if (!photoUri) {
//       Alert.alert('Error', 'Capture a photo first.');
//       return;
//     }

//     setLoading(true);

//     const safeName = customName.trim() || 'photo';

//     // Convert the local photo URI into an actual File object.
//     const imageFile = new File(photoUri);

//     const formData = new FormData();

//     // Attach the File object, not the old { uri, name, type } object.
//     formData.append('image', imageFile, `${safeName}.jpg`);

//     // Send the custom filename separately for PHP.
//     formData.append('filename', safeName);

//     const SERVER_URL =
//       'http://enter-ipv4-address/camera-api/upload.php';

//     const response = await fetch(SERVER_URL, {
//       method: 'POST',
//       body: formData,
//     });

//     const result = await response.json();

//     if (!response.ok || !result.success) {
//       throw new Error(result.message || 'Upload failed');
//     }

//     console.log('UPLOAD SUCCESS:', result);
//     console.log('SERVER FILE NAME:', result.file_name);
//     console.log('SERVER IMAGE URL:', result.image_url);

//     Alert.alert('Success', 'Image uploaded successfully!');

//   } catch (error) {
//     console.log('UPLOAD ERROR:', error);
//     Alert.alert('Upload Failed', error.message);
//   } finally {
//     setLoading(false);
//   }
// };


//   return (
//     <ScrollView contentContainerStyle={styles.container}>

//       <Text style={styles.title}>
//         VisionCamera v5
//       </Text>

//       {!hasPermission ? (

//         <Button
//           title="Grant Camera Permission"
//           onPress={requestPermission}
//         />

//       ) : !device ? (

//         <Text>Camera device not found.</Text>

//       ) : (

//         <>
//           <Camera
//             style={styles.camera}
//             device={device}
//             outputs={[photoOutput]}
//             isActive={true}
//           />

//           <Button
//             title={
//               cameraPosition === 'back'
//                 ? 'Switch to Front Camera'
//                 : 'Switch to Back Camera'
//             }
//             onPress={switchCamera}
//           />

//           <Button
//             title="Capture Photo"
//             onPress={capturePhoto}
//             disabled={loading}
//           />
//         </>

//       )}

//       {loading && (
//         <ActivityIndicator size="large" />
//       )}

//       {photoUri && (
//         <>
//           <Text style={styles.heading}>
//             Captured Photo
//           </Text>

//           <Image
//             source={{ uri: photoUri }}
//             style={styles.preview}
//           />

//           <Text selectable>
//             Temporary URI: {photoUri}
//           </Text>

//           <Button
//             title="Save to Gallery"
//             onPress={saveToGallery}
//             disabled={loading}
//           />

//           <Text style={styles.heading}>
//             Custom Image Name
//           </Text>

//           <TextInput
//             style={styles.input}
//             value={customName}
//             onChangeText={setCustomName}
//             placeholder="Enter image name"
//             editable={!loading}
//           />

//           <Button
//             title="Upload to Server"
//             onPress={uploadPhoto}
//             disabled={loading}
//           />
//         </>
//       )}

//       {galleryUri && (
//         <>
//           <Text style={styles.heading}>
//             Gallery Photo URI
//           </Text>

//           <Text selectable>
//             {galleryUri}
//           </Text>
//         </>
//       )}

//       <Text style={styles.message}>
//         {message}
//       </Text>

//     </ScrollView>
//   );
// }


// const styles = StyleSheet.create({

//   container: {
//     padding: 20,
//     gap: 15,
//   },

//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },

//   camera: {
//     width: '100%',
//     height: 350,
//   },

//   preview: {
//     width: '100%',
//     height: 250,
//     resizeMode: 'contain',
//   },

//   heading: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },

//   input: {
//     borderWidth: 1,
//     borderColor: '#888',
//     borderRadius: 8,
//     padding: 12,
//     fontSize: 16,
//   },

//   message: {
//     fontSize: 16,
//     color: 'green',
//   },

// });
import React, { useState } from 'react';
import { File } from 'expo-file-system';
import { fetch } from 'expo/fetch';

import {
  View,
  Text,
  Button,
  Image,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';

import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  usePhotoOutput,
} from 'react-native-vision-camera';

import * as MediaLibrary from 'expo-media-library';

export default function VisionCameraScreen() {

  const [cameraPosition, setCameraPosition] = useState('back');

  const device = useCameraDevice(cameraPosition);

  const switchCamera = () => {
    setCameraPosition(current =>
      current === 'back' ? 'front' : 'back'
    );
  };

  const {
    hasPermission,
    requestPermission,
  } = useCameraPermission();

  const photoOutput = usePhotoOutput();

  const [photoUri, setPhotoUri] = useState(null);
  const [galleryUri, setGalleryUri] = useState(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const [customName, setCustomName] = useState('my_photo');

  // Replace this with your laptop's current reachable IP.
  const SERVER_URL = 'http://enter-ipv4-address/camera-api/upload.php';


  // 1. Capture photo.
  const capturePhoto = async () => {
    try {
      setLoading(true);
      setMessage('');

      const { filePath } =
        await photoOutput.capturePhotoToFile({}, {});

      const uri = `file://${filePath}`;

      setPhotoUri(uri);
      setGalleryUri(null);

      console.log('Captured image path:', filePath);
      console.log('Captured image URI:', uri);

      setMessage('Photo captured successfully!');

    } catch (error) {
      console.log('Capture error:', error);
      setMessage(error.message);

    } finally {
      setLoading(false);
    }
  };


  // 2. Save photo to Android Gallery.
  const saveToGallery = async () => {
    try {
      if (!photoUri) {
        setMessage('Capture a photo first.');
        return;
      }

      setLoading(true);

      const permission =
        await MediaLibrary.requestPermissionsAsync(
          true,
          ['photo']
        );

      if (!permission.granted) {
        setMessage('Gallery permission denied.');
        return;
      }

      const asset = await MediaLibrary.Asset.create(photoUri);

      const assetInfo = await asset.getInfo();

      setGalleryUri(assetInfo.uri);

      console.log('Gallery asset ID:', asset.id);
      console.log('Gallery image URI:', assetInfo.uri);

      setMessage('Photo saved to gallery!');

    } catch (error) {
      console.log('Gallery error:', error);
      setMessage(error.message);

    } finally {
      setLoading(false);
    }
  };


const uploadPhoto = async () => {
  try {
    if (!photoUri) {
      Alert.alert('Error', 'Capture a photo first.');
      return;
    }

    setLoading(true);

    const safeName = customName.trim() || 'photo';

    // Use the original VisionCamera photo URI.
    const imageFile = new File(photoUri);

    const formData = new FormData();

    // IMPORTANT: PHP expects the field name "photo".
    formData.append(
      'photo',
      imageFile,
      `${safeName}.jpg`
    );

    // Send custom filename separately.
    formData.append('filename', safeName);

    console.log('Uploading image:', photoUri);
    console.log('Custom filename:', safeName);
    console.log('Server URL:', SERVER_URL);

    const response = await fetch(SERVER_URL, {
      method: 'POST',
      body: formData,
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Upload failed');
    }

    console.log('UPLOAD SUCCESS:', result);
    console.log('SERVER FILE NAME:', result.file_name);
    console.log('SERVER IMAGE URL:', result.image_url);

    Alert.alert(
      'Success',
      'Image uploaded successfully!'
    );

  } catch (error) {
    console.log('UPLOAD ERROR:', error);

    Alert.alert(
      'Upload Failed',
      error.message
    );

  } finally {
    setLoading(false);
  }
};

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        VisionCamera v5
      </Text>

      {!hasPermission ? (

        <Button
          title="Grant Camera Permission"
          onPress={requestPermission}
        />

      ) : !device ? (

        <Text>Camera device not found.</Text>

      ) : (

        <>
          <Camera
            style={styles.camera}
            device={device}
            outputs={[photoOutput]}
            isActive={true}
          />

          <Button
            title={
              cameraPosition === 'back'
                ? 'Switch to Front Camera'
                : 'Switch to Back Camera'
            }
            onPress={switchCamera}
          />

          <Button
            title="Capture Photo"
            onPress={capturePhoto}
            disabled={loading}
          />
        </>

      )}

      {loading && (
        <ActivityIndicator size="large" />
      )}

      {photoUri && (
        <>
          <Text style={styles.heading}>
            Captured Photo
          </Text>

          <Image
            source={{ uri: photoUri }}
            style={styles.preview}
          />

          <Text selectable>
            Temporary URI: {photoUri}
          </Text>

          <Button
            title="Save to Gallery"
            onPress={saveToGallery}
            disabled={loading}
          />

          <Text style={styles.heading}>
            Custom Image Name
          </Text>

          <TextInput
            style={styles.input}
            value={customName}
            onChangeText={setCustomName}
            placeholder="Enter image name"
            editable={!loading}
          />

          <Button
            title="Upload to Server"
            onPress={uploadPhoto}
            disabled={loading}
          />
        </>
      )}

      {galleryUri && (
        <>
          <Text style={styles.heading}>
            Gallery Photo URI
          </Text>

          <Text selectable>
            {galleryUri}
          </Text>
        </>
      )}

      <Text style={styles.message}>
        {message}
      </Text>

    </ScrollView>
  );
}


const styles = StyleSheet.create({

  container: {
    padding: 20,
    gap: 15,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  camera: {
    width: '100%',
    height: 350,
  },

  preview: {
    width: '100%',
    height: 250,
    resizeMode: 'contain',
  },

  heading: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  input: {
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },

  message: {
    fontSize: 16,
    color: 'green',
  },

});