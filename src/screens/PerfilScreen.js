import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Appbar, Avatar, Surface, Text, Drawer, Tooltip, Button } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';

export default function PerfilScreen({ navigation }) {
  const { user, logout } = useAuth();
  const [active, setActive] = React.useState('');

  return (
    <>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Perfil" />
      </Appbar.Header>

      <View style={styles.container}>
        <Surface style={styles.card} elevation={2}>
          <Avatar.Text size={72} label={user?.name?.slice(0, 2).toUpperCase() || 'US'} />
          <Text variant="titleLarge" style={{ marginTop: 8 }}>{user?.name}</Text>
          <Text>{user?.email}</Text>

          <View style={{ marginTop: 16, width: '100%' }}>
            <Drawer.Section title="Opciones">
              <Drawer.Item
                label="Historial"
                icon="history"
                active={active === 'hist'}
                onPress={() => { setActive('hist'); navigation.navigate('Historial'); }}
              />
              <Drawer.Item
                label="Reservar"
                icon="calendar-plus"
                active={active === 'res'}
                onPress={() => { setActive('res'); navigation.navigate('Reserva'); }}
              />
            </Drawer.Section>
          </View>

          <Tooltip title="Cerrar sesión de la aplicación">
            <Button mode="contained-tonal" style={{ marginTop: 8 }} onPress={logout}>
              Cerrar sesión
            </Button>
          </Tooltip>
        </Surface>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 16, borderRadius: 16, alignItems: 'center', backgroundColor: 'white' },
});
