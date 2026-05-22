import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useCoinContext } from './CoinContext'

const WhiteList = () => {
    const navigation = useNavigation()
    const { whiteList, handleRemoveWhiteList } = useCoinContext()

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.innerContainer}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Image source={require('./assest/images/arrowback.png')} style={styles.icon} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Watchlist</Text>
                    <View style={styles.spacer} />
                </View>

                {whiteList.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No coins in watchlist</Text>
                        <Text style={styles.emptySubText}>Tap the star on any coin to add it</Text>
                    </View>
                ) : (
                    <FlatList
                        data={whiteList}
                        keyExtractor={(item) => item.id}
                        showsVerticalScrollIndicator={false}
                        style={styles.list}
                        ItemSeparatorComponent={<View style={styles.separator} />}
                        renderItem={({ item }) => {
                            const isNegative = (item.price_change_24h ?? 0) < 0
                            return (
                                <View style={styles.row}>
                                    <View style={styles.rowLeft}>
                                        <Image source={{ uri: item.image }} style={styles.coinImage} />
                                        <View style={styles.coinNameContainer}>
                                            <Text style={styles.coinName}>{item.name}</Text>
                                            <Text style={styles.coinSymbol}>{item.symbol}</Text>
                                        </View>
                                    </View>
                                    <View style={styles.rowRight}>
                                        <View style={styles.priceContainer}>
                                            <Text style={styles.price}>${item.current_price}</Text>
                                            <Text style={[styles.priceChange, { color: isNegative ? 'red' : 'green' }]}>
                                                {item.price_change_24h?.toFixed(2)}
                                            </Text>
                                        </View>
                                        <TouchableOpacity onPress={() => handleRemoveWhiteList(item)} style={styles.removeBtn}>
                                            <Text style={styles.removeBtnText}>×</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            )
                        }}
                    />
                )}
            </View>
        </SafeAreaView>
    )
}

export default WhiteList

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f9f9f9' },
    innerContainer: { paddingHorizontal: 16, flex: 1 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    icon: { height: 18, width: 18 },
    headerTitle: { fontSize: 18, fontWeight: '600', color: '#000' },
    spacer: { width: 18 },
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    emptyText: { color: 'gray', fontSize: 16 },
    emptySubText: { color: 'gray', fontSize: 13, marginTop: 4 },
    list: { marginTop: 20 },
    separator: { margin: 8 },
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
    rowLeft: { flexDirection: 'row', alignItems: 'center' },
    coinImage: { height: 36, width: 36 },
    coinNameContainer: { marginLeft: 12 },
    coinName: { fontWeight: '600', color: '#000' },
    coinSymbol: { textTransform: 'uppercase', color: 'gray', fontSize: 12 },
    rowRight: { flexDirection: 'row', alignItems: 'center' },
    priceContainer: { marginRight: 16, alignItems: 'flex-end' },
    price: { fontWeight: '700', color: '#000' },
    priceChange: { fontSize: 12 },
    removeBtn: { padding: 4 },
    removeBtnText: { color: 'red', fontSize: 18, fontWeight: 'bold' },
})
