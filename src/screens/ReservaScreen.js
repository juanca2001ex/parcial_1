import React, { useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import {
  Appbar, Text, SegmentedButtons, Chip, Switch, Button,
  Dialog, Portal, Snackbar, Surface, TextInput
} from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function ReservaScreen({ navigation }) {
  const [servicio, setServicio] = useState('corte');
  const [extras, setExtras] = useState({ barba: false, tintura: false });
  const [recordatorio, setRecordatorio] = useState(true);
  const [nota, setNota] = useState('');
  const [fecha, setFecha] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [snack, setSnack] = useState({ visible: false, text: '' });

  const onConfirm = () => {
    setSnack({ visible: true, text: '✅ ¡Tu cita fue registrada exitosamente!' });
    setTimeout(() => navigation.goBack(), 800);
  };

  return (
    <>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Nueva reserva" />
      </Appbar.Header>

      <View style={styles.container}>
        <Surface style={styles.card} elevation={2}>
          <Text variant="titleMedium">Fecha y hora</Text>
          <Button mode="outlined" onPress={() => setShowPicker(true)} style={{ marginVertical: 8 }}>
            {fecha.toLocaleString()}
          </Button>

          <Text variant="titleMedium" style={{ marginTop: 4 }}>Servicio</Text>
          <SegmentedButtons
            value={servicio}
            onValueChange={setServicio}
            style={{ marginVertical: 8 }}
            buttons={[
              { value: 'corte', label: 'Corte', icon: 'content-cut' },
              { value: 'peinado', label: 'Peinado', icon: 'hair-dryer' },
              { value: 'barba', label: 'Barba', icon: 'human-male' },
            ]}
          />

          <Text variant="titleMedium">Extras</Text>
          <View style={{ flexDirection: 'row', gap: 8, marginVertical: 8, flexWrap: 'wrap' }}>
            <Chip selected={extras.barba} onPress={() => setExtras(e => ({ ...e, barba: !e.barba }))}>
              Afeitado
            </Chip>
            <Chip selected={extras.tintura} onPress={() => setExtras(e => ({ ...e, tintura: !e.tintura }))}>
              Tintura
            </Chip>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 8 }}>
            <Switch value={recordatorio} onValueChange={setRecordatorio} />
            <Text style={{ marginLeft: 8 }}>Recordarme la cita</Text>
          </View>

          <TextInput
            label="Notas (opcional)"
            value={nota}
            onChangeText={setNota}
            multiline
            style={{ marginTop: 8 }}
          />

          <Button mode="contained" style={{ marginTop: 16 }} onPress={onConfirm}>
            Reservar
          </Button>
        </Surface>
      </View>

      <Portal>
        <Dialog visible={showPicker} onDismiss={() => setShowPicker(false)}>
          <Dialog.Title>Selecciona fecha y hora</Dialog.Title>
          <Dialog.Content>
            <DateTimePicker
              value={fecha}
              mode="datetime"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(e, d) => d && setFecha(d)}
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowPicker(false)}>Listo</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <Snackbar visible={snack.visible} onDismiss={() => setSnack({ ...snack, visible: false })}>
        {snack.text}
      </Snackbar>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 16, borderRadius: 16, backgroundColor: 'white' },
});
