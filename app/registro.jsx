import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
  ScrollView,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import {
  TextInput,
  Button,
  Card,
  Text,
  Avatar,
  Surface,
  Checkbox,
  HelperText,
  Snackbar,
  Chip,
  Switch,
} from "react-native-paper";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function Registro() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    telefono: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [snackVisible, setSnackVisible] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = "El nombre es obligatorio";
    if (!formData.apellido.trim()) newErrors.apellido = "El apellido es obligatorio";
    if (!formData.telefono.trim()) {
      newErrors.telefono = "El teléfono es obligatorio";
    } else if (!/^\d{10}$/.test(formData.telefono)) {
      newErrors.telefono = "Ingresa un número de 10 dígitos";
    }
    if (!formData.email.trim()) {
      newErrors.email = "El email es obligatorio";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email inválido";
    }
    if (!formData.password) {
      newErrors.password = "La contraseña es obligatoria";
    } else if (formData.password.length < 6) {
      newErrors.password = "Mínimo 6 caracteres";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    }
    if (!acceptTerms) {
      newErrors.terms = "Debes aceptar los términos";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) {
      setSnackMessage("Por favor corrige los errores");
      setSnackVisible(true);
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSnackMessage("¡Usuario registrado correctamente! 🎉");
      setSnackVisible(true);

      setTimeout(() => {
        router.replace("/login");
      }, 2000);
    }, 2000);
  };

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      }}
      style={styles.background}
      blurRadius={2}
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.header}>
              <Avatar.Icon size={width * 0.18} icon="account-plus" style={styles.logo} />
              <Text variant="headlineMedium" style={styles.title}>
                Únete a la Familia JCR
              </Text>
              <Text variant="bodyMedium" style={styles.subtitle}>
                Crea tu cuenta y reserva cuando quieras
              </Text>
            </View>

            {/* Form Card */}
            <Card style={styles.card}>
              <Card.Content>
                <Text variant="titleLarge" style={styles.cardTitle}>
                  Registro de Usuario
                </Text>

                {/* Nombre y Apellido */}
                <View style={styles.row}>
                  <View style={styles.halfInput}>
                    <TextInput
                      label="Nombre"
                      value={formData.nombre}
                      onChangeText={(text) => updateField("nombre", text)}
                      mode="outlined"
                      left={<TextInput.Icon icon="account" />}
                      error={!!errors.nombre}
                    />
                    <HelperText type="error" visible={!!errors.nombre}>
                      {errors.nombre}
                    </HelperText>
                  </View>
                  <View style={styles.halfInput}>
                    <TextInput
                      label="Apellido"
                      value={formData.apellido}
                      onChangeText={(text) => updateField("apellido", text)}
                      mode="outlined"
                      error={!!errors.apellido}
                    />
                    <HelperText type="error" visible={!!errors.apellido}>
                      {errors.apellido}
                    </HelperText>
                  </View>
                </View>

                {/* Teléfono */}
                <TextInput
                  label="Teléfono"
                  value={formData.telefono}
                  onChangeText={(text) => updateField("telefono", text)}
                  mode="outlined"
                  left={<TextInput.Icon icon="phone" />}
                  keyboardType="numeric"
                  style={styles.input}
                  error={!!errors.telefono}
                  maxLength={10}
                />
                <HelperText type="error" visible={!!errors.telefono}>
                  {errors.telefono}
                </HelperText>

                {/* Email */}
                <TextInput
                  label="Correo electrónico"
                  value={formData.email}
                  onChangeText={(text) => updateField("email", text)}
                  mode="outlined"
                  left={<TextInput.Icon icon="email" />}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.input}
                  error={!!errors.email}
                />
                <HelperText type="error" visible={!!errors.email}>
                  {errors.email}
                </HelperText>

                {/* Contraseña */}
                <TextInput
                  label="Contraseña"
                  value={formData.password}
                  onChangeText={(text) => updateField("password", text)}
                  secureTextEntry
                  mode="outlined"
                  left={<TextInput.Icon icon="lock" />}
                  style={styles.input}
                  error={!!errors.password}
                />
                <HelperText type="error" visible={!!errors.password}>
                  {errors.password}
                </HelperText>

                {/* Confirmar Contraseña */}
                <TextInput
                  label="Confirmar contraseña"
                  value={formData.confirmPassword}
                  onChangeText={(text) => updateField("confirmPassword", text)}
                  secureTextEntry
                  mode="outlined"
                  left={<TextInput.Icon icon="lock-check" />}
                  style={styles.input}
                  error={!!errors.confirmPassword}
                />
                <HelperText type="error" visible={!!errors.confirmPassword}>
                  {errors.confirmPassword}
                </HelperText>

                {/* Preferencias */}
                <Surface style={styles.preferences}>
                  <Text variant="titleMedium" style={styles.preferencesTitle}>
                    Preferencias
                  </Text>

                  <View style={styles.switchRow}>
                    <Text variant="bodyMedium">Recibir notificaciones</Text>
                    <Switch value={notifications} onValueChange={setNotifications} />
                  </View>

                  <View style={styles.chipContainer}>
                    <Text variant="bodySmall" style={styles.chipLabel}>
                      Servicios de interés:
                    </Text>
                    <Chip icon="scissors-cutting" mode="outlined" style={styles.chip}>
                      Cortes
                    </Chip>
                    <Chip icon="beard" mode="outlined" style={styles.chip}>
                      Barba
                    </Chip>
                    <Chip icon="palette" mode="outlined" style={styles.chip}>
                      Color
                    </Chip>
                  </View>
                </Surface>

                {/* Términos */}
                <View style={styles.termsRow}>
                  <Checkbox
                    status={acceptTerms ? "checked" : "unchecked"}
                    onPress={() => setAcceptTerms(!acceptTerms)}
                    color="#8B4513"
                  />
                  <Text variant="bodySmall" style={styles.termsText}>
                    Acepto los términos y condiciones de uso
                  </Text>
                </View>
                {errors.terms && (
                  <HelperText type="error" visible={true}>
                    {errors.terms}
                  </HelperText>
                )}

                <Button
                  mode="contained"
                  onPress={handleRegister}
                  style={styles.registerButton}
                  disabled={loading}
                  loading={loading}
                >
                  {loading ? "Registrando..." : "Crear Cuenta"}
                </Button>

                <Button mode="text" onPress={() => router.push("/login")} style={styles.loginButton}>
                  ¿Ya tienes cuenta? Inicia sesión
                </Button>
              </Card.Content>
            </Card>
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
          {snackMessage}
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
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  scrollContainer: {
    flexGrow: 1,
    padding: width * 0.05,
    paddingTop: height * 0.05,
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
    textShadowColor: "rgba(0,0,0,0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  subtitle: {
    color: "white",
    textAlign: "center",
    opacity: 0.9,
    textShadowColor: "rgba(0,0,0,0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  card: {
    borderRadius: 15,
    elevation: 8,
    marginBottom: height * 0.03,
    padding: width * 0.02,
  },
  cardTitle: {
    textAlign: "center",
    marginBottom: height * 0.02,
    color: "#333",
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  halfInput: {
    flex: 1,
  },
  input: {
    marginBottom: 8,
  },
  preferences: {
    padding: width * 0.04,
    marginVertical: 10,
    borderRadius: 8,
    backgroundColor: "#f8f8f8",
  },
  preferencesTitle: {
    marginBottom: 10,
    color: "#333",
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  chipContainer: {
    marginTop: 10,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  chipLabel: {
    width: "100%",
    marginBottom: 8,
    color: "#666",
  },
  chip: {
    marginRight: 8,
    marginBottom: 5,
  },
  termsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  termsText: {
    flex: 1,
    marginLeft: 8,
    color: "#666",
  },
  registerButton: {
    marginTop: 20,
    marginBottom: 10,
    paddingVertical: 5,
  },
  loginButton: {
    marginTop: 5,
  },
});
