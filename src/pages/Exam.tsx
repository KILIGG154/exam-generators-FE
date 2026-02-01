import { useState } from 'react';
import { Header } from '../components/layout/Header';
import { useNavigate } from 'react-router-dom';
import { createExam, type CreateExamRequest } from '../services/api';
import { toast } from 'react-toastify';

interface ExamFormData {
    examTitle: string;
    examDescription: string;
    totalMarks: number;
    passingMarks: number;
    durationInMinutes: number;
}

export default function Exam() {    
    const navigate = useNavigate();
    const [formData, setFormData] = useState<ExamFormData>({
        examTitle: '',
        examDescription: '',
        totalMarks: 10,
        passingMarks: 4,
        durationInMinutes: 45
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'examTitle' || name === 'examDescription' ? value : Number(value)
        }));
    };
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        
        try {
            const response = await createExam(formData);
            if (response.code === 201) {                // Reset form sau khi tạo thành công
                setFormData({
                    examTitle: '',
                    examDescription: '',
                    totalMarks: 10,
                    passingMarks: 4,
                    durationInMinutes: 45
                });                toast.success('Tạo đề thi thành công! 🎉', {
                    position: "top-center",
                    autoClose: 1500,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    theme: "light",
                    onClose: () => navigate('/home')
                });
            } else {
                toast.error(response.message || 'Có lỗi xảy ra khi tạo đề thi');
                setError(response.message || 'Có lỗi xảy ra khi tạo đề thi');
            }
        } catch (error) {
            toast.error('Có lỗi xảy ra khi tạo đề thi');
            setError('Có lỗi xảy ra khi tạo đề thi');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <Header />

            <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white/90 rounded-2xl shadow-xl border border-blue-200 p-8">
                    <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">Tạo bài kiểm tra</h2>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Tiêu đề */}
                        <div>                            <label htmlFor="examTitle" className="block text-sm font-medium text-gray-700 mb-1">
                                Tiêu đề kiểm tra
                            </label>
                            <input
                                type="text"
                                id="examTitle"
                                name="examTitle"
                                required
                                value={formData.examTitle}
                                onChange={handleChange}
                                disabled={isLoading}
                                className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 disabled:opacity-70"
                                placeholder="Nhập tiêu đề bài kiểm tra"
                            />
                        </div>

                        {/* Mô tả */}
                        <div>                            <label htmlFor="examDescription" className="block text-sm font-medium text-gray-700 mb-1">
                                Mô tả
                            </label>
                            <textarea
                                id="examDescription"
                                name="examDescription"
                                rows={4}
                                value={formData.examDescription}
                                onChange={handleChange}
                                disabled={isLoading}
                                className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 disabled:opacity-70"
                                placeholder="Nhập mô tả về bài kiểm tra"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Tổng điểm */}
                            <div>                                <label htmlFor="totalMarks" className="block text-sm font-medium text-gray-700 mb-1">
                                    Tổng điểm
                                </label>
                                <input
                                    type="number"
                                    id="totalMarks"
                                    name="totalMarks"
                                    required
                                    min="0"
                                    step="0.5"
                                    value={formData.totalMarks}
                                    onChange={handleChange}
                                    disabled={isLoading}
                                    className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 disabled:opacity-70"
                                />
                            </div>

                            {/* Điểm tối thiểu */}
                            <div>                                <label htmlFor="passingMarks" className="block text-sm font-medium text-gray-700 mb-1">
                                    Điểm tối thiểu
                                </label>
                                <input
                                    type="number"
                                    id="passingMarks"
                                    name="passingMarks"
                                    required
                                    min="0"
                                    step="0.5"
                                    value={formData.passingMarks}
                                    onChange={handleChange}
                                    disabled={isLoading}
                                    className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 disabled:opacity-70"
                                />
                            </div>

                            {/* Thời gian */}
                            <div>                                <label htmlFor="durationInMinutes" className="block text-sm font-medium text-gray-700 mb-1">
                                    Thời gian (phút)
                                </label>
                                <input
                                    type="number"
                                    id="durationInMinutes"
                                    name="durationInMinutes"
                                    required
                                    min="1"
                                    value={formData.durationInMinutes}
                                    onChange={handleChange}
                                    disabled={isLoading}
                                    className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 disabled:opacity-70"
                                />
                            </div>
                        </div>

                        {/* Button Submit */}
                        <div className="pt-4">                            {error && (
                                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
                                    {error}
                                </div>
                            )}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold text-lg shadow-md hover:from-blue-600 hover:to-blue-800 hover:scale-105 transition-all duration-300 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                            >
                                {isLoading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Đang tạo...
                                    </span>
                                ) : 'Tạo bài kiểm tra'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
    
        </div>
    </>
);
    
}
