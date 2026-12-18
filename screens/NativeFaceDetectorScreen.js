
// import React, { useEffect, useRef } from 'react';

// import {
//   View,
//   Text,
//   StyleSheet,
// } from 'react-native';

// import {
//   Camera,
//   useCameraDevice,
//   useCameraPermission,
// } from 'react-native-vision-camera';

// import {
//   useFaceDetectorOutput,
// } from 'react-native-vision-camera-face-detector';

// export default function NativeFaceDetectorScreen() {

//   // 1. Select front camera
//   const device = useCameraDevice('front');

//   // 2. Camera permission
//   const { hasPermission, requestPermission } =
//     useCameraPermission();

//   // 3. Store previous face position
//   const previousCenter = useRef(null);

//   // 4. Prevent excessive console logs
//   const lastLogTime = useRef(0);

//   useEffect(() => {
//     if (!hasPermission) {
//       requestPermission();
//     }
//   }, [hasPermission, requestPermission]);

//   // 5. Face detection callback
//   const handleFacesDetected = (faces) => {

//     const currentTime = Date.now();

//     // Log at most once every 300 milliseconds
//     if (currentTime - lastLogTime.current < 300) {
//       return;
//     }

//     lastLogTime.current = currentTime;

//     // No face detected
//     if (faces.length === 0) {

//       previousCenter.current = null;

//       console.log('NO FACE DETECTED');

//       return;
//     }

//     // Get first detected face
//     const face = faces[0];

//     // Bounding box
//     const { x, y, width, height } = face.bounds;

//     // Calculate face center
//     const centerX = x + width / 2;
//     const centerY = y + height / 2;

//     console.log('----------------------------');
//     console.log('FACE DETECTED');
//     console.log('Number of faces:', faces.length);

//     console.log('FACE POSITION:', {
//       x: Math.round(x),
//       y: Math.round(y),
//       width: Math.round(width),
//       height: Math.round(height),
//     });

//     console.log('FACE CENTER:', {
//       x: Math.round(centerX),
//       y: Math.round(centerY),
//     });

//     // Face tracking ID
//     console.log('TRACKING ID:', face.trackingId);

//     // Head rotation angles
//     console.log('HEAD ROTATION:', {
//       yaw: face.yawAngle,
//       pitch: face.pitchAngle,
//       roll: face.rollAngle,
//     });

//     // Facial expressions
//     console.log('FACE EXPRESSIONS:', {
//       smiling: face.smilingProbability,
//       leftEyeOpen: face.leftEyeOpenProbability,
//       rightEyeOpen: face.rightEyeOpenProbability,
//     });

//     // 6. Detect face movement
//     if (previousCenter.current !== null) {

//       const deltaX =
//         centerX - previousCenter.current.x;

//       const deltaY =
//         centerY - previousCenter.current.y;

//       // Ignore small movements caused by detection noise
//       const thresholdX = face.frameWidth * 0.025;
//       const thresholdY = face.frameHeight * 0.025;

//       let movement = 'CENTER / STATIONARY';

//       const horizontal =
//         Math.abs(deltaX) > thresholdX;

//       const vertical =
//         Math.abs(deltaY) > thresholdY;

//       if (horizontal && vertical) {

//         movement =
//           `${deltaX > 0 ? 'RIGHT' : 'LEFT'} + ${
//             deltaY > 0 ? 'DOWN' : 'UP'
//           }`;

//       } else if (horizontal) {

//         movement = deltaX > 0 ? 'RIGHT' : 'LEFT';

//       } else if (vertical) {

//         movement = deltaY > 0 ? 'DOWN' : 'UP';
//       }

//       console.log('FACE MOVEMENT:', movement);

//       console.log('POSITION CHANGE:', {
//         deltaX: Math.round(deltaX),
//         deltaY: Math.round(deltaY),
//       });
//     }

//     // Save current position for next comparison
//     previousCenter.current = {
//       x: centerX,
//       y: centerY,
//     };

//     console.log('----------------------------');
//   };

//   // 7. Configure face detector
//   const faceDetectorOutput = useFaceDetectorOutput({

//     performanceMode: 'fast',

//     // Face tracking
//     trackingEnabled: true,

//     // Facial information
//     runLandmarks: true,
//     runClassifications: true,

//     // Detect face positions
//     runContours: false,

//     // Minimum face size
//     minFaceSize: 0.15,

//     cameraFacing: 'front',

//     onFacesDetected: handleFacesDetected,

//     onError: (error) => {
//       console.error('FACE DETECTION ERROR:', error);
//     },
//   });

//   // 8. Camera preview
//   if (!device) {
//     return (
//       <View style={styles.center}>
//         <Text>No front camera found</Text>
//       </View>
//     );
//   }

//   if (!hasPermission) {
//     return (
//       <View style={styles.center}>
//         <Text>Waiting for camera permission...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>

//       <Camera
//         style={StyleSheet.absoluteFill}
//         device={device}
//         isActive={true}
//         outputs={[faceDetectorOutput]}
//       />

//       <View style={styles.overlay}>
//         <Text style={styles.title}>
//           Face Detection Active
//         </Text>

//         <Text style={styles.subtitle}>
//           Move your face to detect movements
//         </Text>
//       </View>

//     </View>
//   );
// }

// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     backgroundColor: '#000',
//   },

//   center: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   overlay: {
//     position: 'absolute',
//     top: 50,
//     alignSelf: 'center',
//     backgroundColor: 'rgba(0,0,0,0.65)',
//     padding: 16,
//     borderRadius: 12,
//   },

//   title: {
//     color: '#00FF88',
//     fontSize: 20,
//     fontWeight: 'bold',
//   },

//   subtitle: {
//     color: '#FFFFFF',
//     marginTop: 5,
//   },

// });

// ----------------------------------------------------------------
// ----------------------------------------------------------------



import React, {
  useState,
  useRef,
  useCallback,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

import {
  Camera,
  useCameraDevice,
  useCameraPermission,
} from 'react-native-vision-camera';

import {
  useFaceDetectorOutput,
} from 'react-native-vision-camera-face-detector';

// ==========================================
// 1. ROTATION THRESHOLD CONFIGURATION
// ==========================================

const ROTATION_THRESHOLDS = [
  { name: 'LEFT TURN', axis: 'yaw', min: -25 },
  { name: 'RIGHT TURN', axis: 'yaw', min: 25 },
  { name: 'HEAD UP', axis: 'pitch', min: -20 },
  { name: 'HEAD DOWN', axis: 'pitch', min: 20 },
  { name: 'TILT LEFT', axis: 'roll', min: -20 },
  { name: 'TILT RIGHT', axis: 'roll', min: 20 },
];

// Position movement thresholds (pixels)
const POSITION_THRESHOLD_X = 12;
const POSITION_THRESHOLD_Y = 12;

// Console logging interval
const LOG_INTERVAL = 700;


// ==========================================
// 2. MAIN COMPONENT
// ==========================================

export default function NativeFaceDetectorScreen() {

  // Camera configuration
  const device = useCameraDevice('front');

  const {
    hasPermission,
    requestPermission,
  } = useCameraPermission();


  // ========================================
  // UI STATES
  // ========================================

  const [paused, setPaused] = useState(false);

  const [faces, setFaces] = useState([]);

  const [movement, setMovement] = useState('WAITING');

  const [cameraSize, setCameraSize] = useState({
    width: 0,
    height: 0,
  });

  const [permissionRequesting, setPermissionRequesting] =
    useState(false);

  const [permissionError, setPermissionError] =
    useState('');


  // ========================================
  // TRACKING REFERENCES
  // ========================================

  const previousPositions = useRef({});

  const lastLogTime = useRef(0);

  const previousFaceCount = useRef(0);


  // ========================================
  // 3. CAMERA PERMISSION
  // ========================================

  const handleRequestPermission = useCallback(async () => {

    if (permissionRequesting) return;

    setPermissionRequesting(true);
    setPermissionError('');

    try {

      console.log('REQUESTING CAMERA PERMISSION...');

      const granted = await requestPermission();

      if (granted) {

        console.log('CAMERA PERMISSION GRANTED');

      } else {

        console.log('CAMERA PERMISSION DENIED');

        setPermissionError(
          'Camera permission was denied.'
        );

      }

    } catch (error) {

      console.error(
        'CAMERA PERMISSION ERROR:',
        error
      );

      setPermissionError(
        error?.message ||
        'Unable to request camera permission.'
      );

    } finally {

      setPermissionRequesting(false);

    }

  }, [permissionRequesting, requestPermission]);


  // ========================================
  // 4. RESET TRACKING
  // ========================================

  const resetTracking = () => {

    previousPositions.current = {};

    previousFaceCount.current = 0;

    lastLogTime.current = 0;

    setFaces([]);

    setMovement('WAITING');

  };


  // ========================================
  // 5. PAUSE / RESUME CAMERA
  // ========================================

  const toggleCamera = () => {

    if (!paused) {

      resetTracking();

      console.log('FACE DETECTION PAUSED');

    } else {

      resetTracking();

      console.log('FACE DETECTION RESUMED');

    }

    setPaused(current => !current);

  };


  // ========================================
  // 6. FACE POSITION MOVEMENT
  // ========================================

  const calculateMovement = (
    face,
    previousPosition
  ) => {

    if (!previousPosition) {

      return {
        movement: 'INITIALIZING',
        deltaX: 0,
        deltaY: 0,
      };

    }

    const centerX =
      face.bounds.x + face.bounds.width / 2;

    const centerY =
      face.bounds.y + face.bounds.height / 2;

    const deltaX =
      centerX - previousPosition.x;

    const deltaY =
      centerY - previousPosition.y;

    const horizontal =
      Math.abs(deltaX) > POSITION_THRESHOLD_X;

    const vertical =
      Math.abs(deltaY) > POSITION_THRESHOLD_Y;

    let direction = 'STATIONARY';

    if (horizontal && vertical) {

      direction =
        `${deltaX > 0 ? 'RIGHT' : 'LEFT'} + ${
          deltaY > 0 ? 'DOWN' : 'UP'
        }`;

    } else if (horizontal) {

      direction =
        deltaX > 0 ? 'RIGHT' : 'LEFT';

    } else if (vertical) {

      direction =
        deltaY > 0 ? 'DOWN' : 'UP';

    }

    return {
      movement: direction,
      deltaX: Math.round(deltaX),
      deltaY: Math.round(deltaY),
    };

  };


  // ========================================
  // 7. HEAD ROTATION DETECTION
  // ========================================

  const getHeadDirection = (face) => {

    const yaw = face.yawAngle ?? 0;

    const pitch = face.pitchAngle ?? 0;

    const roll = face.rollAngle ?? 0;

    const result = [];

    // LEFT / RIGHT HEAD ROTATION

    if (
      yaw <= ROTATION_THRESHOLDS[0].min
    ) {

      result.push('LEFT TURN');

    } else if (
      yaw >= ROTATION_THRESHOLDS[1].min
    ) {

      result.push('RIGHT TURN');

    }

    // HEAD UP / DOWN

    if (
      pitch <= ROTATION_THRESHOLDS[2].min
    ) {

      result.push('HEAD UP');

    } else if (
      pitch >= ROTATION_THRESHOLDS[3].min
    ) {

      result.push('HEAD DOWN');

    }

    // HEAD TILT

    if (
      roll <= ROTATION_THRESHOLDS[4].min
    ) {

      result.push('TILT LEFT');

    } else if (
      roll >= ROTATION_THRESHOLDS[5].min
    ) {

      result.push('TILT RIGHT');

    }

    return result.length > 0
      ? result.join(' | ')
      : 'HEAD CENTER';

  };


  // ========================================
  // 8. FACE DETECTION CALLBACK
  // ========================================

  const handleFacesDetected = useCallback(
    (detectedFaces) => {

      if (paused) return;

      const now = Date.now();

      // Update face overlay
      setFaces(detectedFaces);

      // No face detected
      if (detectedFaces.length === 0) {

        if (previousFaceCount.current !== 0) {

          console.log('NO FACE DETECTED');

        }

        previousFaceCount.current = 0;

        previousPositions.current = {};

        setMovement('NO FACE');

        return;

      }

      previousFaceCount.current =
        detectedFaces.length;

      // Limit console output
      if (
        now - lastLogTime.current < LOG_INTERVAL
      ) {

        return;

      }

      lastLogTime.current = now;

      const nextPositions = {};

      // Process every detected face
      const faceSummaries = detectedFaces.map(
        (face, index) => {

          const trackingId =
            face.trackingId ?? `face-${index}`;

          const bounds = face.bounds;

          const centerX =
            bounds.x + bounds.width / 2;

          const centerY =
            bounds.y + bounds.height / 2;

          const previous =
            previousPositions.current[trackingId];

          // Position movement
          const movementResult =
            calculateMovement(face, previous);

          nextPositions[trackingId] = {
            x: centerX,
            y: centerY,
          };

          // Head rotation
          const headDirection =
            getHeadDirection(face);

          // Rotation values
          const yaw = face.yawAngle ?? 0;

          const pitch = face.pitchAngle ?? 0;

          const roll = face.rollAngle ?? 0;

          // Face summary
          const summary = {

            trackingId,

            position: {
              x: Math.round(bounds.x),
              y: Math.round(bounds.y),
              width: Math.round(bounds.width),
              height: Math.round(bounds.height),
            },

            center: {
              x: Math.round(centerX),
              y: Math.round(centerY),
            },

            movement: movementResult.movement,

            positionChange: {
              deltaX: movementResult.deltaX,
              deltaY: movementResult.deltaY,
            },

            headRotation: {
              yaw,
              pitch,
              roll,
            },

            headDirection,

            expressions: {
              smiling: face.smilingProbability,
              leftEyeOpen: face.leftEyeOpenProbability,
              rightEyeOpen: face.rightEyeOpenProbability,
            },

            landmarks: face.landmarks ?? null,

          };


          // ==================================
          // CONSOLE OUTPUT
          // ==================================

          console.log(
            `========== FACE ${index + 1} ==========`
          );

          console.log(
            'TRACKING ID:',
            trackingId
          );

          console.log(
            'FACE POSITION:',
            summary.position
          );

          console.log(
            'FACE CENTER:',
            summary.center
          );

          console.log(
            'POSITION MOVEMENT:',
            summary.movement
          );

          console.log(
            'POSITION CHANGE:',
            summary.positionChange
          );

          console.log(
            'YAW:',
            yaw.toFixed(1),
            'degrees'
          );

          console.log(
            'PITCH:',
            pitch.toFixed(1),
            'degrees'
          );

          console.log(
            'ROLL:',
            roll.toFixed(1),
            'degrees'
          );

          console.log(
            'HEAD DIRECTION:',
            headDirection
          );

          console.log(
            'SMILE:',
            face.smilingProbability
          );

          console.log(
            'LEFT EYE OPEN:',
            face.leftEyeOpenProbability
          );

          console.log(
            'RIGHT EYE OPEN:',
            face.rightEyeOpenProbability
          );

          console.log(
            'LANDMARKS:',
            summary.landmarks
          );

          console.log(
            '================================'
          );

          return summary;

        }
      );


      // Update tracking positions
      previousPositions.current =
        nextPositions;


      // Update movement status
      setMovement(
        faceSummaries
          .map(
            (face, index) =>
              `Face ${index + 1}: ${face.movement}`
          )
          .join(' | ')
      );


      console.log(
        'TOTAL FACES:',
        detectedFaces.length
      );

      console.log(
        '----------------------------'
      );

    },
    [paused]
  );


  // ========================================
  // 9. FACE DETECTOR CONFIGURATION
  // ========================================

  const faceDetectorOutput =
    useFaceDetectorOutput({

      performanceMode: 'fast',

      trackingEnabled: true,

      runLandmarks: true,

      runClassifications: true,

      // Contours disabled because tracking
      // and contours are not recommended together.

      runContours: false,

      minFaceSize: 0.10,

      cameraFacing: 'front',

      onFacesDetected: handleFacesDetected,

      onError: (error) => {

        console.error(
          'FACE DETECTION ERROR:',
          error
        );

      },

    });


  // ========================================
  // 10. CAMERA PERMISSION UI
  // ========================================

  if (!hasPermission) {

    return (

      <View style={styles.center}>

        <Text style={styles.message}>
          Camera permission required
        </Text>

        {permissionError !== '' && (

          <Text style={styles.permissionError}>
            {permissionError}
          </Text>

        )}

        <Pressable
          style={styles.button}
          onPress={handleRequestPermission}
          disabled={permissionRequesting}
        >

          <Text style={styles.buttonText}>

            {permissionRequesting
              ? 'REQUESTING...'
              : 'GRANT CAMERA PERMISSION'}

          </Text>

        </Pressable>

      </View>

    );

  }


  // ========================================
  // 11. CAMERA DEVICE CHECK
  // ========================================

  if (!device) {

    return (

      <View style={styles.center}>

        <Text style={styles.message}>
          No front camera found
        </Text>

      </View>

    );

  }


  // ========================================
  // 12. MAIN CAMERA UI
  // ========================================

  return (

    <View style={styles.container}>

      {/* CAMERA PREVIEW */}

      <View
        style={styles.cameraContainer}
        onLayout={(event) => {

          const { width, height } =
            event.nativeEvent.layout;

          setCameraSize({
            width,
            height,
          });

        }}
      >

        <Camera
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={!paused}
          outputs={[faceDetectorOutput]}
        />


        {/* ==================================
            FACE BOUNDING BOXES
        ================================== */}

        {!paused && faces.map((face, index) => {

          const bounds = face.bounds;

          const frameWidth = face.frameWidth;

          const frameHeight = face.frameHeight;

          if (
            !frameWidth ||
            !frameHeight ||
            !cameraSize.width ||
            !cameraSize.height
          ) {

            return null;

          }


          // Scale camera coordinates
          const scale = Math.max(

            cameraSize.width / frameWidth,

            cameraSize.height / frameHeight

          );


          const offsetX =
            (
              cameraSize.width -
              frameWidth * scale
            ) / 2;

          const offsetY =
            (
              cameraSize.height -
              frameHeight * scale
            ) / 2;


          // Mirror front camera coordinates
          const left =
            (
              frameWidth -
              bounds.x -
              bounds.width
            ) * scale + offsetX;

          const top =
            bounds.y * scale + offsetY;

          const boxWidth =
            bounds.width * scale;

          const boxHeight =
            bounds.height * scale;

          const centerX =
            left + boxWidth / 2;

          const centerY =
            top + boxHeight / 2;


          const headDirection =
            getHeadDirection(face);


          return (

            <React.Fragment
              key={
                face.trackingId ?? `face-${index}`
              }
            >

              {/* FACE BOX */}

              <View
                style={[
                  styles.faceBox,
                  {
                    left,
                    top,
                    width: boxWidth,
                    height: boxHeight,
                  },
                ]}
              />


              {/* FACE CENTER */}

              <View
                style={[
                  styles.centerPoint,
                  {
                    left: centerX - 5,
                    top: centerY - 5,
                  },
                ]}
              />


              {/* FACE TRACKING LABEL */}

              <View
                style={[
                  styles.faceLabel,
                  {
                    left,
                    top: Math.max(4, top - 30),
                  },
                ]}
              >

                <Text style={styles.labelText}>
                  FACE #{face.trackingId ?? index + 1}
                </Text>

              </View>


              {/* HEAD DIRECTION LABEL */}

              <View
                style={[
                  styles.directionLabel,
                  {
                    left: Math.max(
                      0,
                      Math.min(
                        left,
                        cameraSize.width - 180
                      )
                    ),
                    top: Math.min(
                      top + boxHeight + 5,
                      cameraSize.height - 35
                    ),
                  },
                ]}
              >

                <Text style={styles.directionLabelText}>
                  {headDirection}
                </Text>

              </View>

            </React.Fragment>

          );

        })}


        {/* ==================================
            TOP STATUS PANEL
        ================================== */}

        <View style={styles.topPanel}>

          <Text style={styles.heading}>
            REAL-TIME FACE TRACKING
          </Text>

          <Text style={styles.status}>
            {paused
              ? 'DETECTION PAUSED'
              : '● DETECTION ACTIVE'}
          </Text>

          <Text style={styles.info}>
            Faces detected: {paused ? '--' : faces.length}
          </Text>


          {/* ROTATION THRESHOLDS */}

          <View style={styles.thresholdContainer}>

            <Text style={styles.thresholdHeading}>
              MINIMUM ROTATION THRESHOLDS
            </Text>

            <View style={styles.thresholdGrid}>

              {ROTATION_THRESHOLDS.map(
                (item, index) => (

                  <View
                    key={`${item.name}-${index}`}
                    style={styles.thresholdItem}
                  >

                    <Text style={styles.thresholdText}>
                      {item.name}
                    </Text>

                    <Text style={styles.thresholdValue}>
                      {item.min > 0 ? '+' : ''}
                      {item.min}°
                    </Text>

                  </View>

                )
              )}

            </View>

          </View>

        </View>


        {/* ==================================
            PAUSED OVERLAY
        ================================== */}

        {paused && (

          <View style={styles.pausedOverlay}>

            <Text style={styles.pausedText}>
              CAMERA PAUSED
            </Text>

            <Text style={styles.pausedSubtext}>
              Press Resume to continue tracking
            </Text>

          </View>

        )}

      </View>


      {/* ====================================
          BOTTOM INFORMATION PANEL
      ==================================== */}

      <View style={styles.bottomPanel}>

        <Text style={styles.panelTitle}>
          MOVEMENT STATUS
        </Text>

        <Text style={styles.movementText}>
          {paused ? 'PAUSED' : movement}
        </Text>


        {/* INDIVIDUAL FACE INFORMATION */}

        {faces.length > 0 && !paused && (

          faces.map((face, index) => {

            const headDirection =
              getHeadDirection(face);

            return (

              <View
                key={face.trackingId ?? index}
                style={styles.faceInfo}
              >

                <Text style={styles.faceInfoTitle}>
                  Face {index + 1} | ID: {
                    face.trackingId ?? 'N/A'
                  }
                </Text>


                {/* HEAD DIRECTION */}

                <Text style={styles.directionText}>
                  DIRECTION: {headDirection}
                </Text>


                {/* ROTATION ANGLES */}

                <Text style={styles.detail}>
                  Yaw: {Number(
                    face.yawAngle ?? 0
                  ).toFixed(1)}°

                  {'   '}

                  Pitch: {Number(
                    face.pitchAngle ?? 0
                  ).toFixed(1)}°

                  {'   '}

                  Roll: {Number(
                    face.rollAngle ?? 0
                  ).toFixed(1)}°
                </Text>


                {/* FACE EXPRESSIONS */}

                <Text style={styles.detail}>

                  Smile: {Math.round(
                    (face.smilingProbability ?? 0) * 100
                  )}%

                  {'   '}

                  Left eye: {Math.round(
                    (face.leftEyeOpenProbability ?? 0) * 100
                  )}%

                  {'   '}

                  Right eye: {Math.round(
                    (face.rightEyeOpenProbability ?? 0) * 100
                  )}%

                </Text>

              </View>

            );

          })

        )}


        {/* PAUSE / RESUME BUTTON */}

        <Pressable
          style={[
            styles.button,
            paused
              ? styles.resumeButton
              : styles.pauseButton,
          ]}
          onPress={toggleCamera}
        >

          <Text style={styles.buttonText}>

            {paused
              ? '▶  RESUME DETECTION'
              : 'Ⅱ  PAUSE DETECTION'}

          </Text>

        </Pressable>

      </View>

    </View>

  );

}


// ==========================================
// 13. STYLES
// ==========================================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#101713',
  },

  cameraContainer: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: '#000',
  },

  center: {
    flex: 1,
    backgroundColor: '#101713',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  message: {
    color: '#fff',
    fontSize: 17,
    textAlign: 'center',
  },

  permissionError: {
    color: '#FF7777',
    marginTop: 12,
    textAlign: 'center',
  },


  // TOP PANEL

  topPanel: {
    position: 'absolute',
    top: 35,
    left: 12,
    right: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.78)',
  },

  heading: {
    color: '#00FF88',
    fontSize: 17,
    fontWeight: 'bold',
  },

  status: {
    color: '#fff',
    marginTop: 8,
    fontWeight: 'bold',
  },

  info: {
    color: '#ddd',
    marginTop: 5,
  },


  // THRESHOLD PANEL

  thresholdContainer: {
    marginTop: 12,
    padding: 10,
    backgroundColor: 'rgba(0,255,136,0.08)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#315A42',
  },

  thresholdHeading: {
    color: '#00FF88',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  thresholdGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  thresholdItem: {
    width: '48%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },

  thresholdText: {
    color: '#FFFFFF',
    fontSize: 10,
  },

  thresholdValue: {
    color: '#00FF88',
    fontSize: 11,
    fontWeight: 'bold',
  },


  // FACE BOX

  faceBox: {
    position: 'absolute',
    borderWidth: 3,
    borderColor: '#00FF66',
    borderRadius: 8,
  },

  centerPoint: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FF3333',
    borderWidth: 1,
    borderColor: '#fff',
  },

  faceLabel: {
    position: 'absolute',
    backgroundColor: '#00AA55',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 5,
  },

  labelText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },


  // HEAD DIRECTION LABEL

  directionLabel: {
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,0.85)',
    borderWidth: 1,
    borderColor: '#00FF88',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 5,
  },

  directionLabelText: {
    color: '#00FF88',
    fontSize: 11,
    fontWeight: 'bold',
  },

  directionText: {
    color: '#FFD166',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 7,
  },


  // PAUSED OVERLAY

  pausedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  pausedText: {
    color: '#FFCC66',
    fontSize: 25,
    fontWeight: 'bold',
  },

  pausedSubtext: {
    color: '#fff',
    marginTop: 10,
  },


  // BOTTOM PANEL

  bottomPanel: {
    backgroundColor: '#17231B',
    padding: 16,
    paddingBottom: 25,
  },

  panelTitle: {
    color: '#00FF88',
    fontWeight: 'bold',
    fontSize: 14,
  },

  movementText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 8,
  },

  faceInfo: {
    backgroundColor: '#24352A',
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
  },

  faceInfoTitle: {
    color: '#00FF88',
    fontWeight: 'bold',
  },

  detail: {
    color: '#ddd',
    fontSize: 11,
    marginTop: 6,
  },


  // BUTTONS

  button: {
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },

  pauseButton: {
    backgroundColor: '#D97706',
  },

  resumeButton: {
    backgroundColor: '#16A34A',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

});
