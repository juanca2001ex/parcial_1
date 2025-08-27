import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Appbar, TextInput, Button, Snackbar, Dialog, Portal, Text, Surface, TouchableRipple
} from 'react-native-paper';
import { useAuth } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [snack, setSnack] = useState({ visible: false, text: '' });
  const [confirm, setConfirm] = useState(false);

  const onRegister = async () => {
    try {
      await register(form);
      setSnack({ visible: true, text: '✅ Registro exitoso. Ahora inicia sesión.' });
      setConfirm(false);
      setTimeout(() => navigation.navigate('Login'), 1000);
    } catch (e) {
      setSnack({ visible: true, text: e.message });
      setConfirm(false);
    }
  };

  return (
    <>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Crear cuenta" />
      </Appbar.Header>

      <View style={styles.container}>
        <Surface style={styles.card} elevation={3}>
          <TextInput label="Nombre completo" value={form.name}
            onChangeText={(v) => setForm({ ...form, name: v })} style={styles.input} />
          <TextInput label="Correo" value={form.email}
            onChangeText={(v) => setForm({ ...form, email: v })} style={styles.input}
            autoCapitalize="none" keyboardType="email-address" />
          <TextInput label="Contraseña" value={form.password}
            onChangeText={(v) => setForm({ ...form, password: v })} style={styles.input}
            secureTextEntry />

          <TouchableRipple onPress={() => setConfirm(true)} borderless>
            <Button mode="contained">Registrarme</Button>
          </TouchableRipple>

          <Button onPress={() => navigation.navigate('Login')} style={{ marginTop: 8 }}>
            Ya tengo cuenta
          </Button>
        </Surface>
      </View>

      <Portal>
        <Dialog visible={confirm} onDismiss={() => setConfirm(false)}>
          <Dialog.Title>Confirmar registro</Dialog.Title>
          <Dialog.Content>
            <Text>¿Deseas crear tu cuenta con estos datos?</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setConfirm(false)}>Cancelar</Button>
            <Button onPress={onRegister}>Confirmar</Button>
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
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  card: { borderRadius: 16, padding: 16, backgroundColor: 'white' },
  input: { marginBottom: 12 },
});
