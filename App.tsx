import { ScrollView, Text, TouchableOpacity, View, StatusBar } from 'react-native'
import React from 'react'
import products from './data'
import ProductCard from './components/ProductCard'

const App = () => {
    return (
        <>
            <StatusBar barStyle="light-content" backgroundColor="#059669" />
            <View className="flex-1 bg-gray-50">
                {/* Header Navigation */}
                <View className="w-full bg-emerald-600 pt-10 pb-4 px-5 shadow-lg">
                    {/* Logo & Brand */}
                    <View className="flex-row items-center justify-between mb-4">
                        <View className="flex-row items-center gap-3">
                            <View className="w-10 h-10 bg-white rounded-full items-center justify-center shadow">
                                <Text className="text-2xl">🛍️</Text>
                            </View>
                            <Text className="text-white text-xl font-extrabold tracking-wide">
                                Thanakit Shop
                            </Text>
                        </View>
                        <TouchableOpacity className="bg-white/20 p-2 rounded-full">
                            <Text className="text-xl">🔔</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Navigation Menu */}
                    <View className="flex-row justify-center gap-6">
                        <TouchableOpacity className="bg-white/20 px-4 py-2 rounded-full">
                            <Text className="text-white font-semibold">🏠 หน้าแรก</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="px-4 py-2">
                            <Text className="text-white/90 font-medium">📦 สินค้า</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="px-4 py-2">
                            <Text className="text-white/90 font-medium">🛒 ตะกร้า</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Hero Banner */}
                <View className="bg-gradient-to-br from-emerald-600 via-teal-500 to-cyan-500 mx-4 mt-4 p-6 rounded-3xl shadow-xl">
                    <View className="flex-row items-center justify-between">
                        <View className="flex-1">
                            <Text className="text-sm text-white/80 font-medium mb-1">
                                ยินดีต้อนรับสู่
                            </Text>
                            <Text className="text-3xl text-white font-extrabold mb-2">
                                Thanakit Shop
                            </Text>
                            <Text className="text-base text-white/90">
                                ร้านขายอุปกรณ์ไอทีคุณภาพดี 💻
                            </Text>
                            <TouchableOpacity className="bg-white mt-4 px-5 py-2.5 rounded-full self-start shadow">
                                <Text className="text-emerald-600 font-bold">ช้อปเลย →</Text>
                            </TouchableOpacity>
                        </View>
                        <Text className="text-6xl">🎁</Text>
                    </View>
                </View>

                {/* Products Section */}
                <View className="px-4 mt-6">
                    <View className="flex-row items-center justify-between mb-4">
                        <View>
                            <Text className="text-2xl font-extrabold text-gray-800">
                                สินค้าทั้งหมด
                            </Text>
                            <Text className="text-sm text-gray-500 mt-1">
                                พบ {products.length} รายการ
                            </Text>
                        </View>
                        <TouchableOpacity className="bg-emerald-100 px-4 py-2 rounded-full">
                            <Text className="text-emerald-700 font-semibold text-sm">ดูทั้งหมด</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Products Grid */}
                <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
                    <View className="flex-row flex-wrap justify-between pb-6">
                        {products.map((p) => (
                            <View key={p.id} className="w-[48%] mb-4">
                                <ProductCard
                                    name={p.name}
                                    price={p.price}
                                    image={p.image}
                                />
                            </View>
                        ))}
                    </View>
                </ScrollView>

                {/* Footer */}
                <View className="bg-white border-t border-gray-200 p-4">
                    <Text className="text-center text-gray-500 text-sm">
                        © 2026 Thanakit Shop - All Rights Reserved
                    </Text>
                </View>
            </View>
        </>
    )
}
export default App
