import * as SecureStore from 'expo-secure-store';

const USER_KEY = 'user';
const SESSION_KEY = 'session';

export async function saveUser(user: {
    name: string;
    email: string;
    password: string;
    confirmPassword?: string;
}) {
    try {
        await SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
    } catch (error) {
        console.error('Error saving user:', error);
        throw error;
    }
}

export async function getUser() {
    try {
        const data = await SecureStore.getItemAsync(USER_KEY);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error retrieving user:', error);
        throw error;
    }
}

export async function deleteUser() {
    try {
        await SecureStore.deleteItemAsync(USER_KEY);
    } catch (error) {
        console.error('Error deleting user:', error);
        throw error;
    }
}

export async function saveSession(session: {
    Token: string;
    email: string;
    timestamp: string;

}) {
    try {
        await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
    }
    catch (error) {
        console.error('Error saving session:', error);
        throw error;
    }
}

export async function getSession() {
    try {
        const data = await SecureStore.getItemAsync(SESSION_KEY);
        return data ? JSON.parse(data) : null;
    }
    catch (error) {
        console.error('Error retrieving session:', error);
        throw error;
    }
}

export async function deleteSession() {
    try {
        await SecureStore.deleteItemAsync(SESSION_KEY);
    }catch (error) {
        console.error('Error deleting session:', error);
        throw error;
    }
}