import React, { useState } from 'react';
import {
View, Text, TextInput, TouchableOpacity,
ActivityIndicator, StyleSheet, Alert, Image
} from 'react-native';

export default function App() {
  const [busca, setBusca] = useState(''); // Nome do Pokémon
  const [pokemon, setPokemon] = useState(null); // Dados que a API vai mandar
const [loading, setLoading] = useState(false);

async function buscarPokemon() {
    if (busca === '') {
    Alert.alert('Aviso', 'Digite o nome de um Pokémon!');
    return;
    }

    setPokemon(null);
    setLoading(true);

    try {
      // O fetch agora vai para a PokéAPI.
      // .toLowerCase() serve para converter "Pikachu" em "pikachu" (a API só aceita minúsculo)
    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${busca.toLowerCase()}`);

    if (!resposta.ok) {
        throw new Error();
    }

    const dados = await resposta.json();
    setPokemon(dados);
    } catch (erro) {
    Alert.alert('Erro', 'Pokémon não encontrado. Verifique a escrita.');
    } finally {
    setLoading(false);
    }
}

return (
    <View style={styles.container}>
    <Text style={styles.titulo}>🎮 PokéBusca</Text>

    <TextInput
        style={styles.input}
        placeholder="Digite o nome do Pokémon (ex: pikachu)"
        value={busca}
        onChangeText={setBusca}
        autoCapitalize="none"
    />

    <TouchableOpacity style={styles.botao} onPress={buscarPokemon}>
        <Text style={styles.botaoTexto}>Buscar Pokémon</Text>
    </TouchableOpacity>

    {loading && <ActivityIndicator size="large" color="#ef5350" style={{ marginTop: 20 }} />}

    {pokemon && (
        <View style={styles.resultado}>
          {/* Mostra a imagem do Pokémon */}
        <Image
            source={{ uri: pokemon.sprites.front_default }}
            style={styles.pokemonImagem}
        />
        <Text style={styles.item}>Nome: {pokemon.name.toUpperCase()}</Text>
        <Text style={styles.item}>ID: #{pokemon.id}</Text>
        <Text style={styles.item}>Altura: {pokemon.height / 10} m</Text>
        <Text style={styles.item}>Peso: {pokemon.weight / 10} kg</Text>
        </View>
    )}
    </View>
);
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    backgroundColor: '#f6f6f6',
},
titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
    color: '#ef5350', // Vermelho Pokémon
},
input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    backgroundColor: '#fff',
    marginBottom: 12,
},
botao: {
    backgroundColor: '#ef5350',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
},
botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
},
resultado: {
    marginTop: 32,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: '#ef5350',
},
pokemonImagem: {
    width: 150,
    height: 150,
},
item: {
    fontSize: 18,
    color: '#333',
    marginBottom: 5,
    fontWeight: '500',
},
});
