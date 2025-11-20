import React, { useEffect, useState, useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  View,
  StyleSheet,
  RefreshControl,
  Modal,
  Pressable,
  Switch,
  Alert,
  Image,
} from 'react-native';

export default function Peliculas() {
  const [isLoading, setLoading] = useState(true);
  const [peliculas, setPeliculas] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  const getPeliculas = async () => {
    try {
      const response = await fetch('https://ghibliapi.vercel.app/films');
      const json = await response.json();

      const mapped = json.map((movie) => {
        return {
          id: String(movie.id),
          title: movie.title,
          image: movie.image,            // poster
          description: movie.description,
          year: movie.release_date,
        };
      });

      setPeliculas(mapped);
    } catch (error) {
      console.error('Error fetching películas:', error);
      Alert.alert('Error', 'No se pudieron cargar las películas. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    getPeliculas();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await getPeliculas();
  }, []);

  const renderMovieItem = ({ item }) => (
    <View style={styles.pokemonItem}>
      <Text style={styles.pokemonName}>{item.title}</Text>

      {item.image && (
        <Image source={{ uri: item.image }} style={styles.foto} />
      )}

      <Pressable
        style={styles.detailsButton}
        onPress={() => {
          setSelectedMovie(item);
          setModalVisible(true);
        }}
      >
        <Text style={styles.detailsButtonText}>Ver Detalles</Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Switch */}
      <View style={styles.switchContainer}>
        <Text style={styles.switchLabel}>Mostrar detalles adicionales:</Text>
        <Switch
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4' }
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleSwitch}
          value={isEnabled}
        />
      </View>
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
          <Text style={styles.loadingText}>Cargando películas...</Text>
        </View>
      ) : (
        <FlatList
          data={peliculas}
          keyExtractor={item => item.id}
          renderItem={renderMovieItem}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={() => (
            <View style={styles.emptyListContainer}>
              <Text style={styles.emptyListText}>No hay películas.</Text>
            </View>
          )}
          contentContainerStyle={styles.flatListContent}
        />
      )}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.centeredView}>
          <View className="modal" style={styles.modalView}>
            <Text style={styles.modalTitle}>Información de la Película</Text>

            {selectedMovie && (
              <>
                {selectedMovie.image && (
                  <Image
                    source={{ uri: selectedMovie.image }}
                    style={[styles.foto, { marginBottom: 10 }]}
                  />
                )}
                <Text style={styles.modalText}>
                  Título: {selectedMovie.title}
                </Text>
                <Text style={styles.modalText}>
                  Año: {selectedMovie.year}
                </Text>
                <Text style={styles.modalText}>
                  Sinopsis: {selectedMovie.description || 'Sin descripción.'}
                </Text>
              </>
            )}

            {isEnabled && (
              <Text style={styles.modalText}>
                Aquí podrías mostrar más datos (director, puntuación, etc.)
                usando otros campos de la API de Studio Ghibli.
              </Text>
            )}

            <Pressable
              style={[styles.button, styles.buttonClose]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.textStyle}>Cerrar Modal</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f0f0f0',
    paddingTop: 50,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
  flatListContent: {
    paddingBottom: 20,
  },
  pokemonItem: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'center',
  },
  pokemonName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  foto: {
    width: 120,
    height: 180,
    marginBottom: 10,
    resizeMode: 'cover',
  },
  detailsButton: {
    backgroundColor: '#007bff',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    alignSelf: 'center',
  },
  detailsButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyListContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyListText: {
    fontSize: 16,
    color: '#888',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 16,
    color: '#555',
  },
  button: {
    borderRadius: 10,
    padding: 10,
    elevation: 2,
  },
  buttonClose: {
    backgroundColor: '#2196F3',
    marginTop: 10,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  switchLabel: {
    fontSize: 16,
    color: '#333',
  },
});
