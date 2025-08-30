import React, { useMemo } from 'react';
import { View, Text, Image, Pressable, ScrollView } from 'react-native';
import products from '../data/products';
import { useFavorites } from '../store/useFavorites';
import { useCart } from '../store/useCart';

export default function ProductScreen({ route, navigation }) {
  const { id } = route.params ?? {};
  const product = useMemo(() => products.find(p => p.id === id), [id]);
  const fav = useFavorites();
  const cart = useCart();

  if (!product) {
    return (
      <View style={{ padding: 16 }}>
        <Text>Product not found.</Text>
      </View>
    );
  }

  const isFav = fav.has(product.id);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Image source={{ uri: product.image }} style={{ width: '100%', height: 260, borderRadius: 12, backgroundColor: '#F2F2F7' }} />
      <View style={{ marginTop: 16 }}>
        <Text style={{ fontSize: 22, fontWeight: '700' }}>{product.name}</Text>
        <Text style={{ color: '#555', marginTop: 6 }}>{product.description}</Text>
        <Text style={{ fontSize: 18, fontWeight: '700', marginTop: 10 }}>${product.price.toFixed(2)}</Text>
        <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
          <Pressable
            onPress={() => fav.toggle(product.id)}
            style={{ backgroundColor: isFav ? '#FF3B30' : '#34C759', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12 }}
            accessibilityLabel={isFav ? 'Remove from favorites' : 'Add to favorites'}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>{isFav ? 'Remove Favorite' : 'Add Favorite'}</Text>
          </Pressable>
          <Pressable
            onPress={() => cart.add(product)}
            style={{ backgroundColor: '#007AFF', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12 }}
            accessibilityLabel="Add to cart">
            <Text style={{ color: '#fff', fontWeight: '700' }}>Add to Cart</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
