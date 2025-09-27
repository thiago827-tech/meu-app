import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Home () {
    const [name, setName] = useState(''); //useState do nome.
     
    //Calcular IMC.
    const [Valor1, setPeso] = useState('');
    const [Valor2, setAltura] = useState ('');

    let Peso = parseFloat(Valor1);
    let Altura = parseFloat(Valor2);
    let Imc = Peso / (Altura * Altura) || 0; 
    
    
    return(
        <View style={styles.body}>
            <TextInput style={styles.tilte} placeholder="Digite seu nome aqui:" placeholderTextColor="black" onChangeText={setName}/>
            <TextInput style={styles.tilte} placeholder="Digite seu peso:" placeholderTextColor="black" onChangeText={setPeso}/>
            <TextInput style={styles.tilte} placeholder="Digite sua altura:" placeholderTextColor="black" onChangeText={setAltura}/>

            <Text style={styles.tilte}>{"\n"}Olá você se chama {name} e o valor do seu IMC é: {Imc}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    body: {
        backgroundColor: "blue",
        margin: 30,
        padding: 40
    },

    tilte: {
        textAlign: "center",
        fontSize: 19,
        color: "white"
    }
})