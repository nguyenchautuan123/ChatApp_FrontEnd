import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import apiManager from '../api/apiManager';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {
    const [isLoading, setisLoading] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        if(isLoading) return;

        setisLoading(true);

        if(username === '' || password === ''){
            Toast.show({
                type: 'info',
                text1: 'Thông báo',
                text2: 'Vui lòng nhập đầy đủ thông tin',
            });
        }

        try {
            const response = await apiManager.post('/auth/login', {
                username,
                password,
            });
            if(response.data.status){
                // 1. Lưu thông tin user vào bộ nhớ máy để lần sau không cần login lại
                await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
                navigation.navigate("Main");
                
            }else{
                Toast.show({
                    type: 'error',
                    text1: 'Thất bại',
                    text2: 'Đăng nhập thất bại',
                }, response.data.msg);
            }
        } catch (error) {
            console.error("Lỗi kết nối", error);
            Toast.show({
                type: 'error',
                text1: 'Lỗi',
                text2: 'Lỗi hệ thống',
            });
        } finally {
            setisLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ backgroundColor: '#fff', flex: 1 }}>
            <ScrollView style={styles.scrollContainer}>
                <SafeAreaView style={styles.container}>
                    <View style={styles.loginContainer}>
                        <Text style={styles.title}>Login</Text>
                        <TextInput
                            style={styles.usernameInput}
                            placeholder="Username"
                            placeholderTextColor="black"
                            onChangeText={setUsername}
                            value={username}
                            editable={!isLoading}
                        />
                        <TextInput
                            style={styles.passwordInput}
                            placeholder="Password"
                            placeholderTextColor="black"
                            secureTextEntry={true}
                            onChangeText={setPassword}
                            value={password}
                            editable={!isLoading}
                        />
                        <TouchableOpacity style={styles.forgotPassword}>
                            <Text style={styles.forgotPasswordText}>Quên mật khẩu ?</Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                            style={[styles.loginButton, {opacity: isLoading ? 0.7 : 1 }]}  
                            onPress={handleLogin}
                            disabled={isLoading} // Vô hiệu hóa nút khi đang loading
                        >
                            {isLoading ? (
                                <ActivityIndicator size="small" color="#fff" /> // Hiện vòng xoay
                            ) : (
                                <Text style={styles.loginButtonText}>LOGIN</Text>
                            )}
                        </TouchableOpacity>
                        <TouchableOpacity style={{ marginTop: 15 }} onPress={() => navigation.navigate("Register")}>
                            <Text style={{ color: 'cyan' }}>Chưa có tài khoản ? Tạo tài khoản mới</Text>
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </ScrollView>
            <Toast />
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 200,
    },
    loginContainer: {
        backgroundColor: '#f0ffff',
        alignItems: 'center',
        padding: 20,
        borderRadius: 10,
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    usernameInput: {
        height: 60,
        width: 300,
        marginBottom: 15,
        backgroundColor: 'cyan',
        borderRadius: 10,
        paddingHorizontal: 10,
    },
    passwordInput: {
        height: 60,
        width: 300,
        backgroundColor: 'cyan',
        borderRadius: 10,
        paddingHorizontal: 10,
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        padding: 10,
    },
    forgotPasswordText: {
        color: 'cyan',
    },
    loginButton: {
        height: 60,
        width: 100,
        alignContent: 'center',
        justifyContent: 'center',
        backgroundColor: 'cyan',
        borderRadius: 10,
    },
    loginButtonText: {
        textAlign: 'center',
    },
});