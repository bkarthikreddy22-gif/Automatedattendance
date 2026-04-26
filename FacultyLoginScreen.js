import { useState, useEffect } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import {
  TextInput,
  Button,
  Title,
  Card,
  Checkbox,
  ActivityIndicator,
  Snackbar,
  Text
} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FacultyLoginScreen({ navigation }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [secureText, setSecureText] = useState(true);
  const [loading, setLoading] = useState(false);

  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  useEffect(() => {
    loadRememberedUser();
  }, []);

  const loadRememberedUser = async () => {
    const savedEmail = await AsyncStorage.getItem('facultyEmail');
    if (savedEmail) {
      setEmail(savedEmail);
      setRemember(true);
    }
  };

  const showMessage = (msg) => {
    setSnackbarMessage(msg);
    setSnackbarVisible(true);
  };

  const handleLogin = async () => {

    if (!email || !password) {
      showMessage('Please enter email and password');
      return;
    }

    setLoading(true);

    setTimeout(async () => {

      if (email === 'faculty@college.com' && password === '1234') {

        if (remember)
          await AsyncStorage.setItem('facultyEmail', email);
        else
          await AsyncStorage.removeItem('facultyEmail');

        navigation.replace('Home');

      } else {
        showMessage('Invalid credentials');
      }

      setLoading(false);

    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : null}
      style={styles.container}
    >

      <Title style={styles.appTitle}>
        Smart Attendance
      </Title>

      <Card style={styles.card} elevation={4}>
        <Card.Content>

          <Title style={styles.title}>
            Faculty Login
          </Title>

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            mode="outlined"
            keyboardType="email-address"
            left={<TextInput.Icon icon="account" />}
          />

          <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            mode="outlined"
            secureTextEntry={secureText}
            left={<TextInput.Icon icon="lock" />}
            right={
              <TextInput.Icon
                icon={secureText ? 'eye-off' : 'eye'}
                onPress={() => setSecureText(!secureText)}
              />
            }
          />

          <View style={styles.rememberRow}>
            <Checkbox
              status={remember ? 'checked' : 'unchecked'}
              onPress={() => setRemember(!remember)}
            />
            <Text>Remember Me</Text>
          </View>

          <Button
            mode="contained"
            style={styles.button}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>

          {loading && (
            <ActivityIndicator
              animating
              size="large"
              style={{ marginTop: 20 }}
            />
          )}

        </Card.Content>
      </Card>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
      >
        {snackbarMessage}
      </Snackbar>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f4f6f8'
  },

  appTitle: {
    textAlign: 'center',
    fontSize: 28,
    marginBottom: 25,
    fontWeight: 'bold'
  },

  card: {
    padding: 10,
    borderRadius: 12
  },

  title: {
    textAlign: 'center',
    marginBottom: 20
  },

  input: {
    marginBottom: 15
  },

  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  button: {
    marginTop: 15,
    paddingVertical: 5
  }
});