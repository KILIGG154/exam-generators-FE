// Đây là no lưu trữ các API

import { create } from 'zustand';
import type { Teacher } from '../types';

interface AuthState {
    isAuthenticated: boolean;
    user: Teacher | null;
    token: string | null;
    accountId: number | null;
    login: (token: string, user: Teacher) => void;
    logout: () => void;
}

// Khởi tạo state từ localStorage nếu có
const getInitialState = () => ({
    isAuthenticated: !!localStorage.getItem('token'),
    user: null,
    token: localStorage.getItem('token'),
    accountId: localStorage.getItem('accountId') ? Number(localStorage.getItem('accountId')) : null,
});

export const useAuthStore = create<AuthState>((set) => ({
    ...getInitialState(),
    login: (token, user) => {
        // Chỉ lưu token và accountId vào localStorage
        localStorage.setItem('token', token);
        localStorage.setItem('accountId', user.teacherId.toString());
        
        // Cập nhật state
        set({ 
            isAuthenticated: true, 
            token, 
            user,
            accountId: user.teacherId 
        });
    },
    logout: () => {
        // Xóa khỏi localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('accountId');
        
        // Cập nhật state
        set({ 
            isAuthenticated: false, 
            token: null, 
            user: null,
            accountId: null 
        });
    },
}));