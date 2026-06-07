import React from "react";
import {
  Modal,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function OfertaRecibidaOverlayCliente({
  visible,
  onClose,
  nombre = "Jonatan Naifeld",
  distancia = "5.7 Km",
  valoracion = "5.00",
  precio = "100.000$",
  extra = "0 - 20.000$",
  foto,
  onChat,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>

          {/* Header */}
          <TouchableOpacity
            style={styles.header}
            onPress={onClose}
          >
            <View style={styles.headerLeft}>
              <View style={styles.iconCircle}>
                <Ionicons
                  name="construct"
                  size={12}
                  color="#000"
                />
              </View>

              <View>
                <Text style={styles.estado}>
                  TRABAJO EN CURSO
                </Text>

                <Text style={styles.titulo}>
                  REPARACIÓN DE PLOMERÍA
                </Text>
              </View>
            </View>

            <Ionicons
              name="chevron-down"
              size={24}
              color="#000"
            />
          </TouchableOpacity>

          {/* Contenido */}
          <View style={styles.content}>

            <View style={styles.topSection}>
              <Image
                source={{
                  uri:
                    foto ||
                    "https://picsum.photos/200",
                }}
                style={styles.avatar}
              />

              <Text style={styles.distancia}>
                {distancia}
              </Text>
            </View>

            <Text style={styles.nombre}>
              {nombre}
            </Text>

            <View style={styles.ratingRow}>
              <Text style={styles.rating}>
                {valoracion}
              </Text>

              <Ionicons
                name="star"
                size={20}
                color="#000"
              />
            </View>

            <View style={styles.extraContainer}>
              <Text style={styles.extraLabel}>
                Costo extra posible
              </Text>

              <Text style={styles.extra}>
                {extra}
              </Text>
            </View>

            <Text style={styles.precio}>
              Precio: ${precio}
            </Text>

            <TouchableOpacity
              style={styles.chatButton}
              onPress={onChat}
            >
              <Ionicons
                name="chatbox-outline"
                size={24}
                color="#FFF"
              />
              <Text style={styles.chatText}>
                Chat
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </View>
    </Modal>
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
    backgroundColor: "#ffbb00",
    borderRadius: 14,
    overflow: "hidden",
  },

  header: {
    height: 55,
    paddingHorizontal: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#D8AF3A",
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#E0B63F",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },

  estado: {
    fontSize: 8,
    fontWeight: "700",
  },

  titulo: {
    fontSize: 20,
    fontWeight: "900",
  },

  content: {
    padding: 16,
  },

  topSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  avatar: {
    width: 65,
    height: 65,
    borderRadius: 33,
    borderWidth: 3,
    borderColor: "#7EC8FF",
  },

  distancia: {
    fontSize: 32,
    fontWeight: "300",
  },

  nombre: {
    marginTop: 12,
    fontSize: 20,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  rating: {
    fontSize: 34,
    marginRight: 6,
  },

  extraContainer: {
    position: "absolute",
    right: 20,
    top: 75,
    alignItems: "center",
  },

  extraLabel: {
    fontSize: 10,
  },

  extra: {
    fontSize: 18,
  },

  precio: {
    marginTop: 20,
    fontSize: 26,
    fontWeight: "400",
  },

  chatButton: {
    position: "absolute",
    right: 8,
    bottom: 8,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#0D47C7",
    justifyContent: "center",
    alignItems: "center",
  },

  chatText: {
    color: "#FFF",
    fontSize: 8,
    marginTop: -2,
  },
});