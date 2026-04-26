import { View, StyleSheet } from 'react-native';
import { Button, Card, Title, Paragraph } from 'react-native-paper';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title>Smart Attendance System</Title>
          <Paragraph>AI Powered Face Recognition</Paragraph>
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        style={styles.button}
        onPress={() => navigation.navigate('ClassSelect', { mode: 'register' })}
      >
        Register Student
      </Button>

      <Button
        mode="contained"
        style={styles.button}
        onPress={() => navigation.navigate('ClassSelect', { mode: 'attendance' })}
      >
        Take Attendance
      </Button>

      <Button
        mode="outlined"
        style={styles.button}
        onPress={() => navigation.navigate('Reports')}
      >
        View Reports
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20
  },
  card: {
    marginBottom: 30,
    padding: 10
  },
  button: {
    marginVertical: 10
  }
});
