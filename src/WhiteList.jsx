import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SCREEN_NAME } from '../App'

const WhiteList = ({ data, redirectScreen, handleRemoveWhiteList }) => {
    return (
        <View style={{ paddingHorizontal: 16, flex: 1 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <TouchableOpacity onPress={() => redirectScreen({ name: SCREEN_NAME.home.name, data: null })}>
                    <Image source={require('./assest/images/arrowback.png')} style={{ height: 18, width: 18 }} />
                </TouchableOpacity>
                <Text style={{ fontSize: 18, fontWeight: '600', color: '#000' }}>Watchlist</Text>
                <View style={{ width: 18 }} />
            </View>

            {data.length === 0 ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ color: 'gray', fontSize: 16 }}>No coins in watchlist</Text>
                    <Text style={{ color: 'gray', fontSize: 13, marginTop: 4 }}>Tap the star on any coin to add it</Text>
                </View>
            ) : (
                <FlatList
                    data={data}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    style={{ marginTop: 20 }}
                    ItemSeparatorComponent={<View style={{ margin: 8 }} />}
                    renderItem={({ item }) => {
                        const isNegative = (item.price_change_24h ?? 0) < 0
                        return (
                            <View style={styles.row}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Image source={{ uri: item.image }} style={{ height: 36, width: 36 }} />
                                    <View style={{ marginLeft: 12 }}>
                                        <Text style={{ fontWeight: '600', color: '#000' }}>{item.name}</Text>
                                        <Text style={{ textTransform: 'uppercase', color: 'gray', fontSize: 12 }}>{item.symbol}</Text>
                                    </View>
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <View style={{ marginRight: 16, alignItems: 'flex-end' }}>
                                        <Text style={{ fontWeight: '700', color: '#000' }}>${item.current_price}</Text>
                                        <Text style={{ fontSize: 12, color: isNegative ? 'red' : 'green' }}>
                                            {item.price_change_24h?.toFixed(2)}
                                        </Text>
                                    </View>
                                    <TouchableOpacity onPress={() => handleRemoveWhiteList(item)} style={styles.removeBtn}>
                                        <Text style={{ color: 'red', fontSize: 18, fontWeight: 'bold' }}>×</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )
                    }}
                />
            )}
        </View>
    )
}

export default WhiteList

const styles = StyleSheet.create({
    row: {
        borderWidth: 1,
        borderColor: '#eee',
        height: 60,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    removeBtn: {
        padding: 4,
    }
})
