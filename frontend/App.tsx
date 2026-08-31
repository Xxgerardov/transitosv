import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, ActivityIndicator, Alert } from 'react-native';

const API_URL = 'http://192.168.1.225:3000'; 

export default function App() {
  const [pantalla, setPantalla] = useState('splash');

 
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [nombreUsuario, setNombreUsuario] = useState('');
  const [cargando, setCargando] = useState(false);


  

  const [rutas, setRutas] = useState([]);
  const [unidades, setUnidades] = useState([]);

 
  
  useEffect(() => {
    setTimeout(() => setPantalla('login'), 2000);
  }, []);

  function iniciarSesion() {
    if (!correo || !contrasena) {
      Alert.alert('Faltan datos', 'Escribe tu correo y contraseña');
      return;
    }

    setCargando(true);
    fetch(API_URL + '/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ correo, contrasena }),
    })
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        setCargando(false);
        if (datos.success) {
          setNombreUsuario(datos.usuario.nombre);
          setPantalla('menu');
        } else {
          Alert.alert('Error', datos.mensaje);
        }
      })
      .catch(() => {
        setCargando(false);
        Alert.alert('Error', 'No se pudo conectar con el servidor');
      });
  }

  function verRutas() {
    setPantalla('rutas');
    fetch(API_URL + '/rutas')
      .then((respuesta) => respuesta.json())
      .then((datos) => setRutas(datos));
  }


  function verUnidades() {
    setPantalla('unidades');
    fetch(API_URL + '/unidades')
      .then((respuesta) => respuesta.json())
      .then((datos) => setUnidades(datos));
  }

 
  

  if (pantalla === 'splash') {
    return (
      <View style={styles.splash}>
        <Text style={styles.splashEmoji}>🚌</Text>
        <Text style={styles.splashTitulo}>TránsitoSV</Text>
        <Text style={styles.splashSubtitulo}>Transporte público inteligente</Text>
      </View>
    );
  }

  
  if (pantalla === 'login') {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>🚌 TránsitoSV</Text>
        <Text style={styles.subtitulo}>Inicia sesión</Text>

        <TextInput
          style={styles.input}
          placeholder="Correo electrónico"
          value={correo}
          onChangeText={setCorreo}
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          value={contrasena}
          onChangeText={setContrasena}
          secureTextEntry
        />

        <TouchableOpacity style={styles.boton} onPress={iniciarSesion}>
          {cargando ? <ActivityIndicator color="#fff" /> : <Text style={styles.botonTexto}>Ingresar</Text>}
        </TouchableOpacity>
      </View>
    );
  }


  
  if (pantalla === 'rutas') {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>🚌 Rutas disponibles</Text>
        <FlatList
          data={rutas}
          keyExtractor={(item) => item.id_ruta.toString()}
          renderItem={({ item }) => (
            <View style={styles.opcion}>
              <Text style={styles.opcionTexto}>{item.nombre_ruta}</Text>
              <Text>Origen: {item.origen}</Text>
              <Text>Destino: {item.destino}</Text>
            </View>
          )}
        />
        <TouchableOpacity style={styles.botonSalir} onPress={() => setPantalla('menu')}>
          <Text style={styles.botonSalirTexto}>← Volver al menú</Text>
        </TouchableOpacity>
      </View>
    );
  }

 

  if (pantalla === 'unidades') {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>📍 Unidades en tiempo real</Text>
        <FlatList
          data={unidades}
          keyExtractor={(item) => item.id_unidad.toString()}
          renderItem={({ item }) => (
            <View style={styles.opcion}>
              <Text style={styles.opcionTexto}>🚌 {item.placa} - {item.nombre_ruta}</Text>
              <Text>Ubicación: {item.latitud_actual}, {item.longitud_actual}</Text>
              <Text>Estado: {item.estado}</Text>
            </View>
          )}
        />
        <TouchableOpacity style={styles.botonSalir} onPress={() => setPantalla('menu')}>
          <Text style={styles.botonSalirTexto}>← Volver al menú</Text>
        </TouchableOpacity>
      </View>
    );
  }
 
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🚌 TránsitoSV</Text>
      <Text style={styles.subtitulo}>Hola, {nombreUsuario}</Text>

      <TouchableOpacity style={styles.opcion} onPress={verRutas}>
        <Text style={styles.opcionTexto}>🔍 Buscar ruta</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.opcion} onPress={verUnidades}>
        <Text style={styles.opcionTexto}>📍 Ver unidades en tiempo real</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.opcion}>
        <Text style={styles.opcionTexto}>🕑 Historial de consultas</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.opcion}>
        <Text style={styles.opcionTexto}>⚙️ Configuración</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botonSalir} onPress={() => setPantalla('login')}>
        <Text style={styles.botonSalirTexto}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  splash: { flex: 1, backgroundColor: '#1E5AA8', justifyContent: 'center', alignItems: 'center' },
  splashEmoji: { fontSize: 64, marginBottom: 12 },
  splashTitulo: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  splashSubtitulo: { fontSize: 14, color: '#dce8f7', marginTop: 8 },

  container: { flex: 1, paddingTop: 80, paddingHorizontal: 24, backgroundColor: '#fff' },
  titulo: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', color: '#1E5AA8' },
  subtitulo: { fontSize: 16, textAlign: 'center', color: '#555', marginTop: 8, marginBottom: 32 },

  input: {
    borderWidth: 1, borderColor: '#ccc', borderRadius: 8,
    paddingHorizontal: 14, paddingVertical: 12, marginBottom: 14, fontSize: 15,
  },
  boton: { backgroundColor: '#1E5AA8', borderRadius: 8, paddingVertical: 14, marginTop: 10 },
  botonTexto: { color: '#fff', textAlign: 'center', fontWeight: '600', fontSize: 16 },

  opcion: { backgroundColor: '#f0f4f9', borderRadius: 10, paddingVertical: 16, paddingHorizontal: 16, marginBottom: 12 },
  opcionTexto: { fontSize: 16, color: '#1E5AA8', fontWeight: '500' },

  botonSalir: { marginTop: 20, paddingVertical: 12 },
  botonSalirTexto: { textAlign: 'center', color: '#c0392b', fontWeight: '600' },
});