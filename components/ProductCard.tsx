import { Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'

const ProductCard = (props: any) => {
    return (
        <View className="bg-white h-full rounded-2xl overflow-hidden shadow-xl border border-gray-100">
            {/* รูปภาพสินค้า */}
            <View className="relative">
                <Image
                    source={{ uri: props.image }}
                    className="w-full h-44"
                    resizeMode="cover"
                />
                {/* Badge ลดราคา */}
                <View className="absolute top-2 left-2 bg-red-500 px-2 py-1 rounded-full">
                    <Text className="text-white text-xs font-bold">ลดราคา</Text>
                </View>
                {/* ปุ่มหัวใจ */}
                <TouchableOpacity className="absolute top-2 right-2 bg-white/80 p-2 rounded-full shadow">
                    <Text className="text-red-500 text-lg">♡</Text>
                </TouchableOpacity>
            </View>

            {/* ข้อมูลสินค้า */}
            <View className="p-4 flex-1 gap-2">
                <Text className="text-base font-bold text-gray-800" numberOfLines={2}>
                    {props.name}
                </Text>

                {/* ราคา */}
                <View className="flex-row items-center gap-2">
                    <Text className="text-lg font-extrabold text-emerald-600">
                        ฿{props.price?.toLocaleString()}
                    </Text>
                    <Text className="text-xs text-gray-400 line-through">
                        ฿{(props.price * 1.2)?.toFixed(0)}
                    </Text>
                </View>

                {/* ปุ่มใส่ตะกร้า */}
                <TouchableOpacity
                    onPress={() => alert("🛒 เพิ่มสินค้าลงตะกร้าแล้ว!")}
                    className="bg-gradient-to-r from-emerald-500 to-teal-600 mt-auto px-4 py-3 rounded-xl items-center flex-row justify-center gap-2 shadow-md"
                    activeOpacity={0.8}
                >
                    <Text className="text-lg">🛒</Text>
                    <Text className="text-white font-bold text-sm">ใส่ตะกร้า</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
export default ProductCard
