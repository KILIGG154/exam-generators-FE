import { useState, useEffect } from "react";
import { Header } from "../components/layout/Header.tsx";
import { useNavigate } from "react-router-dom";
import { getAllSubjects, getSubjectById, getAllGrades, getGradeById, getAllLessons, getLessonById, createMatrix, getAllExams, linkMatrixToExam } from "../services/api.ts";
import type { Subject, Grade, Lesson, MatrixResponse, ExamResponse } from "../types";
import { toast } from 'react-toastify';

export default function Home() {
    const navigate = useNavigate();
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
    const [grades, setGrades] = useState<Grade[]>([]);
    const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null);
    const [lessons, setLessons] = useState<Lesson[]>([]);    
    const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
    const [matrixName, setMatrixName] = useState<string>('');
    const [totalQuestions, setTotalQuestions] = useState<number>(0);
    const [createdMatrices, setCreatedMatrices] = useState<MatrixResponse[]>([]);
    const [exams, setExams] = useState<ExamResponse[]>([]);
    const [selectedMatrix, setSelectedMatrix] = useState<MatrixResponse | null>(null);
    const [selectedExam, setSelectedExam] = useState<ExamResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);                
                const [subjectsRes, gradesRes, lessonsRes] = await Promise.all([
                    getAllSubjects(),
                    getAllGrades(),
                    getAllLessons()
                ]);

                if (subjectsRes.code === 200) {
                    setSubjects(subjectsRes.data);
                    if (subjectsRes.data.length > 0) {
                        setSelectedSubject(subjectsRes.data[0]);
                    }
                }

                if (gradesRes.code === 200) {
                    setGrades(gradesRes.data);
                    if (gradesRes.data.length > 0) {
                        setSelectedGrade(gradesRes.data[0]);
                    }
                }                
                if (lessonsRes.code === 200) {
                    setLessons(lessonsRes.data);
                    if (lessonsRes.data.length > 0) {
                        setSelectedLesson(lessonsRes.data[0]);
                    }
                }
                
                // Fetch exams separately to handle potential errors
                try {
                    const examsRes = await getAllExams();
                    if (examsRes.code === 200) {
                        setExams(examsRes.data);
                    }
                } catch (examError) {
                    console.warn('Failed to fetch exams:', examError);
                    // Continue without exams - this is not critical for matrix creation
                    setExams([]);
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

    const fetchExams = async () => {
        try {
            setIsLoading(true);
            const examsRes = await getAllExams();
            if (examsRes.code === 200) {
                setExams(examsRes.data);
                toast.success('Đã tải danh sách đề thi thành công!');
            }
        } catch (err) {
            console.error('Fetch exams error:', err);
            const errorMessage = err instanceof Error ? err.message : 'Không thể tải danh sách đề thi';
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubjectChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const subjectId = Number(e.target.value);
        if (!subjectId) {
            setSelectedSubject(null);
            return;
        }

        try {
            setIsLoading(true);
            const response = await getSubjectById(subjectId);
            if (response.code === 200) {
                setSelectedSubject(response.data);
            } else {
                setError(response.message);
            }
        } catch (err) {
            console.error('Fetch subject details error:', err);
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('Failed to fetch subject details');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleGradeChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const gradeId = Number(e.target.value);
        if (!gradeId) {
            setSelectedGrade(null);
            return;
        }

        try {
            setIsLoading(true);
            const response = await getGradeById(gradeId);
            if (response.code === 200) {
                setSelectedGrade(response.data);
            } else {
                setError(response.message);
            }
        } catch (err) {
            console.error('Fetch grade details error:', err);
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('Failed to fetch grade details');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleLessonChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const lessonId = Number(e.target.value);
        if (!lessonId) {
            setSelectedLesson(null);
            return;
        }

        try {
            setIsLoading(true);
            const response = await getLessonById(lessonId);
            if (response.code === 200) {
                setSelectedLesson(response.data);
            } else {
                setError(response.message);
            }
        } catch (err) {
            console.error('Fetch lesson details error:', err);
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('Failed to fetch lesson details');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateMatrix = async () => {
        // Validation
        if (!matrixName.trim()) {
            toast.error('Vui lòng nhập tên cấu trúc');
            return;
        }

        if (!totalQuestions || totalQuestions <= 0) {
            toast.error('Vui lòng nhập số câu hỏi hợp lệ');
            return;
        }

        try {
            setIsLoading(true);
            setError(null);

            const matrixData = {
                matrixName: matrixName,
                matrixDescription: `Cấu trúc đề thi ${matrixName}`,
                totalQuestions: totalQuestions
            };

            console.log('Creating matrix with data:', matrixData);
            const response = await createMatrix(matrixData);

            if (response.code !== 201) {
                throw new Error(response.message || 'Failed to create matrix');
            }            console.log('Matrix created successfully:', response.data);
            toast.success('Tạo cấu trúc đề thi thành công!');

            // Add to created matrices list
            setCreatedMatrices([...createdMatrices, response.data]);

            // Reset form
            setMatrixName('');
            setTotalQuestions(0);
            setSelectedSubject(null);
            setSelectedGrade(null);
            setSelectedLesson(null);
        } catch (err) {
            console.error('Create matrix error:', err);
            const errorMessage = err instanceof Error ? err.message : 'Không thể tạo cấu trúc';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLinkMatrixToExam = async () => {
        // Validation
        if (!selectedMatrix) {
            toast.error('Vui lòng chọn cấu trúc');
            return;
        }

        if (!selectedExam) {
            toast.error('Vui lòng chọn đề thi');
            return;
        }

        try {
            setIsLoading(true);
            setError(null);

            console.log(`Linking matrix ${selectedMatrix.matrixId} to exam ${selectedExam.examId}`);
            const response = await linkMatrixToExam(selectedMatrix.matrixId, selectedExam.examId);

            if (response.code !== 201) {
                throw new Error(response.message || 'Failed to link matrix to exam');
            }

            console.log('Matrix linked to exam successfully:', response.data);
            toast.success('Liên kết cấu trúc với đề thi thành công!');

            // Update the matrix in the list with the new data
            setCreatedMatrices(createdMatrices.map(m => 
                m.matrixId === selectedMatrix.matrixId ? response.data : m
            ));

            // Reset selection
            setSelectedMatrix(null);
            setSelectedExam(null);
        } catch (err) {
            console.error('Link matrix to exam error:', err);
            const errorMessage = err instanceof Error ? err.message : 'Không thể liên kết cấu trúc với đề thi';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <Header />
            <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-pink-200 to-blue-700 animate-bg-move py-8 px-4">
                <div className="w-full max-w-6xl space-y-8">
                    {/* Danh sách cấu trúc đã tạo */}
                    {createdMatrices.length > 0 && (
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold text-white px-4">Danh sách cấu trúc đã tạo</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {createdMatrices.map((matrix) => (
                                    <div 
                                        key={matrix.matrixId} 
                                        className="p-6 bg-white/90 rounded-2xl shadow-xl border-2 border-blue-300 hover:shadow-2xl transition-all duration-300"
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <h4 className="text-xl font-bold text-blue-700">{matrix.matrixName}</h4>
                                            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                                                ID: {matrix.matrixId}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 mb-3 text-sm">{matrix.matrixDescription}</p>
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-700 font-medium">Số câu hỏi:</span>
                                                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                                                    {matrix.totalQuestions || 0}
                                                </span>
                                            </div>
                                            <div className="text-xs text-gray-500">
                                                <p>Tạo lúc: {new Date(matrix.createdAt).toLocaleString('vi-VN')}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}                            </div>
                        </div>
                    )}

                    {/* Form liên kết Matrix với Exam */}
                    {createdMatrices.length > 0 && exams.length > 0 && (
                        <div className="w-full max-w-3xl mx-auto p-8 bg-white/90 rounded-2xl shadow-2xl border-2 border-green-300">
                            <h3 className="text-2xl font-bold text-center text-green-700 mb-6">Liên kết Cấu trúc với Đề thi</h3>
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <label htmlFor="selectMatrix" className="block font-bold text-[16px] mb-2">Chọn Cấu trúc</label>
                                        <select 
                                            value={selectedMatrix?.matrixId || ''}
                                            onChange={(e) => {
                                                const matrix = createdMatrices.find(m => m.matrixId === Number(e.target.value));
                                                setSelectedMatrix(matrix || null);
                                            }}
                                            className="w-full rounded-lg border border-green-200 bg-green-50 text-gray-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 focus:bg-white transition-all duration-300"
                                            id="selectMatrix"
                                            disabled={isLoading}
                                        >
                                            <option value="">--Chọn Cấu trúc--</option>
                                            {createdMatrices.map(matrix => (
                                                <option key={matrix.matrixId} value={matrix.matrixId}>
                                                    {matrix.matrixName} (ID: {matrix.matrixId})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="flex-1">
                                        <label htmlFor="selectExam" className="block font-bold text-[16px] mb-2">Chọn Đề thi</label>
                                        <select 
                                            value={selectedExam?.examId || ''}
                                            onChange={(e) => {
                                                const exam = exams.find(ex => ex.examId === Number(e.target.value));
                                                setSelectedExam(exam || null);
                                            }}
                                            className="w-full rounded-lg border border-green-200 bg-green-50 text-gray-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 focus:bg-white transition-all duration-300"
                                            id="selectExam"
                                            disabled={isLoading}
                                        >
                                            <option value="">--Chọn Đề thi--</option>
                                            {exams.map(exam => (
                                                <option key={exam.examId} value={exam.examId}>
                                                    {exam.examTitle} (ID: {exam.examId})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <button
                                    onClick={handleLinkMatrixToExam}
                                    disabled={isLoading || !selectedMatrix || !selectedExam}
                                    className="w-full py-3 rounded-lg bg-gradient-to-r from-green-500 to-teal-400 text-white font-bold text-lg shadow-md hover:from-teal-400 hover:to-green-500 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? 'Đang liên kết...' : 'Liên kết Cấu trúc với Đề thi'}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Form tạo cấu trúc */}
                    <div className="w-full max-w-3xl mx-auto p-8 sm:p-12 bg-white/90 rounded-2xl shadow-2xl border-2 border-blue-300 flex flex-col items-center animate-fade-in">
                        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8 drop-shadow-lg animate-slide-down">
                            {createdMatrices.length > 0 ? 'Tạo cấu trúc mới' : 'Tạo cấu trúc đề thi'}
                        </h2>
                        {error && (
                            <div className="w-full p-4 mb-4 text-red-700 bg-red-100 rounded-lg">
                                {error}
                            </div>                        )}
                        <div className="w-full flex flex-col gap-8">
                        <div className="flex gap-6 justify-center mt-8">
                            <div className="w-1/2">
                                <label htmlFor="monhoc" className="font-bold text-[16px]">Môn học</label>
                                <select 
                                    value={selectedSubject?.subjectId || ''}
                                    onChange={handleSubjectChange}
                                    className="w-full rounded-lg border border-blue-200 bg-blue-50 text-gray-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg disabled:opacity-50"
                                    id="monhoc"
                                    disabled={isLoading}
                                >
                                    <option value="">--Chọn Môn Học--</option>
                                    {subjects.map(subject => (
                                        <option key={subject.subjectId} value={subject.subjectId}>
                                            {subject.subjectName}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="w-1/2">
                                <label htmlFor="lophoc" className="font-bold text-[16px]">Lớp Học</label>
                                <select 
                                    value={selectedGrade?.gradeId || ''}
                                    onChange={handleGradeChange}
                                    className="w-full rounded-lg border border-blue-200 bg-blue-50 text-gray-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg disabled:opacity-50"
                                    id="lophoc"
                                    disabled={isLoading}
                                >
                                    <option value="">--Chọn Lớp Học--</option>
                                    {grades.map(grade => (
                                        <option key={grade.gradeId} value={grade.gradeId}>
                                            {grade.gradeName}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>                        <div className="flex gap-6 justify-center mt-8">
                            <div className="w-full">
                                <label htmlFor="baihoc" className="font-bold text-[16px]">Bài học</label>
                                <select 
                                    value={selectedLesson?.lessonId || ''}
                                    onChange={handleLessonChange}
                                    className="w-full rounded-lg border border-blue-200 bg-blue-50 text-gray-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg disabled:opacity-50"
                                    id="baihoc"
                                    disabled={isLoading}
                                >
                                    <option value="">--Chọn Bài Học--</option>
                                    {lessons.map(lesson => (
                                        <option key={lesson.lessonId} value={lesson.lessonId}>
                                            {lesson.lessonTitle}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        
                        <div className="flex gap-6 justify-center mt-8">
                            <div className="w-full">
                                <label htmlFor="tencautruc" className="font-bold text-[16px]">Tên cấu trúc</label>
                                <input 
                                    type="text" 
                                    value={matrixName}
                                    onChange={(e) => setMatrixName(e.target.value)}
                                    className="w-full rounded-lg border border-blue-200 bg-blue-50 text-gray-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg disabled:opacity-50" 
                                    id="tencautruc" 
                                    placeholder="Nhập tên cấu trúc đề thi..."
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        <div className="flex gap-6 justify-center mt-8">
                            <div className="w-1/2">
                                <label htmlFor="cauhoi" className="font-bold text-[16px]">Số câu hỏi</label>
                                <input 
                                    type="number" 
                                    value={totalQuestions || ''}
                                    onChange={(e) => setTotalQuestions(Number(e.target.value))}
                                    min="1"
                                    className="w-full rounded-lg border border-blue-200 bg-blue-50 text-gray-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg disabled:opacity-50" 
                                    id="cauhoi" 
                                    placeholder="Nhập số câu hỏi..."
                                    disabled={isLoading}
                                />
                            </div>
                        </div>
                        <div className="flex gap-6 justify-center mt-8">
                            <button 
                                type="button"
                                onClick={handleCreateMatrix}
                                disabled={isLoading}
                                className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-pink-400 text-white font-bold text-lg shadow-md hover:from-pink-400 hover:to-blue-500 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Đang tạo...' : '+Thêm vào cấu trúc'}
                            </button>
                        </div>                        <div className="flex gap-4 justify-center mt-8">
                            <button
                                onClick={() => {
                                    // Lưu matrixId vào localStorage nếu có matrix đã tạo
                                    if (createdMatrices.length > 0) {
                                        const latestMatrix = createdMatrices[createdMatrices.length - 1];
                                        localStorage.setItem('currentMatrixId', latestMatrix.matrixId.toString());
                                    }
                                    navigate('/question');
                                }}
                                className="px-8 py-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition-all duration-300 disabled:opacity-50"
                                disabled={isLoading}
                            >
                                Tạo Câu Hỏi
                            </button>
                        </div>
                    </div>
                </div>
                </div>
            </main>
        </>
    );
}