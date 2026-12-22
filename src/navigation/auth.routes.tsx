import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createStackNavigator } from '@react-navigation/stack';
import Inicio from '~/screens/Auth/Inicio';
import Login from '~/screens/Auth/Login';
import Register from '~/screens/Auth/Register';
import RequestPassword from '~/screens/Auth/RequestPassword';
import ModifyPassword from '~/screens/Auth/ModifyPassword';

export type AuthStackParamList = {
  'Início': undefined;
  'Entrar': undefined;
  'Redefinição de Senha': undefined;
  'Registre-se': undefined;
  'Redefinir Senha': { token: string };
};

const AuthStack = createStackNavigator<AuthStackParamList>();

// Mantém a faixa verde atrás da barra de status, que é transparente no Android 16+ (edge-to-edge)
const HeaderBackground = () => {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.header}>
      <View style={[styles.statusBar, { height: insets.top }]} />
    </View>
  );
};

const AuthRoutes = () => {
  return (
    <AuthStack.Navigator screenOptions={{ headerBackground: () => <HeaderBackground /> }}>
      <AuthStack.Screen name='Início' component={Inicio} options={{ headerShown: false }} />
      <AuthStack.Screen name='Entrar' component={Login} />
      <AuthStack.Screen name='Registre-se' component={Register} />
      <AuthStack.Screen name='Redefinição de Senha' component={RequestPassword} />
      <AuthStack.Screen name='Redefinir Senha' component={ModifyPassword} />
    </AuthStack.Navigator>
  );
};

const styles = StyleSheet.create({
  header: {
    flex: 1,
    backgroundColor: '#fff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#d8d8d8',
  },
  statusBar: {
    backgroundColor: '#0f5d39',
  },
});

export default AuthRoutes;