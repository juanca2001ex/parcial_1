import React, { useMemo, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Appbar, Text, Searchbar, Icon, Surface, Chip } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';

export default function HomeScreen({ navigation }) {
  const { user, logout } = useAuth();
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'inicio', title: 'Inicio', focusedIcon: 'home' },
    { key: 'reservas', title: 'Reservas', focusedIcon: 'calendar' },
    { key: 'perfil', title: 'Perfil', focusedIcon: 'account' },
  ]);

  const renderScene = useMemo(() => ({
    inicio: () => (
      <View style={styles.scene}>
        <Text variant="titleLarge">Hola, {user?.name} 👋</Text>
        <Searchbar placeholder="Buscar servicios (corte, barba, tintura...)" style={{ marginTop: 16 }} />
        <Surface style={{ marginTop: 16, padding: 12, borderRadius: 12 }}>
          <Text variant="titleMedium" style={{ marginBottom: 8 }}>Servicios populares</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            <Chip icon="content-cut">Corte clásico</Chip>
            <Chip icon="human-male">Barba</Chip>
            <Chip icon="hair-dryer">Peinado</Chip>
            <Chip icon="brush">Tintura</Chip>
          </View>
        </Surface>
      </View>
    ),
    reservas: () => { navigation.navigate('Reserva'); return <View />; },
    perfil: () => { navigation.navigate('Perfil'); return <View />; },
  }), [navigation, user]);

  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="Tu Peluquería" />
        <Appbar.Action icon="logout" onPress={logout} />
      </Appbar.Header>

      <Icon source="account" size={0} /> {/* fuerza carga de íconos en Android antiguo */}

      <Surface style={{ flex: 1 }}>
        {/* BottomNavigation de Paper */}
        {/* Lo simulamos cambiando el índice y renderizando la escena */}
        {renderScene[routes[index].key]()}
      </Surface>

      {/* Controles del "BottomNavigation" con Paper (simple) */}
      <View style={styles.bottomNav}>
        {routes.map((r, i) => (
          <Appbar.Action
            key={r.key}
            icon={i === index ? r.focusedIcon : r.focusedIcon}
            onPress={() => setIndex(i)}
          />
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  scene: { padding: 16 },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
