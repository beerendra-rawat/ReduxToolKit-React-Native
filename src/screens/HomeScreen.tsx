import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    TouchableOpacity,
    ListRenderItem,
} from "react-native";
import axios from "axios";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

interface Product {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
}

export default function HomeScreen() {
    const [products, setProducts] = useState<Product[]>([]);
    const dispatch = useDispatch();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async (): Promise<void> => {
        try {
            const response = await axios.get<{ products: Product[] }>(
                "https://dummyjson.com/products"
            );
            setProducts(response.data.products);
        } catch (error) {
            console.log(error);
        }
    };

    const renderItem: ListRenderItem<Product> = ({ item }) => (
        <View style={styles.card}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />

            <View style={styles.info}>
                <Text numberOfLines={1} style={styles.title}>
                    {item.title}
                </Text>

                <Text style={styles.price}>$ {item.price}</Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => {
                        console.log("Added:", item); 
                        dispatch(addToCart(item));
                    }}
                >
                    <Text style={styles.buttonText}>Add</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={{ flex: 1 }}> 
            <StatusBar />
            <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                numColumns={2}
                contentContainerStyle={{ padding: 8 }}
            />
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    card: {
        flex: 1,
        margin: 6,
        backgroundColor: "#fff",
        borderRadius: 12,
        overflow: "hidden",
        elevation: 4,
    },
    image: {
        width: "100%",
        height: 120,
    },
    info: {
        padding: 8,
    },
    title: {
        fontSize: 14,
        fontWeight: "600",
    },
    price: {
        fontSize: 13,
        color: "green",
        marginVertical: 4,
    },
    button: {
        backgroundColor: "#3498db",
        paddingVertical: 6,
        borderRadius: 6,
        alignItems: "center",
    },
    buttonText: {
        color: "#fff",
        fontSize: 12,
    },
});