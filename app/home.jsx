import React, { useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
} from "react-native";
import {
  Provider as PaperProvider,
  ActivityIndicator,
  Appbar,
  Avatar,
  Badge,
  BottomNavigation,
  Chip,
  Dialog,
  Drawer,
  FAB,
  List,
  Searchbar,
  SegmentedButtons,
  Snackbar,
  Surface,
  Switch,
  Tooltip,
  TouchableRipple,
  Card,
  Button,
  Text,
  TextInput,
  Portal,
  Divider,
} from "react-native-paper";

const PeluqueriaApp = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const services = [
    { id: 1, name: "Corte de Cabello", price: "$25", duration: "30 min", description: "Corte profesional personalizado" },
    { id: 2, name: "Tinte y Color", price: "$45", duration: "90 min", description: "Coloración completa con productos premium" },
    { id: 3, name: "Peinado de Evento", price: "$35", duration: "60 min", description: "Peinados elegantes para ocasiones especiales" },
    { id: 4, name: "Tratamiento Capilar", price: "$30", duration: "45 min", description: "Hidratación y reparación profunda" },
    { id: 5, name: "Barba y Bigote", price: "$15", duration: "20 min", description: "Arreglo y diseño de barba profesional" },
    { id: 6, name: "Manicure", price: "$20", duration: "40 min", description: "Cuidado completo de uñas" },
  ];

  const horarios = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
  const fechas = ["Hoy", "Mañana", "15 Sep", "16 Sep", "17 Sep"];

  const routes = [
    { key: "home", title: "Inicio", focusedIcon: "home" },
    { key: "services", title: "Servicios", focusedIcon: "content-cut" },
    { key: "reservas", title: "Reservar", focusedIcon: "calendar-plus" },
    { key: "profile", title: "Perfil", focusedIcon: "account" },
  ];

  const handleReserva = () => {
    if (selectedService && selectedDate && selectedTime) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setSnackbarVisible(true);
        setSelectedService("");
        setSelectedDate("");
        setSelectedTime("");
      }, 2000);
    }
  };

  /** -------- Pantalla Inicio ---------- */
  const HomeScreen = () => (
    <ScrollView style={styles.container}>
      <Card style={styles.heroCard}>
        <Card.Content style={styles.heroContent}>
          <Text variant="headlineLarge" style={styles.heroTitle}>
            Salón de Belleza Elite
          </Text>
          <Text variant="bodyLarge" style={styles.heroSubtitle}>
            Tu belleza es nuestra pasión
          </Text>
          <Button
            mode="contained"
            style={styles.heroButton}
            onPress={() => setActiveTab(2)}
          >
            Reservar Cita
          </Button>
        </Card.Content>
      </Card>

      <Text variant="titleLarge" style={styles.sectionTitle}>
        Servicios Destacados
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {services.slice(0, 3).map((service) => (
          <Card key={service.id} style={styles.serviceCard}>
            <Card.Content>
              <Avatar.Icon size={50} icon="content-cut" style={{ marginBottom: 10 }} />
              <Text variant="titleMedium">{service.name}</Text>
              <Text>{service.price}</Text>
              <Chip style={styles.durationChip}>{service.duration}</Chip>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>

      <Text variant="titleLarge" style={styles.sectionTitle}>
        Horarios de Atención
      </Text>
      <Surface style={styles.scheduleCard}>
        <List.Item title="Lunes - Viernes" description="9:00 AM - 7:00 PM" left={() => <Avatar.Icon size={32} icon="clock" />} />
        <Divider />
        <List.Item title="Sábados" description="9:00 AM - 6:00 PM" left={() => <Avatar.Icon size={32} icon="clock" />} />
        <Divider />
        <List.Item title="Domingos" description="10:00 AM - 4:00 PM" left={() => <Avatar.Icon size={32} icon="clock" />} />
      </Surface>
    </ScrollView>
  );

  /** -------- Pantalla Servicios ---------- */
  const ServicesScreen = () => (
    <ScrollView style={styles.container}>
      <Searchbar
        placeholder="Buscar servicios..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      <Text variant="titleLarge" style={styles.sectionTitle}>
        Nuestros Servicios
      </Text>

      {services.map((service) => (
        <Card key={service.id} style={styles.fullServiceCard}>
          <Card.Content>
            <Text variant="titleMedium">{service.name}</Text>
            <Text>{service.description}</Text>
            <View style={{ flexDirection: "row", marginTop: 5 }}>
              <Chip style={styles.priceChip}>{service.price}</Chip>
              <Chip style={styles.durationChip}>{service.duration}</Chip>
            </View>
          </Card.Content>
          <Card.Actions>
            <Button
              mode="contained"
              onPress={() => {
                setSelectedService(service.name);
                setActiveTab(2);
              }}
            >
              Reservar
            </Button>
          </Card.Actions>
        </Card>
      ))}
    </ScrollView>
  );

  /** -------- Pantalla Reservas ---------- */
  const ReservasScreen = () => (
    <ScrollView style={styles.container}>
      <Text variant="titleLarge" style={styles.sectionTitle}>
        Hacer una Reserva
      </Text>

      <Text variant="titleMedium" style={styles.stepTitle}>
        1. Selecciona un Servicio
      </Text>
      <View style={styles.rowWrap}>
        {services.map((service) => (
          <Chip
            key={service.id}
            selected={selectedService === service.name}
            onPress={() => setSelectedService(service.name)}
            style={[styles.serviceChip, selectedService === service.name && styles.selectedChip]}
          >
            {service.name}
          </Chip>
        ))}
      </View>

      <Text variant="titleMedium" style={styles.stepTitle}>
        2. Elige una Fecha
      </Text>
      <View style={styles.rowWrap}>
        {fechas.map((fecha) => (
          <Chip
            key={fecha}
            selected={selectedDate === fecha}
            onPress={() => setSelectedDate(fecha)}
            style={[styles.serviceChip, selectedDate === fecha && styles.selectedChip]}
          >
            {fecha}
          </Chip>
        ))}
      </View>

      <Text variant="titleMedium" style={styles.stepTitle}>
        3. Elige una Hora
      </Text>
      <View style={styles.rowWrap}>
        {horarios.map((hora) => (
          <Chip
            key={hora}
            selected={selectedTime === hora}
            onPress={() => setSelectedTime(hora)}
            style={[styles.serviceChip, selectedTime === hora && styles.selectedChip]}
          >
            {hora}
          </Chip>
        ))}
      </View>

      <Button
        mode="contained"
        style={styles.reserveButton}
        onPress={handleReserva}
        loading={loading}
      >
        Confirmar Reserva
      </Button>
    </ScrollView>
  );

  /** -------- Pantalla Perfil ---------- */
  const ProfileScreen = () => (
    <ScrollView style={styles.container}>
      <Card style={styles.fullServiceCard}>
        <Card.Content style={{ alignItems: "center" }}>
          <Avatar.Icon size={80} icon="account" />
          <Text variant="titleLarge" style={{ marginTop: 10, fontWeight: "bold" }}>
            Usuario Demo
          </Text>
          <Text>usuario@correo.com</Text>
          <Badge style={{ marginTop: 10 }}>Premium</Badge>
        </Card.Content>
      </Card>
    </ScrollView>
  );

  /** -------- Escenas ---------- */
  const renderScene = BottomNavigation.SceneMap({
    home: HomeScreen,
    services: ServicesScreen,
    reservas: ReservasScreen,
    profile: ProfileScreen,
  });

  return (
    <PaperProvider>
      <BottomNavigation
        navigationState={{ index: activeTab, routes }}
        onIndexChange={setActiveTab}
        renderScene={renderScene}
        barStyle={{ backgroundColor: "#111827" }}
        activeColor="#b91c1c"
        inactiveColor="#9ca3af"
      />

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
      >
        ✅ Su cita fue registrada con éxito
      </Snackbar>
    </PaperProvider>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 16 },
  heroCard: { marginBottom: 20, borderRadius: 16, backgroundColor: "#1f2937" },
  heroContent: { alignItems: "center" },
  heroTitle: { color: "white", fontWeight: "bold", textAlign: "center" },
  heroSubtitle: { color: "#e5e7eb", textAlign: "center", marginVertical: 5 },
  heroButton: { marginTop: 10, backgroundColor: "#b91c1c" },
  sectionTitle: { marginVertical: 10, fontWeight: "bold" },
  serviceCard: { marginRight: 10, borderRadius: 12, width: 180 },
  scheduleCard: { borderRadius: 12, marginTop: 10 },
  fullServiceCard: { marginVertical: 8, borderRadius: 12 },
  rowWrap: { flexDirection: "row", flexWrap: "wrap", marginVertical: 8 },
  serviceChip: { margin: 4 },
  selectedChip: { backgroundColor: "#b91c1c" },
  reserveButton: { marginTop: 20, backgroundColor: "#b91c1c" },
  durationChip: { marginTop: 5 },
  priceChip: { marginRight: 5 },
  stepTitle: { marginTop: 10, fontWeight: "bold" },
});

export default PeluqueriaApp;
