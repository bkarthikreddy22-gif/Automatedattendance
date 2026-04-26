import { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Card, Title, Paragraph, Switch, Button } from 'react-native-paper';

const dummyStudents = [
  { id: '1', name: 'Ramesh' },
  { id: '2', name: 'Sita' },
  { id: '3', name: 'Rahul' }
];

export default function ConfirmAttendanceScreen({ route, navigation }) {
  const [attendance, setAttendance] = useState(
    dummyStudents.map(student => ({
      ...student,
      present: true
    }))
  );

  const toggleAttendance = (id) => {
    const updated = attendance.map(student =>
      student.id === id
        ? { ...student, present: !student.present }
        : student
    );
    setAttendance(updated);
  };

  return (
    <View style={styles.container}>
      <Title style={styles.header}>Confirm Attendance</Title>

      <FlatList
        data={attendance}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content style={styles.row}>
              <View>
                <Paragraph>{item.name}</Paragraph>
              </View>
              <Switch
                value={item.present}
                onValueChange={() => toggleAttendance(item.id)}
              />
            </Card.Content>
          </Card>
        )}
      />

      <Button
        mode="contained"
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        Confirm & Save
      </Button>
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
    marginBottom: 10
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  button: {
    marginTop: 20
  }
});
