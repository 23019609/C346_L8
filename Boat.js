import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native'
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const styles = StyleSheet.create({
    container: {
        padding: 20,
        marginBottom: 20,
        flex: 1,
        flexDirection: 'column',
        backgroundColor: '#B2C9E2',
        borderWidth: 1,
        borderColor: '#B2EBF2',
        width: '95%',
        alignSelf: 'center',
        borderRadius: 20,
    },
    title: {
        fontSize: 20,
        textTransform: 'uppercase',
        fontFamily: 'serif',
        color: '#BF360C',
        textAlign: 'center',
        marginBottom: 15,
        backgroundColor: '#F6C1B2',
        width: '95%',
        padding: 10,
        alignSelf: 'center',
        borderStyle: 'solid',
        borderRadius: 20,
        fontWeight: 'bold',
    },
    description: {
        textAlign: 'center',
        fontSize: 16,
        marginBottom: 10,
        width: '95%',
        color: '#424242',
        fontWeight: 500,
    },
    image: {
        width: '95%',
        height: 350,
        alignSelf: 'center',
        borderRadius: 20,
    }
});


const Boat = ({name, description, picture}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}><FontAwesome6 name="sailboat" size={20} /> {name}</Text>
            <Text style={styles.description}>{description}</Text>
            <Image source={picture}
                   style={styles.image}
            />
        </View>
    )
}

export default Boat;