import { FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SCREEN_NAME } from '../App'

const CoinList = ({ coins, redirectScreen, handleSearch }) => {
    return (
        <View style={{ paddingHorizontal: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ width: 18 }} />
                <Text style={{ fontSize: 18, fontWeight: '600', color: '#000' }}>Crypto Tracker</Text>
                <TouchableOpacity onPress={() => redirectScreen({ name: SCREEN_NAME.whiteList.name, data: null })}>
                    <Image source={require('./assest/images/fav.png')} style={{ height: 18, width: 18 }} />
                </TouchableOpacity>
            </View>
            <View style={{ marginTop: 20 }}>
                <TextInput
                    placeholder='Search by name or symbol'
                    onChangeText={handleSearch}
                    style={styles.searchInput}
                />
                <FlatList
                    data={coins}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    ItemSeparatorComponent={<View style={{ margin: 10 }} />}
                    renderItem={({ item }) => {
                        const isNegative = (item.price_change_24h ?? 0) < 0
                        return (
                            <TouchableOpacity
                                onPress={() => redirectScreen({ name: SCREEN_NAME.details.name, data: item })}
                                style={styles.row}
                            >
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                    <View style={{ flexDirection: 'row' }}>
                                        <View style={{ justifyContent: 'center' }}>
                                            <Text style={{ color: 'gray', fontSize: 12 }}>{item.market_cap_rank}</Text>
                                        </View>
                                        <View style={{ flexDirection: 'row', left: 10 }}>
                                            <Image source={{ uri: item.image }} style={{ height: 40, width: 40 }} />
                                            <View style={{ marginLeft: 12 }}>
                                                <Text style={{ color: '#000', fontWeight: '600' }}>{item.name}</Text>
                                                <Text style={{ textTransform: 'uppercase', color: 'gray', fontSize: 12 }}>{item.symbol}</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View style={{ justifyContent: 'center', right: 10 }}>
                                        <Text style={{ fontSize: 14, color: '#000', fontWeight: '700' }}>${item.current_price}</Text>
                                        <Text style={{ fontSize: 12, color: isNegative ? 'red' : 'green', fontWeight: '400', textAlign: 'right' }}>
                                            {item.price_change_24h?.toFixed(2)}
                                        </Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        )
                    }}
                />
            </View>
        </View>
    )
}

export default CoinList

const styles = StyleSheet.create({
    searchInput: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginBottom: 12,
        backgroundColor: '#fff',
    },
    row: {
        borderWidth: 1,
        borderColor: '#eee',
        height: 60,
        justifyContent: 'center',
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: '#fff',
    }
})
