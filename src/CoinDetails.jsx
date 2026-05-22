import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SCREEN_NAME } from '../App'

const CoinDetails = ({ redirectScreen, data, markWhiteList }) => {
    const formatNumber = (num) => {
        if (num == null) return 'N/A'
        if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(2) + 'B'
        if (num >= 1_000_000) return (num / 1_000_000).toFixed(2) + 'M'
        if (num >= 1_000) return (num / 1_000).toFixed(2) + 'K'
        return String(num)
    }

    const coin = data?.data
    const priceChange = coin?.price_change_percentage_24h ?? 0
    const isPositive = priceChange >= 0

    const handleMarkWhiteList = () => {
        markWhiteList(coin)
        redirectScreen({ name: SCREEN_NAME.whiteList.name, data: null })
    }

    return (
        <ScrollView style={{ paddingHorizontal: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <TouchableOpacity onPress={() => redirectScreen({ name: SCREEN_NAME.home.name, data: null })}>
                    <Image source={require('./assest/images/arrowback.png')} style={{ height: 18, width: 18 }} />
                </TouchableOpacity>
                <Text style={{ fontSize: 18, fontWeight: '600', color: '#000' }}>{coin?.name}</Text>
                <TouchableOpacity onPress={handleMarkWhiteList}>
                    <Image source={require('./assest/images/fav.png')} style={{ height: 18, width: 18 }} />
                </TouchableOpacity>
            </View>

            <View style={{ alignItems: 'center', marginTop: 40 }}>
                <Image source={{ uri: coin?.image }} style={{ height: 80, width: 80 }} />
                <View style={{ flexDirection: 'row', marginTop: 8 }}>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: '#000' }}>{coin?.name}</Text>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: '#000', left: 6, textTransform: 'uppercase' }}>
                        ({coin?.symbol})
                    </Text>
                </View>
                <View style={{ marginTop: 10 }}>
                    <Text style={{ textAlign: 'center', fontSize: 18, fontWeight: 'bold', color: '#000' }}>
                        ${coin?.current_price}
                    </Text>
                    <Text style={{ textAlign: 'center', fontSize: 14, fontWeight: 'bold', color: isPositive ? 'green' : 'red', marginTop: 4 }}>
                        {isPositive ? '+' : ''}{priceChange.toFixed(2)}% (24h)
                    </Text>
                </View>
            </View>

            <View style={{ marginTop: 40, flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={styles.card}>
                    <Text style={styles.cardLabel}>Market Cap</Text>
                    <Text style={styles.cardValue}>${formatNumber(coin?.market_cap)}</Text>
                </View>
                <View style={styles.card}>
                    <Text style={styles.cardLabel}>24h Volume</Text>
                    <Text style={styles.cardValue}>${formatNumber(coin?.total_volume)}</Text>
                </View>
            </View>

            <View style={{ marginTop: 10, flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={styles.card}>
                    <Text style={styles.cardLabel}>Circulating Supply</Text>
                    <Text style={styles.cardValue}>
                        {formatNumber(coin?.circulating_supply)} {coin?.symbol?.toUpperCase()}
                    </Text>
                </View>
                <View style={styles.card}>
                    <Text style={styles.cardLabel}>Max Supply</Text>
                    <Text style={styles.cardValue}>
                        {formatNumber(coin?.max_supply)} {coin?.symbol?.toUpperCase()}
                    </Text>
                </View>
            </View>

            <View style={{ marginTop: 10, flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={styles.card}>
                    <Text style={styles.cardLabel}>24h High</Text>
                    <Text style={styles.cardValue}>${coin?.high_24h}</Text>
                </View>
                <View style={styles.card}>
                    <Text style={styles.cardLabel}>24h Low</Text>
                    <Text style={styles.cardValue}>${coin?.low_24h}</Text>
                </View>
            </View>
        </ScrollView>
    )
}

export default CoinDetails

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        height: 100,
        width: '46%',
        borderRadius: 10,
        elevation: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
    cardLabel: {
        color: 'gray',
        fontSize: 13,
        fontWeight: '400',
        marginBottom: 6,
    },
    cardValue: {
        color: '#000',
        fontSize: 14,
        fontWeight: '800',
    }
})
