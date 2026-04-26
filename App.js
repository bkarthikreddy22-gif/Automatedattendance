import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider as PaperProvider } from 'react-native-paper';

import FacultyLoginScreen from './screens/FacultyLoginScreen';
import HomeScreen from './screens/HomeScreen';
import ClassSelectScreen from './screens/ClassSelectScreen';
import RegisterStudentScreen from './screens/RegisterStudentScreen';
import CameraScreen from './screens/CameraScreen';
import ConfirmAttendanceScreen from './screens/ConfirmAttendanceScreen';
import ReportsScreen from './screens/ReportsScreen';
import { useEffect } from 'react';
import { initDB } from './database/db';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={FacultyLoginScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="ClassSelect" component={ClassSelectScreen} />
          <Stack.Screen name="RegisterStudent" component={RegisterStudentScreen} />
          <Stack.Screen name="Camera" component={CameraScreen} />
          <Stack.Screen name="ConfirmAttendance" component={ConfirmAttendanceScreen} />
          <Stack.Screen name="Reports" component={ReportsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
