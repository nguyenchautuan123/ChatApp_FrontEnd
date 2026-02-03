import React from "react";
import { StyleSheet, Text, View } from 'react-native';
import Toast from 'react-native-toast-message';

export default function MessageScreen() {
    return (
        <View style={styles.container}>
            <Text>Đây là nơi 2 người dùng nhắn tin với nhau</Text>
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