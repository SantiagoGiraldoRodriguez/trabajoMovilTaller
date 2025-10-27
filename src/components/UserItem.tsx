import React from 'react';
import {View, Text, Button, StyleSheet } from "react-native"

interface Props {
    user: any
}
const UserItem = ({user}:Props) =>{

    const dateStr = user.creadoEn ?? user.createAt ?? ''
    return(
        <View style = {Styles.card} >
            <Text style = {Styles.name}>{user.nombre}</Text>
            <Text>{user.email}</Text>
            {dateStr ? <Text style = {Styles.date}>{new Date(dateStr).toLocaleDateString()}</Text> : null}
        </View>
    )
}

const Styles = StyleSheet.create({
    card:{
        padding: 12,
        marginVertical: 6,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8
    },
    name: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    date: {
        fontStyle: 'italic',
        color: '#555',
        marginTop: 6
    }
})

export default UserItem