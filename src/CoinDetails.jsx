import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useCoinContext } from './CoinContext'

const CoinDetails = () => {
    const navigation = useNavigation()
    const route = useRoute()
    const { handleMarkWhiteList } = useCoinContext()
    const coin = route.params?.coin

    const formatNumber = (num) => {
        if (num == null) return 'N/A'
        if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(2) + 'B'
        if (num >= 1_000_000) return (num / 1_000_000).toFixed(2) + 'M'
        if (num >= 1_000) return (num / 1_000).toFixed(2) + 'K'
        return String(num)
    }

    const priceChange = coin?.price_change_percentage_24h ?? 0
    const isPositive = priceChange >= 0

    const handleFav = () => {
        handleMarkWhiteList(coin)
        navigation.navigate('WhiteList')
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView style={styles.scrollView}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Image source={require('./assest/images/arrowback.png')} style={styles.icon} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>{coin?.name}</Text>
                    <TouchableOpacity onPress={handleFav}>
                        <Image source={require('./assest/images/fav.png')} style={styles.icon} />
                    </TouchableOpacity>
                </View>

                <View style={styles.coinCenter}>
                    <Image source={{ uri: coin?.image }} style={styles.coinImage} />
                    <View style={styles.nameRow}>
                        <Text style={styles.coinName}>{coin?.name}</Text>
                        <Text style={styles.coinSymbol}>({coin?.symbol})</Text>
                    </View>
                    <View style={styles.priceContainer}>
                        <Text style={styles.priceText}>${coin?.current_price}</Text>
                        <Text style={[styles.priceChange, { color: isPositive ? 'green' : 'red' }]}>
                            {isPositive ? '+' : ''}{priceChange.toFixed(2)}% (24h)
                        </Text>
                    </View>
                </View>

                <View style={styles.cardRow}>
                    <View style={styles.card}>
                        <Text style={styles.cardLabel}>Market Cap</Text>
                        <Text style={styles.cardValue}>${formatNumber(coin?.market_cap)}</Text>
                    </View>
                    <View style={styles.card}>
                        <Text style={styles.cardLabel}>24h Volume</Text>
                        <Text style={styles.cardValue}>${formatNumber(coin?.total_volume)}</Text>
                    </View>
                </View>

                <View style={styles.cardRowSmall}>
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

                <View style={styles.cardRowSmall}>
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
        </SafeAreaView>
    )
}

export default CoinDetails

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f9f9f9' },
    scrollView: { paddingHorizontal: 16 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    icon: { height: 18, width: 18 },
    headerTitle: { fontSize: 18, fontWeight: '600', color: '#000' },
    coinCenter: { alignItems: 'center', marginTop: 40 },
    coinImage: { height: 80, width: 80 },
    nameRow: { flexDirection: 'row', marginTop: 8 },
    coinName: { fontSize: 16, fontWeight: '600', color: '#000' },
    coinSymbol: { fontSize: 16, fontWeight: '600', color: '#000', left: 6, textTransform: 'uppercase' },
    priceContainer: { marginTop: 10 },
    priceText: { textAlign: 'center', fontSize: 18, fontWeight: 'bold', color: '#000' },
    priceChange: { textAlign: 'center', fontSize: 14, fontWeight: 'bold', marginTop: 4 },
    cardRow: { marginTop: 40, flexDirection: 'row', justifyContent: 'space-between' },
    cardRowSmall: { marginTop: 10, flexDirection: 'row', justifyContent: 'space-between' },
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
    },
})
