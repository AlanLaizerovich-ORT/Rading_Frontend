import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const trabajos = [
  {
    id: "1",
    nombre: "Rodrigo Perez",
    categoria: "Plomería",
    horario: "17:30",
    distancia: "1.2km",
    precio: "23.000$",
    rating: "3",
  },
  {
    id: "2",
    nombre: "Rodrigo Perez",
    categoria: "Plomería",
    horario: "17:30",
    distancia: "1.2km",
    precio: "23.000$",
    rating: "5",
  },
  {
    id: "3",
    nombre: "Rodrigo Perez",
    categoria: "Plomería",
    horario: "17:30",
    distancia: "1.2km",
    precio: "23.000$",
    rating: "3",
  },
  {
    id: "4",
    nombre: "Rodrigo Perez",
    categoria: "Plomería",
    horario: "17:30",
    distancia: "1.2km",
    precio: "23.000$",
    rating: "4",
  },
];

const TrabajoCard = ({ item }) => {
  return (
    <View style={styles.card}>
      {/* Foto botón */}
      <TouchableOpacity
        style={styles.profileButton}
        onPress={() => {
          // navegación futura
        }}
      />
    
      <View style={styles.infoContainer}>
        <View style={styles.row}>
          <Text style={styles.atributes}>Categoría:</Text>
          <Text style={styles.atributes}>Horario:</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.value}>{item.categoria}</Text>
          <Text style={styles.value}>{item.horario}</Text>
        </View>

        <View style={styles.rowBottom}>
          <Text style={styles.bottomText}>
            <Text style={styles.atributes}>Rating:</Text> {item.rating} ⭐
          </Text>

          <Text style={styles.bottomText}>
            <Text style={styles.atributes}>Fijo:</Text> {item.precio}
          </Text>
        </View>
      </View>

      <Text style={styles.nombre}>{item.nombre}</Text>
    </View>
  );
};

export default function BusquedaTrabajos({navigation}) {
  return (
    
     
    <View style={styles.container}>
      {/* Buscador */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={24} color="#000" />

        <TextInput
          placeholder="¿Qué prefiere? Ej: precio, ubi, etc"
          style={styles.input}
        />

        <TouchableOpacity>
          <Ionicons name="options-outline" size={22} color="#666" />
        </TouchableOpacity>
      </View>

      <Text style={styles.titulo}>Trabajos Realizados</Text>

      <FlatList
        data={trabajos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TrabajoCard item={item} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ECECEC",
    paddingHorizontal: 15,
    paddingTop: 20,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderWidth: 2,
    borderColor: "#0094FF",
    borderRadius: 4,
    paddingHorizontal: 10,
    height: 55,
  },

  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
  },

  titulo: {
    marginTop: 20,
    marginBottom: 15,
    fontSize: 24,
    fontWeight: "700",
    color: "#1D4ED8",
  },

  card: {
    flexDirection: "row",
    backgroundColor: '#1565D8',
    borderRadius: 12,
    marginBottom: 15,
    overflow: "hidden",
    position: "relative",
    minHeight: 100,
  },
  atributes:{

    fontSize: 20,
    fontWeight: "700",
     color: "#ffffff",
     marginBottom: 7

  },

  nombre: {
    
    position: "absolute",
    top: 5,
    left: 8,
    fontSize: 11,
    color: "#ffffff",
  },

  profileButton: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    backgroundColor: "#D9D9D9",
    margin: 25,
    alignSelf: "center",
  },

  infoContainer: {
    flex: 1,
    justifyContent: "center",
    paddingRight: 12,
  },

  row: {
    
    flexDirection: "row",
    justifyContent: "space-between",
  },

  rowBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  label: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 18,
  },

  value: {
    color: "#FFF",
    fontSize: 18,
  },

  bottomText: {
    color: "#FFF",
    fontSize: 18,
  },
});