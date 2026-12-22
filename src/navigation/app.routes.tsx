import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Text, View, StyleSheet, StatusBar, Image, ImageSourcePropType } from 'react-native';
import Icon from '@expo/vector-icons/FontAwesome5';
import { createDrawerNavigator, DrawerContentComponentProps, DrawerContentScrollView, DrawerItem, DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation, ParamListBase, useIsFocused } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Membresia from '~/screens/Membresia';
import RelatorioMensal from '~/screens/Relatorio/RelatorioMensal';
import VisitaCrente from '~/screens/Visitas/VisitaCrente';
import VisitaNaoCrente from '~/screens/Visitas/VisitaNaoCrente';
import VisitaPresidio from '~/screens/Visitas/VisitaPresidio';
import VisitaEnfermo from '~/screens/Visitas/VisitaEnfermo';
import VisitaHospital from '~/screens/Visitas/VisitaHospital';
import VisitaEscola from '~/screens/Visitas/VisitaEscola';
import VisitaSociedadeInterna from '~/screens/Visitas/VisitaSociedadeInterna';
import BatismoInfantil from '~/screens/AtoPastoral/BatismoInfantil';
import BatismoProfissao from '~/screens/AtoPastoral/BatismoProfissao';
import BencaoNupcial from '~/screens/AtoPastoral/BencaoNupcial';
import SantaCeia from '~/screens/AtoPastoral/SantaCeia';
import ReuniaoConselho from '~/screens/AtoPastoral/ReuniaoConselho';
import Estudo from '~/screens/Ministracao/Estudo';
import Sermao from '~/screens/Ministracao/Sermao';
import EstudoBiblico from '~/screens/Ministracao/EstudoBiblico';
import RelatorioAnual from '~/screens/Relatorio/RelatorioAnual';
import Discipulado from '~/screens/Ministracao/Discipulado';
import Conta from '~/screens/Conta';
import OrientacoesDeUso from '~/components/OrientacoesUso';
import ReuniaoOracao from '~/screens/Ministracao/ReuniaoOracao';
import AconselhamentoBiblico from '~/screens/Ministracao/AconselhamentoBiblico';
import Sobre from '~/screens/Sobre';

const image: ImageSourcePropType = require('../../assets/imgs/nova-logo.png');

import { AppDispatch } from '~/store';
import { actions } from '~/store/auth/auth-slice';
import SweetAlert from '~/components/sweetAlert';
import HeaderRightButton from '~/components/HeaderRightButton';

interface Route {
  name: string;
  component: React.ComponentType<any>;
}

interface DrawerItemConfig {
  name: string;
  labelStyle?: object;
  style?: object;
  icon: string;
}

const routes: Route[] = [
  { name: 'Início', component: RelatorioMensal },
  { name: 'Relatório Anual', component: RelatorioAnual },
  { name: 'Frequência aos Domingos', component: Membresia },
  { name: 'Estudos', component: Estudo },
  { name: 'Sermões', component: Sermao },
  { name: 'Estudos Biblicos', component: EstudoBiblico },
  { name: 'Discipulados', component: Discipulado },
  { name: 'Reuniões de Oração', component: ReuniaoOracao },
  { name: 'Aconselhamentos Biblicos', component: AconselhamentoBiblico },
  { name: 'Batismos Infantis', component: BatismoInfantil },
  { name: 'Batismos e Profissões de Fé', component: BatismoProfissao },
  { name: 'Benções Nupciais', component: BencaoNupcial },
  { name: 'Santas Ceias', component: SantaCeia },
  { name: 'Reuniões do Conselho', component: ReuniaoConselho },
  { name: 'Visitas aos Crentes', component: VisitaCrente },
  { name: 'Visitas aos Não Crentes', component: VisitaNaoCrente },
  { name: 'Visitas aos Presídios', component: VisitaPresidio },
  { name: 'Visitas aos Enfermos', component: VisitaEnfermo },
  { name: 'Visitas aos Hospitais', component: VisitaHospital },
  { name: 'Visitas às Escolas', component: VisitaEscola },
  { name: 'Visitas às Sociedades Internas', component: VisitaSociedadeInterna },
  { name: 'Conta', component: Conta },
  { name: 'Orientações de Uso', component: OrientacoesDeUso },
  { name: 'Sobre', component: Sobre },
];

const routesDrawerItem: DrawerItemConfig[] = [
  { name: 'Início', labelStyle: { marginLeft: 4 }, icon: 'home' },
  { name: 'Relatório Anual', labelStyle: { marginLeft: 4 }, icon: 'chart-bar' },
  { name: 'Frequência aos Domingos', labelStyle: { marginLeft: 4 }, icon: 'calendar-check' },
];

const routesMinistracaoDrawerItem: DrawerItemConfig[] = [
  { name: 'Estudos', labelStyle: { marginLeft: 5 }, style: { marginTop:5, marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'book' },
  { name: 'Sermões', labelStyle: { marginLeft: 5 }, style: { marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'user-tie' },
  { name: 'Estudos Biblicos', labelStyle: { marginLeft: 5 }, style: { marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'bible' },
  { name: 'Discipulados', labelStyle: { marginLeft: 5 }, style: { marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'people-arrows' },
  { name: 'Reuniões de Oração', labelStyle: { marginLeft: 5 }, style: { marginLeft: 9, marginRight: 10, marginBottom: 5 }, icon: 'users' },
  { name: 'Aconselhamentos Biblicos', labelStyle: { marginLeft: 5 }, style: { marginLeft: 9, marginRight: 10, marginBottom: 5 }, icon: 'comments' },
];

const routesAtoPastoralDrawerItem: DrawerItemConfig[] = [
  { name: 'Batismos Infantis', labelStyle: { marginLeft: 5 }, style: { marginTop:5, marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'child' },
  { name: 'Batismos e Profissões de Fé', labelStyle: { marginLeft: 5 }, style: { marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'praying-hands' },
  { name: 'Benções Nupciais', labelStyle: { marginLeft: 5 }, style: { marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'hand-holding-heart' },
  { name: 'Santas Ceias', labelStyle: { marginLeft: 5 }, style: { marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'wine-glass-alt' },
  { name: 'Reuniões do Conselho', labelStyle: { marginLeft: 5 }, style: { marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'gavel' },
];

const routesVisitacaoDrawerItem: DrawerItemConfig[] = [
  { name: 'Visitas aos Crentes', labelStyle: { marginLeft: 5 }, style: { marginTop:5, marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'cross' },
  { name: 'Visitas aos Não Crentes', labelStyle: { marginLeft: 5 }, style: { marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'heart-broken' },
  { name: 'Visitas aos Presídios', labelStyle: { marginLeft: 5 }, style: { marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'user-lock' },
  { name: 'Visitas aos Enfermos', labelStyle: { marginLeft: 5 }, style: { marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'syringe' },
  { name: 'Visitas aos Hospitais', labelStyle: { marginLeft: 5 }, style: { marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'hospital' },
  { name: 'Visitas às Escolas', labelStyle: { marginLeft: 5 }, style: { marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'school' },
  { name: 'Visitas às Sociedades Internas', labelStyle: { marginLeft: 5 }, style: { marginLeft: 10, marginRight: 10, marginBottom: 5 }, icon: 'user-friends' },
];

const routeExpansionMap: { [key: string]: { showVisitacao: boolean; showAtoPastoral: boolean; showPregacao: boolean } } = {
  'Visitas aos Crentes': { showVisitacao: true, showAtoPastoral: false, showPregacao: false },
  'Visitas aos Não Crentes': { showVisitacao: true, showAtoPastoral: false, showPregacao: false },
  'Visitas aos Presídios': { showVisitacao: true, showAtoPastoral: false, showPregacao: false },
  'Visitas aos Enfermos': { showVisitacao: true, showAtoPastoral: false, showPregacao: false },
  'Visitas aos Hospitais': { showVisitacao: true, showAtoPastoral: false, showPregacao: false },
  'Visitas às Escolas': { showVisitacao: true, showAtoPastoral: false, showPregacao: false },
  'Estudos': { showAtoPastoral: true, showPregacao: false, showVisitacao: false },
  'Sermões': { showAtoPastoral: true, showPregacao: false, showVisitacao: false },
  'Estudos Biblicos': { showAtoPastoral: true, showPregacao: false, showVisitacao: false },
  'Discipulados': { showAtoPastoral: true, showPregacao: false, showVisitacao: false },
  'Batismos Infantis': { showPregacao: true, showAtoPastoral: false, showVisitacao: false },
  'Batismos e Profissões de Fé': { showPregacao: true, showAtoPastoral: false, showVisitacao: false },
  'Benções Nupciais': { showPregacao: true, showAtoPastoral: false, showVisitacao: false },
  'Santas Ceias': { showPregacao: true, showAtoPastoral: false, showVisitacao: false },
  'Início': { showPregacao: false, showAtoPastoral: false, showVisitacao: false },
  'Relatório Anual': { showPregacao: false, showAtoPastoral: false, showVisitacao: false },
  'Frequência aos Domingos': { showPregacao: false, showAtoPastoral: false, showVisitacao: false },
  'Conta': { showPregacao: false, showAtoPastoral: false, showVisitacao: false },
  'Sobre': { showPregacao: false, showAtoPastoral: false, showVisitacao: false },
};

const getActiveRouteState = (routes: any[], index: number, name: string): boolean => {
  return routes[index]?.name?.trim().toLowerCase() === name.trim().toLowerCase();
};

interface CustomDrawerContentProps extends DrawerContentComponentProps{}

const CustomDrawerContent: React.FC<CustomDrawerContentProps> = (props) => {
  const navigation = useNavigation<DrawerNavigationProp<ParamListBase>>();
  const dispatch = useDispatch<AppDispatch>();
  const isFocused = useIsFocused();

  const [isShowAtoPastoral, setShowAtoPastoral] = useState(false);
  const [isShowPregacao, setShowPregacao] = useState(false);
  const [isShowVisitacao, setShowVisitacao] = useState(false);

  useEffect(() => {
    if (isFocused && props.state.routes[props.state.index]) {
      const currentRouteName = props.state.routes[props.state.index].name;
      const routeConfig = routeExpansionMap[currentRouteName];
      if (routeConfig) {
        setShowVisitacao(routeConfig.showVisitacao);
        setShowAtoPastoral(routeConfig.showAtoPastoral);
        setShowPregacao(routeConfig.showPregacao);
      }
    }
  }, [props.state.routes, props.state.index, isFocused]);

  return (
    <DrawerContentScrollView {...props}>
      <StatusBar translucent backgroundColor="rgba(0, 0, 0, 0.24)" animated />
      <SweetAlert />
      <View style={styles.container}>
        <View style={styles.userArea}>
          <Image source={image} style={styles.user} />
        </View>
        <View style={styles.containerMenus}>
          {routesDrawerItem.map((route, index) => (
            <DrawerItem
              label={route.name}
              key={index}
              activeBackgroundColor='#0f5d39'
              activeTintColor='#fff'
              labelStyle={route.labelStyle}
              style={{marginBottom: 2}}
              focused={getActiveRouteState(props.state.routes, props.state.index, route.name)}
              icon={({ color }) => (
                <Icon size={21} name={route.icon as any} style={{ color: color }} />
              )}
              onPress={() => navigation.navigate(route.name)}
            />
          ))}

          {isShowAtoPastoral && <View style={styles.separator} />}
          <DrawerItem
            label="Ministração"
            labelStyle={{ marginLeft: 7 }}
            activeBackgroundColor='#0f5d39'
            activeTintColor='#fff'
            focused={getActiveRouteState(props.state.routes, props.state.index, 'Ministração')}
            icon={({ color }) => (
              <Icon size={23} name={isShowAtoPastoral ? 'angle-up' : 'angle-down'} style={{ color: color, marginLeft: 2 }} />
            )}
            onPress={() => setShowAtoPastoral(!isShowAtoPastoral)}
          />
          {isShowAtoPastoral && (
            <View>
              {routesMinistracaoDrawerItem.map((route, index) => (
                <DrawerItem
                  label={route.name}
                  key={index}
                  activeBackgroundColor='#0f5d39'
                  activeTintColor='#fff'
                  labelStyle={route.labelStyle}
                  style={route.style}
                  focused={getActiveRouteState(props.state.routes, props.state.index, route.name)}
                  icon={({ color }) => (
                    <Icon size={21} name={route.icon as any} style={{ color: color }} />
                  )}
                  onPress={() => navigation.navigate(route.name)}
                />
              ))}
            </View>
          )}

          {(isShowAtoPastoral || isShowPregacao) && <View style={styles.separator} />}
          <DrawerItem
            label="Ato Pastoral"
            labelStyle={{ marginLeft: 7 }}
            activeBackgroundColor='#0f5d39'
            activeTintColor='#fff'
            focused={getActiveRouteState(props.state.routes, props.state.index, 'Ato Pastoral')}
            icon={({ color }) => (
              <Icon size={23} name={isShowPregacao ? 'angle-up' : 'angle-down'} style={{ color: color, marginLeft: 2 }} />
            )}
            onPress={() => setShowPregacao(!isShowPregacao)}
          />
          {isShowPregacao && (
            <View>
              {routesAtoPastoralDrawerItem.map((route, index) => (
                <DrawerItem
                  label={route.name}
                  key={index}
                  activeBackgroundColor='#0f5d39'
                  activeTintColor='#fff'
                  labelStyle={route.labelStyle}
                  style={route.style}
                  focused={getActiveRouteState(props.state.routes, props.state.index, route.name)}
                  icon={({ color }) => (
                    <Icon size={21} name={route.icon as any} style={{ color: color }} />
                  )}
                  onPress={() => navigation.navigate(route.name)}
                />
              ))}
            </View>
          )}

          {(isShowPregacao || isShowVisitacao) && <View style={styles.separator} />}
          <DrawerItem
            label="Visitação"
            labelStyle={{ marginLeft: 7 }}
            activeBackgroundColor='#0f5d39'
            activeTintColor='#fff'
            focused={getActiveRouteState(props.state.routes, props.state.index, 'Visitação')}
            icon={({ color }) => (
              <Icon size={23} name={isShowVisitacao ? 'angle-up' : 'angle-down'} style={{ color: color, marginLeft: 2 }} />
            )}
            onPress={() => setShowVisitacao(!isShowVisitacao)}
          />
          {isShowVisitacao && (
            <View>
              {routesVisitacaoDrawerItem.map((route, index) => (
                <DrawerItem
                  label={route.name}
                  key={index}
                  activeBackgroundColor='#0f5d39'
                  activeTintColor='#fff'
                  labelStyle={route.labelStyle}
                  style={route.style}
                  focused={getActiveRouteState(props.state.routes, props.state.index, route.name)}
                  icon={({ color }) => (
                    <Icon size={21} name={route.icon as any} style={{ color: color }} />
                  )}
                  onPress={() => navigation.navigate(route.name)}
                />
              ))}
            </View>
          )}
          {isShowVisitacao && <View style={styles.separator} />}

          <DrawerItem
            label="Conta"
            activeBackgroundColor='#0f5d39'
            activeTintColor='#fff'
            labelStyle={{ marginLeft: 5 }}
            style={{marginBottom: 2}} 
            focused={getActiveRouteState(props.state.routes, props.state.index, 'Conta')}
            icon={({ color }) => (
              <Icon size={21} name={'user-circle'} style={{ color: color }} />
            )}
            onPress={() => navigation.navigate("Conta")}
          />
          <DrawerItem
            label="Sobre"
            activeBackgroundColor='#0f5d39'
            activeTintColor='#fff'
            labelStyle={{ marginLeft: 13 }}
            style={{marginBottom: 2}} 
            focused={getActiveRouteState(props.state.routes, props.state.index, 'Sobre')}
            icon={({ color }) => (
              <Icon size={21} name={'info'} style={{ color: color, marginLeft: 5 }} />
            )}
            onPress={() => navigation.navigate("Sobre")}
          />
          <DrawerItem
            label="Sair"
            labelStyle={{ marginLeft: 7 }}
            icon={({ color }) => <Icon size={21} name={'sign-out-alt'} style={{ color: color }} />}
            onPress={() => dispatch(actions.logout())}
          />
        </View>
      </View>
    </DrawerContentScrollView>
  );
};

const Drawer = createDrawerNavigator();

export default function AppRoutes() {
    const insets = useSafeAreaInsets();

    return (
      <Drawer.Navigator
        screenOptions={{
          drawerActiveBackgroundColor: '#0f5d39',
          drawerActiveTintColor: '#fff',
          headerStyle: {
            backgroundColor: '#0f5d39',
          },
          headerTintColor: '#FFF',
          headerTitleStyle: {
            fontSize: 16,
            color: '#fff',
          },
          headerRight: () => <HeaderRightButton />,
          // Evita que a barra de navegação do Android cubra o conteúdo (edge-to-edge)
          sceneStyle: { paddingBottom: insets.bottom },
        }}
        initialRouteName="Início"
        drawerContent={(props) => <CustomDrawerContent {...props} />}
      >
        {routes.map((route, index) => (
          <Drawer.Screen
            key={index}
            name={route.name}
            component={route.component}
            options={{
              drawerItemStyle: {
                height: 0,
              },
            }}
          />
        ))}
      </Drawer.Navigator>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginLeft: -15,
    marginRight: -15,
  },
  containerMenus: {
    marginLeft: 15,
    marginRight: 15
  },
  userArea: {
    marginTop: -500,
    paddingTop: 500,
    paddingBottom: 15,
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    backgroundColor: '#0f5d39',
  },
  user: {
    width: 270,
    height: 120,
  },
  title: {
    marginTop: -18,
    marginBottom: 15,
    fontSize: 18,
    letterSpacing: 1,
    fontWeight: 'bold',
    color: '#FFF',
  },
  separator: {
    borderTopColor: '#cfcfcf',
    borderTopWidth: 1,
  },
});