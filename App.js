import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './login';
import Splash from './splash';
import Perfil from './perfil';
import Peliculas from './peliculas';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} options={{headerShown:false}} />
        <Stack.Screen name="Splash" component={Splash} options={{title:"splash"}} />
         <Stack.Screen name="Perfil" component={Perfil} options={{title:"Perfil"}} />
          <Stack.Screen name="Peliculas" component={Peliculas} options={{title:"Peliculas"}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
