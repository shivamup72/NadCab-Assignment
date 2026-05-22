import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { MMKVLoader, create } from 'react-native-mmkv-storage'
import { Coin } from '../App'

const storage = new MMKVLoader().initialize()
const useStorage = create(storage)

type CoinContextType = {
  filteredCoins: Coin[]
  loader: boolean
  whiteList: Coin[]
  handleSearch: (text: string) => void
  handleMarkWhiteList: (item: Coin) => void
  handleRemoveWhiteList: (item: Coin) => void
}

const CoinContext = createContext<CoinContextType | null>(null)

export const useCoinContext = () => {
  const ctx = useContext(CoinContext)
  if (!ctx) throw new Error('useCoinContext must be used inside CoinProvider')
  return ctx
}

export const CoinProvider = ({ children }: { children: React.ReactNode }) => {
  const [cachedCoins, setCachedCoins] = useStorage<Coin[]>('coins_cache', [])
  const [whiteList, setWhiteList] = useStorage<Coin[]>('watchlist', [])
  const [searchQuery, setSearchQuery] = useState('')
  const [loader, setLoader] = useState((cachedCoins ?? []).length === 0)

  useEffect(() => {
    fetch(
      'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=true'
    )
      .then(r => r.json())
      .then((data: Coin[]) => setCachedCoins(data))
      .catch(console.error)
      .finally(() => setLoader(false))
  }, [])

  const filteredCoins = useMemo(() => {
    const coins = cachedCoins ?? []
    if (!searchQuery.trim()) return coins
    const query = searchQuery.toLowerCase()
    return coins.filter(
      item =>
        item.name.toLowerCase().includes(query) ||
        item.symbol.toLowerCase().includes(query)
    )
  }, [cachedCoins, searchQuery])

  const handleSearch = useCallback((text: string) => {
    setSearchQuery(text)
  }, [])

  const handleMarkWhiteList = useCallback((item: Coin) => {
    setWhiteList(prev => {
      const list = prev ?? []
      const exists = list.some(x => x.id === item.id)
      if (exists) return list.map(x => (x.id === item.id ? item : x))
      return [...list, item]
    })
  }, [])

  const handleRemoveWhiteList = useCallback((item: Coin) => {
    setWhiteList(prev => (prev ?? []).filter(x => x.id !== item.id))
  }, [])

  const value = useMemo(
    () => ({
      filteredCoins,
      loader,
      whiteList: whiteList ?? [],
      handleSearch,
      handleMarkWhiteList,
      handleRemoveWhiteList,
    }),
    [filteredCoins, loader, whiteList, handleSearch, handleMarkWhiteList, handleRemoveWhiteList]
  )

  return <CoinContext.Provider value={value}>{children}</CoinContext.Provider>
}
