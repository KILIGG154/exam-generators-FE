import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getAllExams } from '../../services/api';
import { toast } from 'react-toastify';
import type { ExamResponse } from '../../types';

export const UserExams = () => {
    const navigate = useNavigate();
    const [exams, setExams] = useState<ExamResponse[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchExams = async () => {
            try {
                setLoading(true);
                const response = await getAllExams();
                if (response.code === 200) {
                    setExams(response.data);
                } else {
                    toast.error(response.message || 'Lỗi khi tải danh sách đề thi');
                }
            } catch (error) {
                console.error('Error fetching exams:', error);
                toast.error('Không thể tải danh sách đề thi');
            } finally {
                setLoading(false);
            }
        };

        fetchExams();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-2xl text-blue-600">Đang tải...</div>
            </div>
        );
    }

    return (
        <div>
            <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold">My Exams</h2>
                <button 
                    onClick={() => navigate('/exam')}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors hover:scale-105 active:scale-95 duration-200"
                >
                    + Create New Exam
                </button>
            </div>

            {exams.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {exams.map((exam) => (
                        <div 
                            key={exam.examId} 
                            className="p-6 bg-white rounded-2xl shadow-xl border-2 border-blue-300 hover:shadow-2xl transition-all duration-300"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <h4 className="text-xl font-bold text-blue-700">{exam.examTitle}</h4>
                                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                                    ID: {exam.examId}
                                </span>
                            </div>
                            <p className="text-gray-600 mb-4 text-sm">{exam.examDescription}</p>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-700 font-medium">Tổng điểm:</span>
                                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                                        {exam.totalMarks}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-700 font-medium">Thời gian:</span>
                                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold">
                                        {exam.durationInMinutes} phút
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 bg-white rounded-lg shadow">
                    <p className="text-gray-500 text-lg">Chưa có đề thi nào</p>
                    <p className="text-gray-400 mt-2">Nhấn nút "Create New Exam" để tạo đề thi mới</p>
                </div>
            )}
        </div>
    );
};
