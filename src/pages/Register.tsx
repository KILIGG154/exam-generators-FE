import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerTeacher } from '../services/api';
import type { RegisterTeacherDTO } from '../types';

export default function Register() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState<RegisterTeacherDTO>({
        firstName: '',
        lastName: '',
        email: '',
        password: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            const response = await registerTeacher(formData);
            
            if (response.code === 201) {
                // Đăng ký thành công
                alert('Đăng ký thành công! Vui lòng đăng nhập.');
                // Chuyển về trang login
                navigate('/login');
            } else if (response.code === 409) {
                // Email đã tồn tại
                setError('Email này đã được sử dụng. Vui lòng dùng email khác.');
            } else {
                setError(response.message || 'Đăng ký thất bại. Vui lòng thử lại.');
            }
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError('Đăng ký thất bại. Vui lòng thử lại.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-pink-200 to-blue-700">
            <div className="w-full max-w-md p-8 sm:p-12 bg-white/90 rounded-2xl shadow-2xl border-2 border-blue-300 flex flex-col items-center">
                <h3 className="text-3xl font-bold text-center text-blue-700 mb-8 drop-shadow-lg">Đăng ký</h3>
                {error && (
                    <div className="w-full p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">
                        {error}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
                    <div>
                        <label htmlFor="firstName" className="block mb-2 text-sm font-bold text-gray-900">Họ</label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                            placeholder="Nhập họ của bạn"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="lastName" className="block mb-2 text-sm font-bold text-gray-900">Tên</label>
                        <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                            placeholder="Nhập tên của bạn"
                            required
                        />
                    </div>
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
                            placeholder="Nhập email của bạn"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block mb-2 text-sm font-bold text-gray-900">Mật khẩu</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                            placeholder="Nhập mật khẩu của bạn"
                            required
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
                                Đang đăng ký...
                            </span>
                        ) : 'Đăng ký'}
                    </button>
                </form>
                <div className="mt-6 text-center">
                    <span className="text-gray-600">Đã có tài khoản? </span>
                    <button 
                        onClick={() => navigate('/login')}
                        className="text-blue-600 hover:text-blue-800 font-medium hover:underline transition-all duration-200"
                    >
                        Đăng nhập ngay
                    </button>
                </div>
            </div>
        </div>
    );
}
