import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Touchscreen() {
    const [userInput, setUserInput] = useState('');
    const [items, setItems] = useState([]);

    const addItem = () => {
        if (userInput.trim()) {
            setItems([userInput, ...items]); // Add to top
            setUserInput('');
        }
    };

    const deleteItem = (index) => {
        const newItems = items.filter((_, i) => i !== index);
        setItems(newItems);
    };

    return (
        <View style={styles.container}>
            <TextInput 
                style={styles.input}
                placeholder="Type here..."
                value={userInput}
                onChangeText={setUserInput}
            />
            <TouchableOpacity style={styles.addButton} onPress={addItem}>
                <Text style={styles.buttonText}>Add</Text>
            </TouchableOpacity>
            <View style={styles.listContainer}>
                {items.map((item, index) => (
                    <View key={index} style={styles.listItemContainer}>
                        <Text style={styles.listItem}>{item}</Text>
                        <TouchableOpacity 
                            style={styles.deleteButton} 
                            onPress={() => deleteItem(index)}
                        >
                            <Text style={styles.deleteButtonText}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                ))}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: '#11395fff',
    },
    input: {
        backgroundColor: '#ffffffff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 15,
        fontSize: 16,
        marginBottom: 20,
    },
    output: {
        fontSize: 18,
        color: '#333',
        padding: 15,
        backgroundColor: '#fff',
        borderRadius: 8,
        minHeight: 50,
    },
    addButton: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 20,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    listContainer: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 10,
    },
    listItemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    listItem: {
        flex: 1,
        fontSize: 16,
        paddingRight: 10,
    },
    deleteButton: {
        backgroundColor: '#FF3B30',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    deleteButtonText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    }
});