import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';

export default function ProductCard({ product, onPress }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={{ width: '100%', borderWidth: 1, borderColor: '#eee', borderRadius: 12, overflow: 'hidden', marginBottom: 12, backgroundColor: '#fff' }}>
      <Image source={{ uri: product.image }} defaultSource={require('../../assets/placeholder.png')} style={{ width: '100%', height: 160, backgroundColor: '#F2F2F7' }} />
      <View style={{ padding: 12 }}>
        <Text style={{ fontSize: 16, fontWeight: '700' }}>{product.name}</Text>
        <Text style={{ color: '#666', marginTop: 4 }} numberOfLines={2}>{product.description}</Text>
        <Text style={{ fontSize: 16, fontWeight: '700', marginTop: 8 }}>${product.price.toFixed(2)}</Text>
      </View>
    </Pressable>
  );
}
