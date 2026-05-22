import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useCoinContext } from './CoinContext'

const CoinList = () => {
    const navigation = useNavigation()
    const { filteredCoins, loader, handleSearch } = useCoinContext()

    if (loader) {
        return (
            <SafeAreaView style={styles.container}>
                <ActivityIndicator size="large" color="orange" style={styles.loader} />
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.innerContainer}>
                <View style={styles.header}>
                    <View style={styles.spacer} />
                    <Text style={styles.headerTitle}>Crypto Tracker</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('WhiteList')}>
                        <Image source={require('./assest/images/fav.png')} style={styles.icon} />
                    </TouchableOpacity>
                </View>
                <View style={styles.listContainer}>
                    <TextInput
                        placeholder='Search by name or symbol'
                        onChangeText={handleSearch}
                        style={styles.searchInput}
                    />
                    <FlatList
                        data={filteredCoins}
                        keyExtractor={(item) => item.id}
                        showsVerticalScrollIndicator={false}
                        ItemSeparatorComponent={<View style={styles.separator} />}
                        renderItem={({ item }) => {
                            const isNegative = (item.price_change_24h ?? 0) < 0
                            return (
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('CoinDetails', { coin: item })}
                                    style={styles.row}
                                >
                                    <View style={styles.rowInner}>
                                        <View style={styles.rowLeft}>
                                            <View style={styles.rankContainer}>
                                                <Text style={styles.rankText}>{item.market_cap_rank}</Text>
                                            </View>
                                            <View style={styles.coinInfo}>
                                                <Image source={{ uri: item.image }} style={styles.coinImage} />
                                                <View style={styles.coinNameContainer}>
                                                    <Text style={styles.coinName}>{item.name}</Text>
                                                    <Text style={styles.coinSymbol}>{item.symbol}</Text>
                                                </View>
                                            </View>
                                        </View>
                                        <View style={styles.priceContainer}>
                                            <Text style={styles.price}>${item.current_price}</Text>
                                            <Text style={[styles.priceChange, { color: isNegative ? 'red' : 'green' }]}>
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
        </SafeAreaView>
    )
}

export default CoinList

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f9f9f9' },
    loader: { flex: 1 },
    innerContainer: { paddingHorizontal: 16, flex: 1 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    spacer: { width: 18 },
    headerTitle: { fontSize: 18, fontWeight: '600', color: '#000' },
    icon: { height: 18, width: 18 },
    listContainer: { marginTop: 20, flex: 1 },
    searchInput: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginBottom: 12,
        backgroundColor: '#fff',
    },
    separator: { margin: 10 },
    row: {
        borderWidth: 1,
        borderColor: '#eee',
        height: 60,
        justifyContent: 'center',
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    rowInner: { flexDirection: 'row', justifyContent: 'space-between' },
    rowLeft: { flexDirection: 'row' },
    rankContainer: { justifyContent: 'center' },
    rankText: { color: 'gray', fontSize: 12 },
    coinInfo: { flexDirection: 'row', left: 10 },
    coinImage: { height: 40, width: 40 },
    coinNameContainer: { marginLeft: 12 },
    coinName: { color: '#000', fontWeight: '600' },
    coinSymbol: { textTransform: 'uppercase', color: 'gray', fontSize: 12 },
    priceContainer: { justifyContent: 'center', right: 10 },
    price: { fontSize: 14, color: '#000', fontWeight: '700' },
    priceChange: { fontSize: 12, fontWeight: '400', textAlign: 'right' },
})
