import React, { useMemo } from 'react';
import { View, Text, FlatList, SafeAreaView } from 'react-native';
import products from '../data/products';
import { useFavorites } from '../store/useFavorites';
import ProductCard from '../components/ProductCard';

export default function FavoritesScreen({ navigation }) {
  const fav = useFavorites();
  const data = useMemo(() => products.filter(p => fav.ids.includes(p.id)), [fav.ids]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 22, fontWeight: '700' }}>Favorites</Text>
      </View>
      {data.length ? (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <ProductCard product={item} onPress={() => navigation.navigate('Product', { id: item.id })} />
          )}
        />
      ) : (
        <View style={{ padding: 16 }}><Text>No favorites yet.</Text></View>
      )}
    </SafeAreaView>
  );
}
