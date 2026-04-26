import { View, StyleSheet } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';

export default function ReportsScreen() {
  return (
    <View style={styles.container}>
      <Title style={styles.header}>Attendance Reports</Title>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Total Classes</Title>
          <Paragraph>3</Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Total Students</Title>
          <Paragraph>173</Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Average Attendance</Title>
          <Paragraph>87%</Paragraph>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  header: {
    marginBottom: 20
  },
  card: {
    marginBottom: 15
  }
});
