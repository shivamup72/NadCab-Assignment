import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import CoinList from './src/CoinList'
import CoinDetails from './src/CoinDetails'
import WhiteList from './src/WhiteList'
import { CoinProvider } from './src/CoinContext'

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

export type RootStackParamList = {
  CoinList: undefined
  CoinDetails: { coin: Coin }
  WhiteList: undefined
}

const Stack = createNativeStackNavigator<RootStackParamList>()

const App = () => {
  return (
    <SafeAreaProvider>
      <CoinProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="CoinList" component={CoinList} />
            <Stack.Screen name="CoinDetails" component={CoinDetails} />
            <Stack.Screen name="WhiteList" component={WhiteList} />
          </Stack.Navigator>
        </NavigationContainer>
      </CoinProvider>
    </SafeAreaProvider>
  )
}

export default App
