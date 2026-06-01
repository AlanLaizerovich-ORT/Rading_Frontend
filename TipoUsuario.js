import {
  StyleSheet, Text, View, TouchableOpacity,
  Image, ScrollView,
} from 'react-native';

export default function TipoUsuario({ navigation }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header azul */}
      <View style={styles.header}>
        <Text style={styles.titulo}>¿Qué tipo de{'\n'}usuario es?</Text>
      </View>

      {/* Cards */}
      <View style={styles.cardsContainer}>

        {/* Cliente */}
        <TouchableOpacity style={styles.card} activeOpacity={0.85}>
          <Image
            source={require('./assets/clienteRegistro.png')}
            style={styles.imagen}
          />
          <View style={styles.etiqueta}>
            <Text style={styles.etiquetaTexto}>Cliente</Text>
          </View>
        </TouchableOpacity>

        {/* Trabajador */}
        <TouchableOpacity style={styles.card} activeOpacity={0.85}>
          <Image
            source={require('./assets/trabajadorRegistro.png')}
            style={styles.imagen}
          />
          <View style={styles.etiqueta}>
            <Text style={styles.etiquetaTexto}>Trabajador</Text>
          </View>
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
    paddingTop: 80,
    paddingBottom: 60,
    paddingHorizontal: 28,
  },

  titulo: {
    color: 'white',
    fontSize: 34,
    fontWeight: '800',
    lineHeight: 42,
  },

  cardsContainer: {
    paddingHorizontal: 24,
    paddingTop: 30,
    gap: 20,
  },

  card: {
    backgroundColor: '#D6E4FF',
    borderRadius: 20,
    overflow: 'hidden',
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 0,
  },

  imagen: {
    width: 140,
    height: 140,
    resizeMode: 'contain',
    marginBottom: 16,
  },

  etiqueta: {
    backgroundColor: '#1565D8',
    width: '100%',
    paddingVertical: 10,
    alignItems: 'center',
  },

  etiquetaTexto: {
    color: 'white',
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 0.5,
  },
});