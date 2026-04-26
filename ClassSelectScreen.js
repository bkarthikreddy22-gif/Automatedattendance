import { View, StyleSheet, FlatList } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';

const classes = [
  { id: '1', name: 'CSE-A', strength: 60 }, 
  { id: '2', name: 'CSE-B', strength: 55 },
  { id: '3', name: 'ECE-A', strength: 58 }
];

export default function ClassSelectScreen({ route, navigation }) {
  const { mode } = route.params;

  const handleNavigation = (classItem) => {
    if (mode === 'register') {
      navigation.navigate('RegisterStudent', { classData: classItem });
    } else {
      navigation.navigate('Camera', { classData: classItem });
    }
  };

  return (
    <View style={styles.container}>
      <Title style={styles.header}>Select Class</Title>

      <FlatList
        data={classes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card
            style={styles.card}
            onPress={() => handleNavigation(item)}
          >
            <Card.Content>
              <Title>{item.name}</Title>
              <Paragraph>Strength: {item.strength}</Paragraph>
            </Card.Content>
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  header: {
    marginBottom: 20,
    fontSize: 22
  },
  card: {
    marginBottom: 15
  }
});
