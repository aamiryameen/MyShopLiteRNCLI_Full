import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, SafeAreaView, Pressable } from 'react-native';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

export default function HomeScreen({ navigation }) {
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return products;
    return products.filter(p => p.name.toLowerCase().includes(s));
  }, [q]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontSize: 22, fontWeight: '700' }}>Products</Text>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Pressable onPress={() => navigation.navigate('Favorites')}><Text style={{ color: '#007AFF' }}>❤️ Favorites</Text></Pressable>
          <Pressable onPress={() => navigation.navigate('Cart')}><Text style={{ color: '#007AFF' }}>🛒 Cart</Text></Pressable>
        </View>
      </View>

      <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="Search products…"
          accessibilityLabel="Search products"
          style={{ backgroundColor: '#fff', borderColor: '#ddd', borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 }}
        />
      </View>

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <ProductCard product={item} onPress={() => navigation.navigate('Product', { id: item.id })} />
        )}
      />
    </SafeAreaView>
  );
}
