import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function FiltroOverlayTrabajdor({
  visible,
  onClose,
  onReset,
}) {
  const [maniana, setManiana] = useState(true);
  const [tarde, setTarde] = useState(false);
  const [noche, setNoche] = useState(true);
const [showFiltro, setShowFiltro] = useState(false);
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          
          {/* Cerrar */}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
          >
            <Ionicons
              name="close"
              size={30}
              color="#000"
            />
          </TouchableOpacity>

          <Text style={styles.title}>
            Ordenado por:
          </Text>

          {/* Tipo pago */}
          <View style={styles.row}>
            <Text style={styles.label}>
              Tipo de pago:
            </Text>

            <TouchableOpacity style={styles.dropdown}>
              <Text>Dropdown</Text>

              <Ionicons
                name="chevron-down"
                size={18}
                color="#1E55C8"
              />
            </TouchableOpacity>
          </View>

          {/* Distancia */}
          <View style={styles.row}>
            <Text style={styles.label}>
              Distancia:
            </Text>

            <TextInput
              style={styles.kmInput}
              value="1"
            />

            <Text style={styles.km}>Km</Text>

            <TextInput
              style={styles.kmInput}
              value="3"
            />

            <Text style={styles.km}>Km</Text>
          </View>

          {/* Horario */}
          <Text style={styles.subtitle}>
            Horario
          </Text>

          <HorarioItem
            icon="sunny-outline"
            texto="Mañana"
            activo={maniana}
            onPress={() => setManiana(!maniana)}
          />

          <HorarioItem
            icon="sunny-outline"
            texto="Tarde"
            activo={tarde}
            onPress={() => setTarde(!tarde)}
          />

          <HorarioItem
            icon="moon-outline"
            texto="Noche"
            activo={noche}
            onPress={() => setNoche(!noche)}
          />

          {/* Botón */}
          <TouchableOpacity
            style={styles.resetButton}
            onPress={onReset}
          >
            <Text style={styles.resetText}>
              Restablecer
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

function HorarioItem({
  icon,
  texto,
  activo,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.horarioCard}
      onPress={onPress}
    >
      <View style={styles.horarioLeft}>
        <Ionicons
          name={icon}
          size={22}
          color="#1E55C8"
        />

        <Text style={styles.horarioText}>
          {texto}
        </Text>
      </View>

      <View
        style={[
          styles.circle,
          activo && styles.circleActive,
        ]}
      >
        {activo && (
          <Ionicons
            name="checkmark"
            size={16}
            color="#FFF"
          />
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    width: "92%",
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    padding: 15,
  },

  closeButton: {
    alignSelf: "flex-start",
  },

  title: {
    fontSize: 34,
    fontWeight: "700",
    color: "#1E55C8",
    marginBottom: 15,
  },

  subtitle: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1E55C8",
    marginVertical: 15,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  label: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1E55C8",
    marginRight: 10,
  },

  dropdown: {
    flex: 1,
    height: 40,
    backgroundColor: "#E6E6EA",
    borderRadius: 20,
    paddingHorizontal: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  kmInput: {
    width: 65,
    height: 35,
    backgroundColor: "#E6E6EA",
    borderRadius: 15,
    textAlign: "center",
    marginHorizontal: 5,
  },

  km: {
    color: "#1E55C8",
    fontWeight: "700",
  },

  horarioCard: {
    height: 55,
    backgroundColor: "#FFF",
    borderRadius: 12,
    marginBottom: 10,
    paddingHorizontal: 15,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    borderWidth: 1,
    borderColor: "#DDD",
  },

  horarioLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  horarioText: {
    marginLeft: 10,
    fontSize: 16,
  },

  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#BBB",
  },

  circleActive: {
    backgroundColor: "#1E55C8",
    borderColor: "#1E55C8",
    justifyContent: "center",
    alignItems: "center",
  },

  resetButton: {
    backgroundColor: "#1E55C8",
    height: 50,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
  },

  resetText: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "700",
  },
});