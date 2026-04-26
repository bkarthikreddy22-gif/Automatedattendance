import { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Title, Card } from 'react-native-paper';

export default function RegisterStudentScreen({ route, navigation }) {
  const { classData } = route.params || {};

  const [studentName, setStudentName] = useState('');
  const [rollNo, setRollNo] = useState('');

  const handleCapture = () => {
    if (!studentName || !rollNo) {
      Alert.alert('Missing Details', 'Please enter student name and roll number.');
      return;
    }

    navigation.navigate('Camera', {
      mode: 'register',
      classData,
      studentName,
      rollNo
    });
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title>Register Student</Title>
          <Title style={styles.className}>{classData?.name}</Title>
        </Card.Content>
      </Card>

      <TextInput
        label="Student Name"
        value={studentName}
        onChangeText={setStudentName}
        style={styles.input}
        mode="outlined"
      />

      <TextInput
        label="Roll Number"
        value={rollNo}
        onChangeText={setRollNo}
        style={styles.input}
        mode="outlined"
      />

      <Button
        mode="contained"
        icon="camera"
        style={styles.button}
        onPress={handleCapture}
      >
        Capture Face
      </Button>

      <Button
        mode="outlined"
        style={styles.button}
        onPress={() => console.log('Save Student')}
      >
        Save Student
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  card: {
    marginBottom: 25,
    padding: 10
  },
  className: {
    marginTop: 5,
    fontSize: 18,
    color: '#2e86de'
  },
  input: {
    marginBottom: 15
  },
  button: {
    marginTop: 10
  }
});
