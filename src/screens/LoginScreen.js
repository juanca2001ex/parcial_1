import React, { useState } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import {
  Appbar, TextInput, Button, Snackbar, Text, ActivityIndicator, Surface
} from 'react-native-paper';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [snack, setSnack] = useState({ visible: false, text: '' });

  const onSubmit = async () => {
    try {
      setBusy(true);
      await login({ email, password });
      setSnack({ visible: true, text: '¡Inicio de sesión exitoso!' });
    } catch (e) {
      setSnack({ visible: true, text: e.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="Tu Peluquería" subtitle="Iniciar sesión" />
      </Appbar.Header>

      <View style={styles.container}>
        <Surface style={styles.card} elevation={4}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900' }}
            style={styles.hero}
          />
          <Text variant="titleLarge" style={{ textAlign: 'center', marginBottom: 12 }}>
            Bienvenido
          </Text>
          <TextInput
            label="Correo electrónico"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
          <TextInput
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
          />
          <Button mode="contained" onPress={onSubmit} disabled={busy}>
            Entrar
          </Button>

          {busy ? <ActivityIndicator style={{ marginTop: 12 }} /> : null}

          <Button onPress={() => navigation.navigate('Register')} style={{ marginTop: 8 }}>
            ¿No tienes cuenta? Regístrate
          </Button>
        </Surface>
      </View>

      <Snackbar
        visible={snack.visible}
        onDismiss={() => setSnack({ ...snack, visible: false })}
        duration={2000}
      >
        {snack.text}
      </Snackbar>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  card: { borderRadius: 16, padding: 16, backgroundColor: 'white' },
  hero: { height: 140, borderRadius: 12, marginBottom: 16 },
  input: { marginBottom: 12 },
});
