import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginTeacher } from '../services/api';
import { useAuthStore } from '../store/authStore';
import type { LoginDTO, Teacher } from '../types';
import { toast } from 'react-toastify';

export default function Login() {
    const navigate = useNavigate();
    const login = useAuthStore(state => state.login);
    const [formData, setFormData] = useState<LoginDTO>({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const checkUserRole = (teacher: Teacher): 'ADMIN' | 'TEACHER' | null => {
        // Kiểm tra từ authorities của teacher
        const isAdmin = teacher.authorities.some(auth => 
            auth.authority === 'ADMIN' || auth.authority === 'ROLE_ADMIN'
        );
        const isTeacher = teacher.authorities.some(auth => 
            auth.authority === 'TEACHER' || auth.authority === 'ROLE_TEACHER'
        );

        if (isAdmin) return 'ADMIN';
        if (isTeacher) return 'TEACHER';
        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            const response = await loginTeacher(formData);
            if (response.code === 200 && response.data?.teacher) {
                const { teacher } = response.data;
                const token = response.data.token || '';
                
                try {
                    // Lưu thông tin đăng nhập trước
                    login(token, teacher);                    // Kiểm tra role từ thông tin teacher
                    const userRole = checkUserRole(teacher);

                    // Kiểm tra và xử lý role
                    if (!userRole) {
                        toast.error('Vai trò không hợp lệ. Vui lòng liên hệ quản trị viên.');
                        setError('Invalid role. Please contact administrator.');
                        return;
                    }

                    // Hiển thị toast thành công và điều hướng
                    const destination = userRole === 'ADMIN' ? '/admin' : '/exam';                    toast.success('Đăng nhập thành công! 🎉', {
                        position: "top-center",
                        autoClose: 1500,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        theme: "light",
                        onClose: () => navigate(destination)
                    });} catch (error) {
                    console.error('Error processing login:', error);
                    toast.error('Có lỗi xảy ra khi đăng nhập. Vui lòng thử lại.');
                    setError('An error occurred during login. Please try again.');
                    return;
                }
            } else {
                toast.error(response.message || 'Đăng nhập thất bại.');
                setError(response.message);
            }
        } catch (error) {
            toast.error('Đăng nhập thất bại. Vui lòng thử lại.');
            // setError('Login failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-pink-200 to-blue-700">
            <div className="w-full max-w-md p-8 sm:p-12 bg-white/90 rounded-2xl shadow-2xl border-2 border-blue-300 flex flex-col items-center">
                <h3 className="text-3xl font-bold text-center text-blue-700 mb-8 drop-shadow-lg">Login</h3>
                {error && (
                    <div className="w-full p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">
                        {error}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
                    <div>
                        <label htmlFor="email" className="block mb-2 text-sm font-bold text-gray-900">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                            placeholder="Enter your email"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block mb-2 text-sm font-bold text-gray-900">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                            placeholder="Enter your password"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-pink-400 text-white font-bold text-lg shadow-md hover:from-pink-400 hover:to-blue-500 hover:scale-105 transition-all duration-300 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                        {isLoading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                Logging in...
                            </span>
                        ) : 'Login'}
                    </button>
                </form>
                <div className="mt-6 text-center">
                    <span className="text-gray-600">Chưa có tài khoản? </span>
                    <button 
                        onClick={() => navigate('/register')}
                        className="text-blue-600 hover:text-blue-800 font-medium hover:underline transition-all duration-200"
                    >
                        Đăng ký ngay
                    </button>
                </div>
            </div>
        </div>
    );
}