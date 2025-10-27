import React, {useState} from "react"
import {View, TextInput, Button, StyleSheet, Alert} from 'react-native'
import { createUser } from "../services/userService"

const CreateUserScreen = ({navigation}: any) => {

    const [nombre, setNombre] = useState('')
    const [email, setEmail] = useState('')

    const handleCreateUser = async () => {
        try{
            await createUser({nombre, email})
            Alert.alert('Exito', 'Usiario creado')
            navigation.goBack()
        } catch(e) {
            Alert.alert('Error','No se pudo crear el usuario')
            console.error(e)
        }
    }   

    return(
        <View style = {styles.container}>
            <TextInput style = {styles.input}
                placeholder="Nombre"
                value={nombre}
                onChangeText={setNombre}
            />
            <TextInput style = {styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
            />

            <Button title="Crear usuario" onPress={handleCreateUser} />

        </View>
    )
} 

const styles = StyleSheet.create({
    container:{
        flex: 1,
        padding: 16
    },
    input:{
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 12,
        borderRadius: 6
    }

})

export default CreateUserScreen