import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import apiManager from '../api/apiManager';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RegisterScreen({ navigation }){
    const [isLoading, setisLoading] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleRegister = async () => {
        if(isLoading) return;

        if(username === '' || password === '' || confirmPassword === ''){
            Toast.show({
                type: 'info',
                text1: 'Thông báo',
                text2: 'Vui lòng nhập đầy đủ thông tin',
            });
        }

        if(confirmPassword !== password){
            Toast.show({
                type: 'info',
                text1: 'Lỗi đăng ký',
                text2: 'Mật khẩu xác nhận không khớp'
            });
        }

        setisLoading(true)

        //Gọi API 
        try {
            const response = await apiManager.post('/auth/register', {
                username,
                password,
            });

            if(response.data.status){
                Toast.show({
                    type: 'info',
                    text1: 'Thông báo',
                    text2: 'Đăng ký thành công',
                });
                navigation.navigate("Login");
            }else{
                Toast.show({
                    type: 'info',
                    text1: 'Thông báo',
                    text2: 'Đăng ký thất bại, vui lòng thử lại',
                }, response.data.msg);
            }
        } catch (error) {
            console.error("Lỗi kết nối,", error);
            Toast.show({
                type: 'error',
                text1: 'Thông báo',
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
                        <Text style={styles.title}>Register</Text>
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
                        <TextInput
                            style={styles.confirmPasswordInput}
                            placeholder="Confirm Password"
                            placeholderTextColor="black"
                            secureTextEntry={true}
                            onChangeText={setConfirmPassword}
                            value={confirmPassword}
                            editable={!isLoading}
                        />
                        <TouchableOpacity 
                            style={[styles.loginButton, {opacity: isLoading ? 0.7 : 1 }]} 
                            onPress={handleRegister}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <ActivityIndicator size="small" color="#fff" />
                            ) : (
                                <Text style={styles.loginButtonText}>SIGN UP</Text>
                            )}
                        </TouchableOpacity>
                        <TouchableOpacity style={{ marginTop: 15 }} onPress={() => navigation.goBack()}>
                            <Text style={{ color: 'cyan' }}>Đã có tài khoản ? Đăng nhập</Text>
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
    },
    passwordInput: {
        height: 60,
        width: 300,
        marginBottom: 15,
        backgroundColor: 'cyan',
        borderRadius: 10,
    },
    confirmPasswordInput: {
        height: 60,
        width: 300,
        marginBottom: 15,
        backgroundColor: 'cyan',
        borderRadius: 10,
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