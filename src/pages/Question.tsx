import { Header } from "../components/layout/Header";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllLevels, getAllQuestionTypes, createQuestion, createOption, linkOptionToQuestion, linkQuestionToLevel, linkQuestionToQuestionType, linkQuestionToMatrix } from "../services/api";
import type { Level, QuestionType } from "../types";
import { toast } from 'react-toastify';

interface QuestionData {
    id: number;
    content: string;
    options: string[];
    correctAnswer: number;
    score: number;
    level?: Level;
    questionType?: QuestionType;
}

export default function Question() {
    const navigate = useNavigate();
    const [questions, setQuestions] = useState<QuestionData[]>([]);
    const [currentQuestion, setCurrentQuestion] = useState({
        content: '',
        options: ['', '', '', ''],
        correctAnswer: -1,
        score: 0
    });

    const [levels, setLevels] = useState<Level[]>([]);    
    const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
    const [questionTypes, setQuestionTypes] = useState<QuestionType[]>([]);
    const [selectedQuestionType, setSelectedQuestionType] = useState<QuestionType | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [currentMatrixId, setCurrentMatrixId] = useState<number | null>(null);

    useEffect(() => {
        // Lấy matrixId từ localStorage
        const matrixId = localStorage.getItem('currentMatrixId');
        if (matrixId) {
            setCurrentMatrixId(parseInt(matrixId));
            console.log('Current Matrix ID:', matrixId);
        }
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                const [levelsRes, questionTypesRes] = await Promise.all([
                    getAllLevels(),
                    getAllQuestionTypes()
                ]);
                
                if (levelsRes.code === 200) {
                    setLevels(levelsRes.data);
                }

                if (questionTypesRes.code === 200) {
                    setQuestionTypes(questionTypesRes.data);
                }
            } catch (err) {
                console.error('Fetch data error:', err);
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError('Failed to fetch data');
                }
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleOptionChange = (index: number, value: string) => {
        const newOptions = [...currentQuestion.options];
        newOptions[index] = value;
        setCurrentQuestion({...currentQuestion, options: newOptions});
    };    const handleCorrectAnswerChange = (index: number) => {
        setCurrentQuestion({...currentQuestion, correctAnswer: index});
    };

    const handleSaveQuestion = async (createNew: boolean = false) => {
        // Validation
        if (!currentQuestion.content.trim()) {
            toast.error('Vui lòng nhập nội dung câu hỏi');
            return;
        }

        if (currentQuestion.correctAnswer === -1) {
            toast.error('Vui lòng chọn đáp án đúng');
            return;
        }

        if (!currentQuestion.score || currentQuestion.score <= 0) {
            toast.error('Vui lòng nhập điểm số hợp lệ');
            return;
        }

        // Check if all options are filled
        const emptyOptions = currentQuestion.options.filter(opt => !opt.trim());
        if (emptyOptions.length > 0) {
            toast.error('Vui lòng điền đầy đủ các phương án trả lời');
            return;
        }        try {
            setIsLoading(true);
            setError(null);

            console.log('Starting question creation process...');
            console.log('Current questions count:', questions.length);
            console.log('Current matrix ID:', currentMatrixId);

            // Add a small delay to avoid conflicts
            await new Promise(resolve => setTimeout(resolve, 100));            // Step 1: Create Question
            const questionData = {
                questionText: currentQuestion.content.trim(),
                mark: currentQuestion.score,
                questionCode: Math.floor(Math.random() * 999999) + 1, // Random integer between 1-999999
                correctAnswer: ['A', 'B', 'C', 'D'][currentQuestion.correctAnswer],
                explanation: ''
                // Remove levelId and questionTypeId from creation - will link separately
            };

            console.log('Creating question with data:', questionData);
            const questionResponse = await createQuestion(questionData);

            console.log('Question response:', questionResponse);
            
            if (questionResponse.code !== 201) {
                throw new Error(questionResponse.message || 'Failed to create question');
            }

            const createdQuestion = questionResponse.data;
            console.log('Question created successfully:', createdQuestion);

            // Step 2: Create Options and link them to the question
            const optionPromises = currentQuestion.options.map(async (optionText, index) => {
                const optionData = {
                    optionText: optionText,
                    content: optionText,
                    correct: index === currentQuestion.correctAnswer
                };

                console.log(`Creating option ${index + 1}:`, optionData);
                const optionResponse = await createOption(optionData);

                if (optionResponse.code !== 201) {
                    throw new Error(`Failed to create option ${index + 1}`);
                }

                const createdOption = optionResponse.data;
                console.log(`Option ${index + 1} created:`, createdOption);

                // Step 3: Link option to question
                console.log(`Linking option ${createdOption.optionId} to question ${createdQuestion.questionId}`);
                await linkOptionToQuestion(createdQuestion.questionId, createdOption.optionId);

                return createdOption;
            });            await Promise.all(optionPromises);

            // Step 4: Link question to level (if selected)
            if (selectedLevel?.levelId) {
                console.log(`Linking question ${createdQuestion.questionId} to level ${selectedLevel.levelId}`);
                const levelLinkResponse = await linkQuestionToLevel(createdQuestion.questionId, selectedLevel.levelId);
                
                if (levelLinkResponse.code !== 200) {
                    throw new Error('Failed to link question to level');
                }
                console.log('Question linked to level successfully');
            }            // Step 5: Link question to question type (if selected)
            if (selectedQuestionType?.questionTypeId) {
                console.log(`Linking question ${createdQuestion.questionId} to question type ${selectedQuestionType.questionTypeId}`);
                const typeLinkResponse = await linkQuestionToQuestionType(createdQuestion.questionId, selectedQuestionType.questionTypeId);
                
                if (typeLinkResponse.code !== 200) {
                    throw new Error('Failed to link question to type');
                }
                console.log('Question linked to type successfully');
            }            // Step 6: Link question to matrix (if matrixId exists)
            if (currentMatrixId) {
                const questionOrder = questions.length;
                console.log(`Linking question ${createdQuestion.questionId} to matrix ${currentMatrixId} with order ${questionOrder}`);
                
                try {
                    const matrixLinkResponse = await linkQuestionToMatrix(
                        currentMatrixId, 
                        createdQuestion.questionId, 
                        questionOrder
                    );
                    
                    console.log('Matrix link response:', matrixLinkResponse);
                    
                    if (matrixLinkResponse.code !== 201) {
                        throw new Error(`Failed to link question to matrix: ${matrixLinkResponse.message}`);
                    }
                    console.log('Question linked to matrix successfully:', matrixLinkResponse.data);
                    toast.success('Đã nối câu hỏi vào cấu trúc đề thi!');
                } catch (matrixError) {
                    console.error('Matrix linking error:', matrixError);
                    toast.error(`Lỗi khi nối câu hỏi vào cấu trúc: ${matrixError instanceof Error ? matrixError.message : 'Unknown error'}`);
                    // Continue anyway - the question was created successfully
                }
            }

            // Add to local questions list
            const newQuestion = {
                id: createdQuestion.questionId,
                content: currentQuestion.content,
                options: currentQuestion.options,
                correctAnswer: currentQuestion.correctAnswer,
                score: currentQuestion.score,
                level: selectedLevel || undefined,
                questionType: selectedQuestionType || undefined
            };

            setQuestions([...questions, newQuestion]);
            toast.success('Tạo câu hỏi thành công!');

            if (createNew) {
                // Reset form for new question
                setCurrentQuestion({
                    content: '',
                    options: ['', '', '', ''],
                    correctAnswer: -1,
                    score: 0
                });
                setSelectedLevel(null);
                setSelectedQuestionType(null);
            }
        } catch (err) {
            console.error('Save question error:', err);
            const errorMessage = err instanceof Error ? err.message : 'Không thể tạo câu hỏi';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLevelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const level = levels.find(l => l.levelId === Number(e.target.value));
        setSelectedLevel(level || null);
    };

    const handleQuestionTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const questionType = questionTypes.find(qt => qt.questionTypeId === Number(e.target.value));
        setSelectedQuestionType(questionType || null);
    };    return (
        <>
            <Header />
            <div className="min-h-screen bg-gradient-to-br from-blue-200 via-pink-200 to-blue-700 py-8 px-4">
                <div className="max-w-3xl mx-auto space-y-8">
                    <div className="flex items-center justify-between mb-6">
                        <button
                            onClick={() => navigate('/home')}
                            className="px-6 py-2 bg-gray-100 text-gray-800 rounded-lg shadow hover:bg-gray-200 transition-all duration-300"
                        >
                            ← Quay lại
                        </button>
                        <h3 className="text-2xl font-bold text-white px-4">Danh sách câu hỏi đã tạo</h3>
                    </div>

                    {/* Hiển thị thông tin Matrix hiện tại */}
                    {currentMatrixId && (
                        <div className="p-4 bg-green-100 border-2 border-green-500 rounded-lg shadow-md">
                            <div className="flex items-center">
                                <span className="text-2xl mr-3">📊</span>
                                <div>
                                    <p className="text-green-800 font-semibold">
                                        Đang tạo câu hỏi cho cấu trúc đề thi
                                    </p>
                                    <p className="text-green-700 text-sm">
                                        Matrix ID: {currentMatrixId}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                    {/* Hiển thị danh sách câu hỏi đã tạo */}
                    {questions.length > 0 && (
                        <div className="space-y-6">
                            {questions.map((question, index) => (
                                <div key={question.id} className="p-6 bg-white/90 rounded-2xl shadow-xl border-2 border-blue-300">
                                    <div className="flex justify-between items-start mb-4">
                                        <h4 className="text-xl font-bold text-blue-700">Câu hỏi {index + 1}</h4>
                                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                                            {question.score} điểm
                                        </span>
                                    </div>
                                    <p className="text-gray-800 mb-4">{question.content}</p>
                                    <div className="space-y-2">
                                        {question.options.map((option, optIndex) => (
                                            <div 
                                                key={optIndex}
                                                className={`p-3 rounded-lg ${
                                                    question.correctAnswer === optIndex 
                                                        ? 'bg-green-100 border-2 border-green-500' 
                                                        : 'bg-gray-50 border border-gray-200'
                                                }`}
                                            >
                                                <span className="font-semibold mr-2">
                                                    {['A', 'B', 'C', 'D'][optIndex]}.
                                                </span>
                                                {option}
                                                {question.correctAnswer === optIndex && (
                                                    <span className="ml-2 text-green-600 font-semibold">(Đáp án đúng)</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Form tạo câu hỏi mới */}
                    <div className="p-8 sm:p-12 bg-white/90 rounded-2xl shadow-2xl border-2 border-blue-300">
                        <h3 className="text-3xl font-bold text-center text-blue-700 mb-8 drop-shadow-lg">
                            {questions.length > 0 ? 'Tạo câu hỏi mới' : 'Tạo câu hỏi'}
                        </h3>
                        {error && (
                            <div className="w-full p-4 mb-4 text-red-700 bg-red-100 rounded-lg">
                                {error}
                            </div>
                        )}
                        <form className="w-full flex flex-col gap-6">
                            <div className="flex gap-6">
                                <div className="w-1/2">
                                    <label htmlFor="mucdo" className="block font-bold text-[16px] mb-2">Mức độ</label>
                                    <select 
                                        value={selectedLevel?.levelId || ''}
                                        onChange={handleLevelChange}
                                        className="w-full rounded-lg border border-blue-200 bg-blue-50 text-gray-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg disabled:opacity-50" 
                                        id="mucdo"
                                        disabled={isLoading}
                                    >
                                        <option value="">--Chọn Mức Độ--</option>
                                        {levels.map(level => (
                                            <option key={level.levelId} value={level.levelId}>
                                                {level.levelName}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="w-1/2">
                                    <label htmlFor="loaicauhoi" className="block font-bold text-[16px] mb-2">Loại câu hỏi</label>
                                    <select 
                                        value={selectedQuestionType?.questionTypeId || ''}
                                        onChange={handleQuestionTypeChange}
                                        className="w-full rounded-lg border border-blue-200 bg-blue-50 text-gray-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg disabled:opacity-50" 
                                        id="loaicauhoi"
                                        disabled={isLoading}
                                    >
                                        <option value="">--Chọn Loại Câu Hỏi--</option>
                                        {questionTypes.map(questionType => (
                                            <option key={questionType.questionTypeId} value={questionType.questionTypeId}>
                                                {questionType.typeName}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="w-full">
                                <label htmlFor="questionContent" className="block font-bold text-[16px] mb-2">Nội dung câu hỏi</label>
                                <textarea 
                                    id="questionContent" 
                                    rows={4}
                                    value={currentQuestion.content}
                                    onChange={(e) => setCurrentQuestion({...currentQuestion, content: e.target.value})}
                                    className="w-full rounded-lg border border-blue-200 bg-blue-50 text-gray-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg"
                                    placeholder="Nhập nội dung câu hỏi..."
                                />
                            </div>

                            <div className="w-full">
                                <label htmlFor="questionScore" className="block font-bold text-[16px] mb-2">Điểm số</label>
                                <input 
                                    type="number" 
                                    id="questionScore" 
                                    min="0"
                                    step="0.25"
                                    value={currentQuestion.score || ''}
                                    onChange={(e) => setCurrentQuestion({...currentQuestion, score: Number(e.target.value)})}
                                    className="w-full rounded-lg border border-blue-200 bg-blue-50 text-gray-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg"
                                    placeholder="Nhập điểm số cho câu hỏi..."
                                />
                            </div>                            <div className="w-full">
                                <label className="block font-bold text-[16px] mb-2">Các phương án trả lời</label>
                                <p className="text-sm text-gray-600 mb-3">Chọn ô tích để đánh dấu đáp án đúng</p>
                                <div className="space-y-3">
                                    {currentQuestion.options.map((option, index) => (
                                        <div 
                                            key={index} 
                                            className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all duration-200 ${
                                                currentQuestion.correctAnswer === index 
                                                    ? 'border-green-500 bg-green-50' 
                                                    : 'border-gray-200 bg-white hover:border-blue-300'
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name="correctAnswer"
                                                checked={currentQuestion.correctAnswer === index}
                                                onChange={() => handleCorrectAnswerChange(index)}
                                                className="w-5 h-5 text-green-600 bg-gray-100 border-gray-300 focus:ring-green-500 cursor-pointer"
                                                title="Chọn làm đáp án đúng"
                                            />
                                            <span className="font-bold text-gray-700 min-w-[24px]">
                                                {['A', 'B', 'C', 'D'][index]}.
                                            </span>
                                            <input
                                                type="text"
                                                value={option}
                                                onChange={(e) => handleOptionChange(index, e.target.value)}
                                                placeholder={`Nhập phương án ${['A', 'B', 'C', 'D'][index]}`}
                                                className="flex-1 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300"
                                            />
                                            {currentQuestion.correctAnswer === index && (
                                                <span className="text-green-600 font-semibold text-sm whitespace-nowrap">
                                                    ✓ Đáp án đúng
                                                </span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>                            <div className="flex justify-between gap-4 mt-6">
                                <button
                                    type="button"
                                    onClick={() => handleSaveQuestion(true)}
                                    disabled={isLoading}
                                    className="flex-1 py-3 bg-green-600 text-white rounded-lg shadow-lg hover:bg-green-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? 'Đang lưu...' : 'Lưu và Tạo Mới'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleSaveQuestion(false)}
                                    disabled={isLoading}
                                    className="flex-1 py-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? 'Đang lưu...' : 'Lưu'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
