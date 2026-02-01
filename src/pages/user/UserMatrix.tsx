import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { getAllMatrices, getMatrixQuestions } from '../../services/api';
import type { MatrixResponse, MatrixQuestionResponse } from '../../types';

export const UserMatrix = () => {
    const [matrices, setMatrices] = useState<MatrixResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedMatrix, setSelectedMatrix] = useState<MatrixResponse | null>(null);
    const [matrixQuestions, setMatrixQuestions] = useState<MatrixQuestionResponse[]>([]);
    const [loadingQuestions, setLoadingQuestions] = useState(false);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        fetchMatrices();
    }, []);    const fetchMatrices = async () => {
        try {
            setLoading(true);
            const data = await getAllMatrices();
            setMatrices(data);
        } catch (error) {
            console.error('Error fetching matrices:', error);
            toast.error('Failed to load matrices');
        } finally {
            setLoading(false);
        }
    };

    const handleMatrixClick = async (matrix: MatrixResponse) => {
        setSelectedMatrix(matrix);
        setShowModal(true);
        setLoadingQuestions(true);

        try {
            const response = await getMatrixQuestions();
            if (response.code === 200) {
                // Filter questions for the selected matrix
                const filteredQuestions = response.data.filter(
                    mq => mq.matrix.matrixId === matrix.matrixId
                );
                setMatrixQuestions(filteredQuestions);
            }
        } catch (error) {
            console.error('Error fetching matrix questions:', error);
            toast.error('Failed to load questions');
        } finally {
            setLoadingQuestions(false);
        }
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedMatrix(null);
        setMatrixQuestions([]);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-xl text-gray-600">Loading matrices...</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">My Matrices</h1>
                <p className="text-gray-600">View and manage your exam matrices</p>
            </div>

            {matrices.length === 0 ? (
                <div className="text-center py-12">
                    <div className="text-6xl mb-4">📊</div>
                    <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Matrices Found</h3>
                    <p className="text-gray-500">You haven't created any matrices yet.</p>
                </div>
            ) : (                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {matrices.map((matrix) => (
                        <div
                            key={matrix.matrixId}
                            onClick={() => handleMatrixClick(matrix)}
                            className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden cursor-pointer transform hover:scale-105"
                        >
                            <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-4">
                                <h3 className="text-xl font-bold text-white truncate">
                                    {matrix.matrixName}
                                </h3>
                                <p className="text-purple-100 text-sm">ID: {matrix.matrixId}</p>
                            </div>
                            <div className="p-6">
                                {matrix.matrixDescription && (
                                    <p className="text-gray-600 mb-4 line-clamp-2">
                                        {matrix.matrixDescription}
                                    </p>
                                )}
                                <div className="space-y-2">
                                    <div className="flex items-center text-gray-700">
                                        <span className="font-semibold mr-2">📝 Total Questions:</span>
                                        <span>{matrix.totalQuestions || 'N/A'}</span>
                                    </div>
                                    {matrix.exams && matrix.exams.length > 0 && (
                                        <div className="flex items-center text-gray-700">
                                            <span className="font-semibold mr-2">🎓 Linked Exams:</span>
                                            <span>{matrix.exams.length}</span>
                                        </div>
                                    )}
                                    {matrix.createdAt && (
                                        <div className="flex items-center text-gray-500 text-sm mt-4">
                                            <span className="mr-2">🕒</span>
                                            <span>{new Date(matrix.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    )}                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal hiển thị chi tiết Matrix */}
            {showModal && selectedMatrix && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-6 text-white">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-3xl font-bold mb-2">{selectedMatrix.matrixName}</h2>
                                    <p className="text-purple-100">ID: {selectedMatrix.matrixId}</p>
                                    {selectedMatrix.matrixDescription && (
                                        <p className="mt-2 text-purple-100">{selectedMatrix.matrixDescription}</p>
                                    )}
                                </div>
                                <button
                                    onClick={closeModal}
                                    className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                            {loadingQuestions ? (
                                <div className="flex justify-center items-center py-12">
                                    <div className="text-lg text-gray-600">Loading questions...</div>
                                </div>
                            ) : matrixQuestions.length === 0 ? (
                                <div className="text-center py-12">
                                    <div className="text-6xl mb-4">📝</div>
                                    <h3 className="text-xl font-semibold text-gray-700 mb-2">No Questions Found</h3>
                                    <p className="text-gray-500">This matrix doesn't have any questions yet.</p>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div className="mb-4">
                                        <h3 className="text-2xl font-bold text-gray-800 mb-2">
                                            Questions ({matrixQuestions.length})
                                        </h3>
                                        <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-indigo-600 rounded"></div>
                                    </div>                                    {matrixQuestions
                                        .sort((a, b) => a.questionOrder - b.questionOrder)
                                        .map((mq) => (
                                        <div
                                            key={mq.id.questionId}
                                            className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 shadow-md border-2 border-purple-200 hover:shadow-lg transition-shadow"
                                        >
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="flex items-center gap-3">
                                                    <span className="bg-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
                                                        {mq.questionOrder + 1}
                                                    </span>
                                                    <div>
                                                        <h4 className="text-xl font-bold text-gray-800">
                                                            {mq.question.questionText}
                                                        </h4>
                                                        <p className="text-sm text-gray-500">ID: {mq.question.questionId}</p>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                                                        {mq.question.mark} điểm
                                                    </span>
                                                    {mq.question.level && (
                                                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs">
                                                            {mq.question.level.levelName}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Question Type */}
                                            {mq.question.questionType && (
                                                <div className="mb-4">
                                                    <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs">
                                                        {mq.question.questionType.typeName}
                                                    </span>
                                                </div>
                                            )}

                                            {/* Options */}
                                            <div className="space-y-3 mt-4">
                                                {mq.question.options && mq.question.options.map((option, optIndex) => (
                                                    <div
                                                        key={option.optionId}
                                                        className={`p-4 rounded-lg border-2 transition-all ${
                                                            option.correct
                                                                ? 'bg-green-100 border-green-500 shadow-md'
                                                                : 'bg-white border-gray-200'
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <span className={`font-bold text-lg ${
                                                                option.correct ? 'text-green-700' : 'text-gray-600'
                                                            }`}>
                                                                {['A', 'B', 'C', 'D'][optIndex]}.
                                                            </span>
                                                            <span className={`flex-1 ${
                                                                option.correct ? 'text-green-800 font-semibold' : 'text-gray-800'
                                                            }`}>
                                                                {option.content}
                                                            </span>
                                                            {option.correct && (
                                                                <span className="text-green-600 font-bold">✓ Correct</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Question Info */}
                                            <div className="mt-4 pt-4 border-t border-purple-200 flex flex-wrap gap-4 text-sm text-gray-600">
                                                <div>
                                                    <span className="font-semibold">Correct Answer:</span>{' '}
                                                    <span className="text-green-700 font-bold">{mq.question.correctAnswer}</span>
                                                </div>
                                                <div>
                                                    <span className="font-semibold">Created:</span>{' '}
                                                    {new Date(mq.question.createdAt).toLocaleDateString()}
                                                </div>
                                                <div>
                                                    <span className="font-semibold">Assigned:</span>{' '}
                                                    {new Date(mq.assignedAt).toLocaleDateString()}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                            <button
                                onClick={closeModal}
                                className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all duration-300"
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
