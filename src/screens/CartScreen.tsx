import React from "react";
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../redux/store";
import { removeFromCart } from "../redux/cartSlice";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

export default function CartScreen() {
    const cart = useSelector((state: RootState) => state.cart.cart);
    const dispatch = useDispatch();

    const renderItem = ({ item }: any) => (
        <View style={styles.card}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />
            <View style={styles.info}>
                <Text numberOfLines={1} style={styles.title}>
                    {item.title}
                </Text>
                <Text style={styles.price}>$ {item.price}</Text>
                <TouchableOpacity
                    style={styles.removeBtn}
                    onPress={() => dispatch(removeFromCart(item.id))}
                >
                    <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar />

            <Text style={styles.header}>🛒 My Cart</Text>

            <FlatList
                data={cart}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                ListEmptyComponent={
                    <Text style={styles.empty}>Your cart is empty</Text>
                }
                contentContainerStyle={{ padding: 10 }}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    header: {
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
        marginVertical: 10,
    },
    card: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 10,
        marginBottom: 10,
        elevation: 3,
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 10,
    },
    info: {
        flex: 1,
        marginLeft: 10,
        justifyContent: "space-between",
    },
    title: {
        fontSize: 14,
        fontWeight: "600",
    },
    price: {
        fontSize: 14,
        color: "green",
        marginVertical: 4,
    },
    removeBtn: {
        backgroundColor: "#e74c3c",
        paddingVertical: 6,
        borderRadius: 6,
        alignItems: "center",
        width: 90,
    },
    removeText: {
        color: "#fff",
        fontSize: 12,
        fontWeight: "600",
    },
    empty: {
        textAlign: "center",
        marginTop: 50,
        fontSize: 16,
        color: "gray",
    },
});