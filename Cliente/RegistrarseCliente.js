import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const SERVICIOS = [
  'Plomería',
  'Electricidad',
  'Pintura',
  'Carpintería',
  'Limpieza',
  'Jardinería',
  'Cerrajería',
  'Mudanzas',
];

export default function RegistrarseCliente({ navigation }) {
  const [servicio, setServicio] = useState('');
  const [direccion, setDireccion] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Header azul */}
      <View style={styles.header}>
        <Text style={styles.titulo}>Solo un paso más...</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>

        {/* Dropdown Preferencias */}
        <TouchableOpacity
          style={styles.dropdown}
          activeOpacity={0.85}
          onPress={() => setDropdownOpen(!dropdownOpen)}
        >
          <Text style={[styles.dropdownText, !servicio && styles.placeholder]}>
            {servicio || 'Preferencias de servicios'}
          </Text>
          <Text style={styles.arrow}>{dropdownOpen ? '▲' : '▼'}</Text>
        </TouchableOpacity>

        {dropdownOpen && (
          <View style={styles.dropdownList}>
            {SERVICIOS.map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.dropdownItem}
                onPress={() => {
                  setServicio(item);
                  setDropdownOpen(false);
                }}
              >
                <Text style={styles.dropdownItemText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Input Dirección */}
        <TextInput
          style={styles.input}
          placeholder="Dirección"
          placeholderTextColor="#999"
          value={direccion}
          onChangeText={setDireccion}
        />

        {/* Botón Ingresar */}
        <TouchableOpacity style={styles.boton} activeOpacity={0.85}>
          <Text style={styles.botonTexto}>Ingresar</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F0F0',
  },

  header: {
    backgroundColor: '#1565D8',
    paddingTop: 100,
    paddingBottom: 80,
    paddingHorizontal: 28,
    alignItems: 'center',
  },

  titulo: {
    color: 'white',
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#D0D0D0',
    marginHorizontal: 20,
    marginTop: -40,
    borderRadius: 16,
    padding: 20,
    paddingBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
    zIndex: 10,
  },

  dropdown: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  dropdownText: {
    fontSize: 14,
    color: '#222',
  },

  placeholder: {
    color: '#999',
  },

  arrow: {
    fontSize: 11,
    color: '#555',
  },

  dropdownList: {
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },

  dropdownItem: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },

  dropdownItemText: {
    fontSize: 14,
    color: '#222',
  },

  input: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    color: '#222',
    marginBottom: 20,
  },

  boton: {
    backgroundColor: '#1565D8',
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: 'center',
  },

  botonTexto: {
    color: 'white',
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 0.3,
  },
});