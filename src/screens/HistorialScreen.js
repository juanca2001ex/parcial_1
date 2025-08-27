import React, { useState } from 'react';
import { View } from 'react-native';
import {
  Appbar, List, Badge, Portal, Dialog, Button, FAB, Text
} from 'react-native-paper';

const demo = [
  { id: '1', titulo: 'Corte clásico', fecha: 'Hoy 3:00 PM', estado: 'pendiente' },
  { id: '2', titulo: 'Barba y peinado', fecha: 'Ayer 5:30 PM', estado: 'hecho' },
];

export default function HistorialScreen({ navigation }) {
  const [items, setItems] = useState(demo);
  const [sel, setSel] = useState(null);
  const [fabOpen, setFabOpen] = useState(false);

  return (
    <>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Historial de citas" />
      </Appbar.Header>

      <View style={{ flex: 1 }}>
        {items.map(it => (
          <List.Item
            key={it.id}
            title={it.titulo}
            description={it.fecha}
            left={props => <List.Icon {...props} icon="calendar" />}
            right={() => (
              <Badge style={{ alignSelf: 'center' }} size={24}>
                {it.estado === 'pendiente' ? '!' : '✓'}
              </Badge>
            )}
            onPress={() => setSel(it)}
          />
        ))}
      </View>

      <Portal>
        <Dialog visible={!!sel} onDismiss={() => setSel(null)}>
          <Dialog.Title>Detalle de cita</Dialog.Title>
          <Dialog.Content>
            <Text>{sel?.titulo}</Text>
            <Text>{sel?.fecha}</Text>
            <Text>Estado: {sel?.estado}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setSel(null)}>Cerrar</Button>
          </Dialog.Actions>
        </Dialog>

        <FAB.Group
          open={fabOpen}
          visible
          icon={fabOpen ? 'close' : 'plus'}
          actions={[
            { icon: 'calendar-plus', label: 'Nueva reserva', onPress: () => navigation.navigate('Reserva') },
            { icon: 'account', label: 'Perfil', onPress: () => navigation.navigate('Perfil') },
          ]}
          onStateChange={({ open }) => setFabOpen(open)}
        />
      </Portal>
    </>
  );
}
