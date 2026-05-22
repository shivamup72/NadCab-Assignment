import { ActivityIndicator, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import CoinList from './src/CoinList.jsx'
import CoinDetails from './src/CoinDetails.jsx'
import WhiteList from './src/WhiteList.jsx'

export type Coin = {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  price_change_24h: number
  price_change_percentage_24h: number
  market_cap_change_percentage_24h: number
  circulating_supply: number
  max_supply: number | null
  total_volume: number
  high_24h: number
  low_24h: number
}

export const SCREEN_NAME = {
  home: { name: 'CoinList', data: null },
  details: { name: 'CoinDetails', data: null },
  whiteList: { name: 'WhiteList', data: null }
}

const App = () => {
  const [defaultScreen, setDefaultScreen] = useState(SCREEN_NAME.home)
  const [coinsData, setCoinsData] = useState<Coin[]>([])
  const [filteredCoins, setFilteredCoins] = useState<Coin[]>([])
  const [loader, setLoader] = useState(true)
  const [whiteListData, setWhiteListData] = useState<Coin[]>([])

  useEffect(() => {
    getCoinList()
  }, [])

  const getCoinList = () => {
    fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=true')
      .then((response) => response.json())
      .then((result) => {
        setCoinsData(result)
        setFilteredCoins(result)
      })
      .catch((error) => console.error(error))
      .finally(() => setLoader(false))
  }

  const handleSearch = (text) => {
    if (!text || text.trim() === '') {
      setFilteredCoins(coinsData)
      return
    }
    const query = text.toLowerCase()
    const result = coinsData.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.symbol.toLowerCase().includes(query)
    )
    setFilteredCoins(result)
  }

  const handleWhiteList = (item) => {
    setWhiteListData((prev) => {
      const exists = prev.some((x) => x.id === item.id)
      if (exists) {
        return prev.map((x) => (x.id === item.id ? item : x))
      }
      return [...prev, item]
    })
  }

  const handleRemoveWhiteList = (item) => {
    setWhiteListData((prev) => prev.filter((x) => x.id !== item.id))
  }

  if (defaultScreen.name === SCREEN_NAME.details.name) {
    return (
      <SafeAreaView style={styles.container}>
        <CoinDetails
          redirectScreen={setDefaultScreen}
          data={defaultScreen}
          markWhiteList={handleWhiteList}
        />
      </SafeAreaView>
    )
  }

  if (defaultScreen.name === SCREEN_NAME.whiteList.name) {
    return (
      <SafeAreaView style={styles.container}>
        <WhiteList
          redirectScreen={setDefaultScreen}
          data={whiteListData}
          handleRemoveWhiteList={handleRemoveWhiteList}
        />
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      {loader
        ? <ActivityIndicator size={'large'} color={'orange'} style={styles.loader} />
        : <CoinList coins={filteredCoins} redirectScreen={setDefaultScreen} handleSearch={handleSearch} />
      }
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  loader: { flex: 1 }
})
