import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
    const [contador, setContador] = useState(0);

    const incrementar = () => setContador((prev) => prev + 1);
    const decrementar = () => setContador((prev) => prev - 1);
    const resetar = () => setContador(0);

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Contador</Text>
            <Text style={styles.numero}>{contador}</Text>

            <View style={styles.linhaDeBotoes}>
                <TouchableOpacity style={styles.botao} onPress={decrementar}>
                    <Text style={styles.botaoTexto}>-</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.botao} onPress={resetar}>
                    <Text style={styles.botaoTexto}>Reset</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.botao} onPress={incrementar}>
                    <Text style={styles.botaoTexto}>+</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        padding: 16,
    },
    titulo: {
        fontSize: 22,
        marginBottom: 8,
    },
    numero: {
        fontSize: 48,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    linhaDeBotoes: {
        flexDirection: 'row',
    },
    botao: {
        marginHorizontal: 8,
        backgroundColor: '#001aff',
        paddingVertical: 10,
        paddingHorizontal: 16,
    },
    botaoTexto: {
        color: '#fff',
        fontSize: 18,
    },
});
