import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';

const { width } = Dimensions.get('window');

function InputField({ label, placeholder, secureTextEntry, keyboardType }) {
  return (
    <View style={inputStyles.wrapper}>
      <Text style={inputStyles.label}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="rgba(255,255,255,0.35)"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        style={inputStyles.input}
      />
      <View style={inputStyles.underline} />
    </View>
  );
}

const inputStyles = StyleSheet.create({
  wrapper: {
    marginBottom: 22,
  },
  label: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  input: {
    color: 'white',
    fontSize: 16,
    paddingVertical: 8,
    paddingHorizontal: 0,
  },
  underline: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
});

export default function App() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
       <View style={styles.logoRow}>
  <Image
    source={require('./assets/Logo.png')}
    style={styles.logo}
  />
</View>
        <Text style={styles.tagline}>¡Bienvenido!</Text>
        <Text style={styles.subtitle}>Creá tu cuenta en segundos</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>

        {/* Sección identidad */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionDot} />
          <Text style={styles.sectionTitle}>Identidad</Text>
        </View>

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <InputField label="Nombre" placeholder="Juan" />
          </View>
          <View style={{ flex: 1 }}>
            <InputField label="Apellido" placeholder="García" />
          </View>
        </View>

        <InputField label="DNI / Documento" placeholder="00.000.000" keyboardType="numeric" />

        <InputField label="Fecha de nacimiento" placeholder="DD / MM / AAAA" />

        {/* Sección contacto */}
        <View style={[styles.sectionHeader, { marginTop: 8 }]}>
          <View style={styles.sectionDot} />
          <Text style={styles.sectionTitle}>Contacto</Text>
        </View>

        <InputField label="Correo electrónico" placeholder="correo@ejemplo.com" keyboardType="email-address" />

        <InputField label="Número de teléfono" placeholder="+54 9 11 0000-0000" keyboardType="phone-pad" />

        {/* Sección seguridad */}
        <View style={[styles.sectionHeader, { marginTop: 8 }]}>
          <View style={styles.sectionDot} />
          <Text style={styles.sectionTitle}>Seguridad</Text>
        </View>

        <InputField label="Contraseña" placeholder="Mínimo 8 caracteres" secureTextEntry />

        {/* Divider */}
        <View style={styles.divider} />

        {/* Términos */}
        <Text style={styles.terms}>
          Al registrarte aceptás nuestros{' '}
          <Text style={styles.termsLink}>Términos y condiciones</Text>
          {' '}y la{' '}
          <Text style={styles.termsLink}>Política de privacidad</Text>
        </Text>

        {/* Botón */}
        <TouchableOpacity style={styles.boton} activeOpacity={0.85}>
          <Text style={styles.botonTexto}>Crear cuenta</Text>
          <View style={styles.botonArrow}>
            <Text style={styles.arrowText}>→</Text>
          </View>
        </TouchableOpacity>

        {/* Login link */}
        <Text style={styles.loginText}>
          ¿Ya tenés cuenta?{' '}
          <Text style={styles.loginLink}>Iniciá sesión</Text>
        </Text>

      </View>

      {/* Footer */}
      <Text style={styles.frase}>
        Encontrá lo que necesitás,{'\n'}cuando lo necesitás
      </Text>

      <StatusBar style="light" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  logo: {
  width: 220,
  height: 220,
  resizeMode: 'contain',
  marginLeft: 60
},

  header: {
    backgroundColor: '#1565D8',
    paddingTop: 30,
    paddingBottom: 70,
    paddingHorizontal: 28,
  },

  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 1,
  },

  

  tagline: {
    color: 'white',
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 6,
  },

  subtitle: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 15,
    fontWeight: '400',
  },

  card: {
    backgroundColor: '#000000cb',
    marginHorizontal: 16,
    marginTop: -60,
    borderRadius: 24,
    padding: 28,
    paddingBottom: 32,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 12,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  sectionDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#5B9BF5',
    marginRight: 8,
  },

  sectionTitle: {
    color: '#5B9BF5',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },

  row: {
    flexDirection: 'row',
  },

  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginVertical: 20,
  },

  terms: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 20,
  },

  termsLink: {
    color: '#5B9BF5',
    fontWeight: '600',
  },

  boton: {
    backgroundColor: '#1565D8',
    height: 52,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  botonTexto: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.5,
    flex: 1,
    textAlign: 'center',
    marginLeft: 36,
  },

  botonArrow: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  arrowText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },

  loginText: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 13,
    textAlign: 'center',
  },

  loginLink: {
    color: '#5B9BF5',
    fontWeight: '600',
  },

  frase: {
    textAlign: 'center',
    color: '#5B9BF5',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 36,
    marginBottom: 60,
    lineHeight: 32,
    paddingHorizontal: 30,
  },
});