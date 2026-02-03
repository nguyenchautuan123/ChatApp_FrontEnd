import React from "react";
import { StyleSheet, Text, View } from 'react-native';
import Toast from 'react-native-toast-message';

export default function SettingScreen() {
    return (
        <View style={styles.container}>
            <Text>Đây là màn hình cài đặt nơi hiển thị tên người dùng, ảnh đại diện,...</Text>
          <Toast />
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});