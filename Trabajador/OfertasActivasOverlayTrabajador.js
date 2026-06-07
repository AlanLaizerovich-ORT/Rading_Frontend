import React from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function OfertasActivasOverlayTrabajador({
  visible,
  onClose,
  ofertas = [],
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
              <Text style={styles.title}>Ofertas activas</Text>
              <View style={styles.indicator} />
            </View>

            <Ionicons
              name="chevron-down"
              size={24}
              color="#000"
            />
          </TouchableOpacity>

          {/* Lista de ofertas */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 10 }}
          >
            {ofertas.map((oferta) => (
              <View
                key={oferta.id}
                style={styles.card}
              >
                <View style={styles.left}>
                  <Text style={styles.nombre}>
                    {oferta.nombre}
                  </Text>

                  <Image
                    source={{ uri: oferta.foto }}
                    style={styles.avatar}
                  />
                </View>

                <View style={styles.right}>
                  <View style={styles.row}>
                    <Text style={styles.label}>
                      Categoría:
                    </Text>

                    <Text style={styles.label}>
                      Horario:
                    </Text>
                  </View>

                  <View style={styles.row}>
                    <Text style={styles.value}>
                      {oferta.categoria}
                    </Text>

                    <Text style={styles.value}>
                      {oferta.horario}
                    </Text>
                  </View>

                  <View style={styles.rowBottom}>
                    <Text>
                      <Text style={styles.label}>
                        Distancia:
                      </Text>{" "}
                      {oferta.distancia}
                    </Text>

                    <Text>
                      <Text style={styles.label}>
                        Fijo:
                      </Text>{" "}
                      {oferta.precio}
                    </Text>
                  </View>
                </View>
              </View>
            ))}

            {/* Aviso */}
            <View style={styles.notice}>
              <Text style={styles.noticeText}>
                El pago queda retenido en la app hasta
                que confirmes que el trabajo fue
                completado.
              </Text>
            </View>
          </ScrollView>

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
    borderRadius: 16,
    padding: 12,
    maxHeight: "80%",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  title: {
    fontWeight: "700",
    fontSize: 18,
  },

  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#D4E76C",
    marginLeft: 8,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#be982e",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#7A5D00",
    marginBottom: 10,
    overflow: "hidden",
  },

  left: {
    width: 90,
    alignItems: "center",
    paddingVertical: 8,
  },

  nombre: {
    fontSize: 14,
    marginBottom: 4,
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
  },

  right: {
    flex: 1,
    padding: 10,
    justifyContent: "center",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  rowBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  label: {
    fontWeight: "bold",
    fontSize: 18,
  },

  value: {
    fontSize: 16,
  },

  notice: {
    backgroundColor: "#D9D9D9",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#666",
    padding: 16,
    marginTop: 5,
  },

  noticeText: {
    textAlign: "center",
    color: "#666",
    fontSize: 13,
  },
});