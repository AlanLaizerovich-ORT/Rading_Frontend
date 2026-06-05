import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const CATEGORIAS = [
  'Plomería',
  'Electricidad',
  'Pintura',
  'Carpintería',
  'Limpieza',
  'Jardinería',
  'Cerrajería',
  'Mudanzas',
];

function InputField({ placeholder, value, onChangeText, multiline, numberOfLines }) {
  return (
    <TextInput
      style={[styles.input, multiline && styles.inputMultiline]}
      placeholder={placeholder}
      placeholderTextColor="#999"
      value={value}
      onChangeText={onChangeText}
      multiline={multiline}
      numberOfLines={numberOfLines}
      textAlignVertical={multiline ? 'top' : 'center'}
    />
  );
}

function Checkbox({ label, labelStyle, checked, onToggle }) {
  return (
    <TouchableOpacity style={styles.checkboxRow} onPress={onToggle} activeOpacity={0.7}>
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <Text style={[styles.checkboxLabel, labelStyle]}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function RegistrarseTrabajador({ navigation }) {
  const [categoria, setCategoria] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [descripcion, setDescripcion] = useState('');
  const [zona, setZona] = useState('');
  const [disponibilidad, setDisponibilidad] = useState('');
  const [identidad, setIdentidad] = useState('');
  const [titular, setTitular] = useState('');
  const [banco, setBanco] = useState('');
  const [cbu, setCbu] = useState('');
  const [mayorEdad, setMayorEdad] = useState(false);
  const [terminos, setTerminos] = useState(false);

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Header azul */}
      <View style={styles.header} />

      {/* Card principal */}
      <View style={styles.card}>

        {/* Sección Datos laborales */}
        <Text style={styles.sectionTitle}>Datos laborales</Text>

        {/* Dropdown Categoría */}
        <TouchableOpacity
          style={styles.dropdown}
          activeOpacity={0.85}
          onPress={() => setDropdownOpen(!dropdownOpen)}
        >
          <Text style={[styles.dropdownText, !categoria && styles.placeholder]}>
            {categoria || 'Categoría de servicio'}
          </Text>
          <Text style={styles.arrow}>{dropdownOpen ? '▲' : '▼'}</Text>
        </TouchableOpacity>

        {dropdownOpen && (
          <View style={styles.dropdownList}>
            {CATEGORIAS.map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.dropdownItem}
                onPress={() => { setCategoria(item); setDropdownOpen(false); }}
              >
                <Text style={styles.dropdownItemText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <Text style={styles.fieldLabel}>Descripción de habilidades / experiencia</Text>
        <InputField
          placeholder=""
          value={descripcion}
          onChangeText={setDescripcion}
          multiline
          numberOfLines={4}
        />

        <InputField placeholder="Zona de trabajo" value={zona} onChangeText={setZona} />
        <InputField placeholder="Disponibilidad horaria" value={disponibilidad} onChangeText={setDisponibilidad} />

        {/* Sección Identidad */}
        <Text style={[styles.sectionTitle, { marginTop: 10 }]}>Identidad</Text>
        <InputField placeholder="" value={identidad} onChangeText={setIdentidad} />

        {/* Sección Banco */}
        <Text style={[styles.sectionTitle, { marginTop: 10 }]}>Banco</Text>
        <InputField placeholder="Nombre del titular de cuenta" value={titular} onChangeText={setTitular} />
        <InputField placeholder="Banco" value={banco} onChangeText={setBanco} />
        <InputField placeholder="CBU / IBAN / Número de cuenta" value={cbu} onChangeText={setCbu} />

        {/* Checkboxes */}
        <Checkbox
          label="Confirmo que tengo dieciocho años o más"
          checked={mayorEdad}
          onToggle={() => setMayorEdad(!mayorEdad)}
        />
        <Checkbox
          label="Acepto términos y condiciones"
          labelStyle={styles.termsLink}
          checked={terminos}
          onToggle={() => setTerminos(!terminos)}
        />

        {/* Botón */}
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
    height: 120,
  },

  card: {
    backgroundColor: '#C8C8C8',
    marginHorizontal: 16,
    marginTop: -40,
    borderRadius: 16,
    padding: 20,
    paddingBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
    marginBottom: 40,
  },

  sectionTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
  },

  fieldLabel: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
    marginTop: 4,
  },

  input: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: '#222',
    marginBottom: 10,
  },

  inputMultiline: {
    height: 90,
    paddingTop: 10,
  },

  dropdown: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 11,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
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
    marginBottom: 10,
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

  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#1565D8',
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  checkboxChecked: {
    backgroundColor: '#1565D8',
  },

  checkmark: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },

  checkboxLabel: {
    color: 'white',
    fontSize: 13,
    flex: 1,
  },

  termsLink: {
    color: '#1565D8',
    fontWeight: '700',
  },

  boton: {
    backgroundColor: '#1565D8',
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 8,
  },

  botonTexto: {
    color: 'white',
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 0.3,
  },
});