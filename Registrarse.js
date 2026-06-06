import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';

function InputField({ label, placeholder, secureTextEntry, keyboardType }) {
  return (
    <View style={inputStyles.wrapper}>
      <Text style={inputStyles.label}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#999999"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        style={inputStyles.input}
        autoCapitalize="none"
      />
      <View style={inputStyles.underline} />
    </View>
  );
}

const inputStyles = StyleSheet.create({
  wrapper: { marginBottom: 18 },
  label: { color: '#4A5568', fontSize: 11, fontWeight: '600', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 4 },
  input: { color: '#1A202C', fontSize: 15, paddingVertical: Platform.OS === 'ios' ? 10 : 6 },
  underline: { height: 1, backgroundColor: 'rgba(0, 0, 0, 0.15)' },
});

export default function Registrarse({ route, navigation }) {
  const { tipo } = route.params || { tipo: 'cliente' };

  const manejarFlujoDestino = () => {
    if (tipo === 'trabajador') {
      navigation.navigate('RegistrarseTrabajador');
    } else {
      navigation.navigate('RegistrarseCliente');
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.tagline}>¡Bienvenido!</Text>
          <Text style={styles.subtitle}>Creá tu cuenta de {tipo}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.sectionHeader}><View style={styles.sectionDot} /><Text style={styles.sectionTitle}>Identidad</Text></View>
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 10 }}><InputField label="Nombre" placeholder="Juan" /></View>
            <View style={{ flex: 1 }}><InputField label="Apellido" placeholder="García" /></View>
          </View>
          <InputField label="DNI / Documento" placeholder="00.000.000" keyboardType="numeric" />
          <InputField label="Fecha de nacimiento" placeholder="DD / MM / AAAA" />

          <View style={[styles.sectionHeader, { marginTop: 8 }]}><View style={styles.sectionDot} /><Text style={styles.sectionTitle}>Contacto</Text></View>
          <InputField label="Correo electrónico" placeholder="correo@ejemplo.com" keyboardType="email-address" />
          <InputField label="Número de teléfono" placeholder="+54 9 11 0000-0000" keyboardType="phone-pad" />
          <InputField label="Dirección" placeholder="Av. Siempre Viva 123" />

          <View style={[styles.sectionHeader, { marginTop: 8 }]}><View style={styles.sectionDot} /><Text style={styles.sectionTitle}>Seguridad</Text></View>
          <InputField label="Contraseña" placeholder="Mínimo 8 caracteres" secureTextEntry />
          <View style={{ marginBottom: 8 }}>
            <InputField label="Repetir contraseña" placeholder="Confirmá tu clave" secureTextEntry />
          </View>

          {/* Sección de Términos y Privacidad como botones */}
          <View style={styles.termsContainer}>
            <Text style={styles.termsText}>Al registrarte aceptás nuestros </Text>
            <View style={styles.termsLinkRow}>
              <TouchableOpacity onPress={() => navigation.navigate('Terminos')}>
                <Text style={styles.termsLink}>Términos</Text>
              </TouchableOpacity>
              <Text style={styles.termsText}> y </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Privacidad')}>
                <Text style={styles.termsLink}>Privacidad</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.boton} activeOpacity={0.85} onPress={manejarFlujoDestino}>
            <Text style={styles.botonTexto}>Continuar</Text>
            <Text style={styles.arrowText}>→</Text>
          </TouchableOpacity>
        </View>
        <StatusBar style="light" />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  // ====== ESTRUCTURA PRINCIPAL ======
  container: { 
    flex: 1, 
    backgroundColor: '#F0F0F0' 
  },

  // ====== HEADER (REGISTRO) ======
  header: { 
    backgroundColor: '#1565D8', 
    paddingTop: Platform.OS === 'ios' ? 60 : 45, 
    paddingBottom: 35, 
    paddingHorizontal: 28 
  },
  tagline: { 
    color: 'white', 
    fontSize: 30, 
    fontWeight: '700', 
    marginBottom: 6 
  },
  subtitle: { 
    color: 'rgba(255,255,255,0.7)', 
    fontSize: 15, 
    fontWeight: '400' 
  },

  // ====== CONTENEDOR CARD (FORMULARIO) ======
  card: { 
    backgroundColor: '#b4b7bc63', 
    marginHorizontal: 16, 
    marginTop: 20, 
    marginBottom: 30, 
    borderRadius: 24, 
    padding: 24, 
    borderWidth: 1, 
    borderColor: 'rgba(0, 0, 0, 0.05)' 
  },
  
  // ====== SECCIONES Y FILAS ======
  sectionHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 14 
  },
  sectionDot: { 
    width: 6, 
    height: 6, 
    borderRadius: 3, 
    backgroundColor: '#1565D8', 
    marginRight: 8 
  },
  sectionTitle: { 
    color: '#1565D8', 
    fontSize: 12, 
    fontWeight: '700', 
    textTransform: 'uppercase' 
  },
  row: { 
    flexDirection: 'row' 
  },

  // ====== TÉRMINOS Y PRIVACIDAD ======
  termsContainer: { 
    marginBottom: 16, 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    alignItems: 'center', 
    marginTop: 4 
  },
  termsText: { 
    color: '#4A5568', 
    fontSize: 12 
  },
  termsLinkRow: { 
    flexDirection: 'row' 
  },
  termsLink: { 
    color: '#1565D8', 
    fontWeight: '700', 
    fontSize: 12, 
    textDecorationLine: 'underline' 
  },

  // ====== BOTÓN DE ACCIÓN ======
  boton: { 
    backgroundColor: '#1565D8', 
    height: 50, 
    borderRadius: 14, 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 20 
  },
  botonTexto: { 
    color: 'white', 
    fontWeight: '700', 
    fontSize: 16, 
    flex: 1, 
    textAlign: 'center', 
    marginLeft: 16 
  },
  arrowText: { 
    color: 'white', 
    fontSize: 20, 
    fontWeight: 'bold' 
  },
});