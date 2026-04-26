import { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Text, Card, Button } from 'react-native-paper';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function CameraScreen({ navigation }) {

  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);

  const [detectedStudents, setDetectedStudents] = useState([]);
  const [timeLeft, setTimeLeft] = useState(10);

  // Animation
  const scanPosition = useSharedValue(0);

  useEffect(() => {
    scanPosition.value = withRepeat(
      withTiming(200, { duration: 1500 }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: scanPosition.value }]
    };
  });

  // ✅ ML API CALL
  const captureAndSend = async () => {
    try {
      if (!cameraRef.current) return;

      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.5,
        base64: false
      });

      let formData = new FormData();

      formData.append("image", {
        uri: photo.uri,
        name: "photo.jpg",
        type: "image/jpeg",
      });

      let res = await fetch("http://192.168.1.42:5000/recognize", {
        method: "POST",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      let data = await res.json();

      console.log("Response:", data);

      if (data.status === "present") {

        if (data.attendance === "already_marked") {
          console.log(data.name + " already marked");
          return;
        }

        setDetectedStudents(prev => {
          if (prev.includes(data.name)) return prev;
          return [...prev, data.name];
        });
      }

    } catch (err) {
      console.log("Error:", err);
    }
  };

  // ✅ SCANNING LOOP
  useEffect(() => {

    const interval = setInterval(() => {
      captureAndSend();
    }, 3000);

    const timer = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(timer);
    };

  }, []); // ❗ IMPORTANT: no dependencies

  // ✅ SAFE NAVIGATION (FIXED ERROR)
  useEffect(() => {
    if (timeLeft === 0) {
      navigation.navigate("ConfirmAttendance", {
        students: detectedStudents
      });
    }
  }, [timeLeft]);

  // Permissions
  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Button mode="contained" onPress={requestPermission}>
          Grant Camera Permission
        </Button>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <CameraView style={styles.camera} ref={cameraRef} />

      {/* Frame */}
      <View style={styles.frame}>
        <Animated.View style={[styles.scanLine, animatedStyle]} />
      </View>

      {/* Status */}
      <Card style={styles.overlayCard}>
        <Card.Content>

          <Text style={styles.statusText}>
            AI Scanning...
          </Text>

          <Text>Time Left: {timeLeft}s</Text>

          <Text>Detected: {detectedStudents.length}</Text>

          {detectedStudents.map((name, index) => (
            <Text key={index}>✔ {name}</Text>
          ))}

        </Card.Content>
      </Card>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1
  },

  camera: {
    flex: 1
  },

  frame: {
    position: 'absolute',
    top: '25%',
    alignSelf: 'center',
    width: width * 0.8,
    height: 220,
    borderWidth: 2,
    borderColor: '#00ffcc',
    borderRadius: 12,
    overflow: 'hidden'
  },

  scanLine: {
    width: '100%',
    height: 3,
    backgroundColor: '#00ffcc'
  },

  overlayCard: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    width: width * 0.9
  },

  statusText: {
    fontWeight: 'bold',
    marginBottom: 5
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }

});