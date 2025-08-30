import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useCart } from '../store/useCart';

export default function CartScreen() {
  const cart = useCart();
  const total = cart.total();

  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontSize: 22, fontWeight: '700' }}>Cart</Text>
        <Pressable onPress={cart.clear}><Text style={{ color: '#FF3B30' }}>Clear</Text></Pressable>
      </View>
      <FlatList
        data={cart.items}
        keyExtractor={(item, idx) => item.id + '_' + idx}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#eee' }} />}
        renderItem={({ item }) => (
          <View style={{ padding: 16, flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text>{item.name}</Text>
            <Text>${item.price.toFixed(2)}</Text>
          </View>
        )}
        ListFooterComponent={() => (
          <View style={{ padding: 16, borderTopWidth: 1, borderTopColor: '#eee' }}>
            <Text style={{ fontSize: 18, fontWeight: '700' }}>Total: ${total.toFixed(2)}</Text>
          </View>
        )}
      />
    </View>
  );
}
