import React from "react";
import {View, Text, Button, StyleSheet} from 'react-native'


const HomeScreen = ({navigation} :any ) => {
    return(
        <View style = {styles.container}>
            <Text style={styles.titulo}>
                Gestion de usuarios
            </Text>
            <View style = {styles.botonContenedor}>
                <Button 
                    title="Ver usuarios"
                    onPress={()=> navigation.navigate('UserList')}
                />
            </View>
            <View style = {styles.botonContenedor}>
                <Button 
                    title="Crear usuario"
                    onPress={()=> navigation.navigate('CreateUser')}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1, //al darle uno se ajusta al tamaño completo del celular
        padding: 20, //Se va a separar un poco del borde
        justifyContent: 'center', //Alinea verticalmente
        alignItems: 'center' //Alinea los intems horizontalmente
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 70
    },
    botonContenedor: {
        width: '100%',
        marginVertical: 40,
    }

})

export default HomeScreen