import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
  Dimensions,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import {
  TextInput,
  Button,
  Text,
  Card,
  Avatar,
  Surface,
  Chip,
  Snackbar,
} from "react-native-paper";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [snackVisible, setSnackVisible] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      setSnackVisible(true);
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      if (email === "admin@gmail.com" && password === "1234") {
        router.push("/home");
      } else {
        alert("Correo o contraseña incorrectos");
      }
    }, 1500);
  };

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      }}
      style={styles.background}
      blurRadius={3}
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
          >
            <Surface style={styles.container}>
              {/* Header */}
              <View style={styles.header}>
                <Avatar.Icon
                  size={width * 0.2}
                  icon="scissors-cutting"
                  style={styles.logo}
                />
                <Text variant="headlineMedium" style={styles.title}>
                  Barbería JCR
                </Text>
                <Text variant="bodyLarge" style={styles.subtitle}>
                  Donde el estilo se encuentra con la tradición
                </Text>
              </View>

              {/* Login Card */}
              <Card style={styles.card}>
                <Card.Content>
                  <Text variant="titleLarge" style={styles.cardTitle}>
                    Iniciar Sesión
                  </Text>

                  <TextInput
                    label="Correo electrónico"
                    value={email}
                    onChangeText={setEmail}
                    mode="outlined"
                    left={<TextInput.Icon icon="email" />}
                    style={styles.input}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />

                  <TextInput
                    label="Contraseña"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    mode="outlined"
                    left={<TextInput.Icon icon="lock" />}
                    style={styles.input}
                  />

                  {/* Datos de prueba */}
                  <Surface style={styles.testData}>
                    <Text variant="labelSmall" style={styles.testLabel}>
                      Datos de prueba:
                    </Text>
                    <Chip icon="account" compact style={styles.chip}>
                      admin@gmail.com
                    </Chip>
                    <Chip icon="lock" compact style={styles.chip}>
                      1234
                    </Chip>
                  </Surface>

                  <Button
                    mode="contained"
                    onPress={handleLogin}
                    style={styles.loginButton}
                    disabled={loading}
                    loading={loading}
                  >
                    {loading ? "Ingresando..." : "Ingresar"}
                  </Button>

                  <Button
                    mode="text"
                    onPress={() => router.push("/registro")}
                    style={styles.registerButton}
                  >
                    ¿No tienes cuenta? Regístrate
                  </Button>
                </Card.Content>
              </Card>

              {/* Footer */}
              <View style={styles.footer}>
                <Text variant="bodySmall" style={styles.footerText}>
                  🕒 Horarios: Lun-Sáb 8:00 AM - 8:00 PM
                </Text>
                <Text variant="bodySmall" style={styles.footerText}>
                  📍 Calle 123 #45-67, Bogotá
                </Text>
              </View>
            </Surface>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Snackbar */}
        <Snackbar
          visible={snackVisible}
          onDismiss={() => setSnackVisible(false)}
          duration={3000}
          action={{
            label: "OK",
            onPress: () => setSnackVisible(false),
          }}
        >
          Por favor completa todos los campos
        </Snackbar>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width,
    height,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: width * 0.05,
    backgroundColor: "transparent",
  },
  header: {
    alignItems: "center",
    marginBottom: height * 0.03,
  },
  logo: {
    backgroundColor: "#8B4513",
    marginBottom: 10,
  },
  title: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  subtitle: {
    color: "white",
    textAlign: "center",
    opacity: 0.9,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    padding: 10,
    borderRadius: 15,
    elevation: 8,
  },
  cardTitle: {
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  input: {
    marginBottom: 15,
  },
  testData: {
    padding: 10,
    marginVertical: 10,
    borderRadius: 8,
    backgroundColor: "#f5f5f5",
  },
  testLabel: {
    marginBottom: 5,
    fontWeight: "bold",
  },
  chip: {
    marginRight: 5,
    marginBottom: 5,
  },
  loginButton: {
    marginTop: 20,
    marginBottom: 10,
    paddingVertical: 5,
  },
  registerButton: {
    marginTop: 5,
  },
  footer: {
    marginTop: height * 0.04,
    alignItems: "center",
  },
  footerText: {
    color: "white",
    textAlign: "center",
    marginVertical: 2,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
});
