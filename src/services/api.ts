import type { TeacherDTO, ResponseBase, LoginResponse, RegisterTeacherDTO, RegisterResponse, Subject, Grade, Lesson, Level, QuestionType, LoginDTO, CreateQuestionDTO, QuestionResponse, CreateOptionDTO, OptionResponse, CreateMatrixDTO, MatrixResponse, ExamResponse, MatrixQuestionResponse } from '../types';
import { useAuthStore } from '../store/authStore';

const API_URL = 'http://localhost:8080/api';

export const loginTeacher = async (teacherData: LoginDTO): Promise<ResponseBase<LoginResponse>> => {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(teacherData),
        });
        
        const data = await response.json();
        
        // Nếu token được trả về trong headers
        const token = response.headers.get('Authorization');
        if (token) {
            // Thêm token vào response data
            return {
                ...data,
                data: {
                    ...data.data,
                    token: token.replace('Bearer ', '') // Loại bỏ prefix "Bearer " nếu có
                }
            };
        }
        
        return data;
    } catch (error) {
        throw new Error('Login failed');
    }
};

export const registerTeacher = async (teacherData: RegisterTeacherDTO): Promise<ResponseBase<RegisterResponse>> => {
    try {
        const response = await fetch(`${API_URL}/v1/teachers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                firstName: teacherData.firstName,
                lastName: teacherData.lastName,
                email: teacherData.email,
                password: teacherData.password,
                accountStatus: 'ACTIVE'
            }),
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            // Nếu server trả về lỗi
            throw new Error(data.message || 'Registration failed');
        }
        
        return data;
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Registration failed');
    }
};

export const getAllSubjects = async (): Promise<ResponseBase<Subject[]>> => {
    try {
        const token = useAuthStore.getState().token;
        console.log('Current token:', token);
        
        if (!token) {
            throw new Error('No authentication token found');
        }
        
        const url = `${API_URL}/subjects/list`;
        console.log('Fetching from URL:', url);
        
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log('Response status:', response.status);
        console.log('Response headers:', Object.fromEntries(response.headers.entries()));
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            console.error('Error data:', errorData);
            throw new Error(errorData?.message || `HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Response data:', data);
        return data;
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to fetch subjects');
    }
};

export const getSubjectById = async (id: number): Promise<ResponseBase<Subject>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        const response = await fetch(`${API_URL}/subjects/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        });
        return await response.json();
    } catch (error) {
        throw new Error('Failed to fetch subject details');
    }
};

export const getAllGrades = async (): Promise<ResponseBase<Grade[]>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        const response = await fetch(`${API_URL}/grades/list`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to fetch grades');
    }
};

export const getGradeById = async (id: number): Promise<ResponseBase<Grade>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        const response = await fetch(`${API_URL}/grades/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to fetch grade details');
    }
};

export const getAllLessons = async (): Promise<ResponseBase<Lesson[]>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        const response = await fetch(`${API_URL}/lessons/list`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to fetch lessons');
    }
};

export const getLessonById = async (id: number): Promise<ResponseBase<Lesson>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        const response = await fetch(`${API_URL}/lessons/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to fetch lesson details');
    }
};

export const getAllLevels = async (): Promise<ResponseBase<Level[]>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        const response = await fetch(`${API_URL}/levels/list`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to fetch levels');
    }
};

export const getLevelById = async (id: number): Promise<ResponseBase<Level>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        const response = await fetch(`${API_URL}/levels/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to fetch level details');
    }
};

export const getAllQuestionTypes = async (): Promise<ResponseBase<QuestionType[]>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        const response = await fetch(`${API_URL}/question-types/list`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to fetch question types');
    }
};

export const getQuestionTypeById = async (id: number): Promise<ResponseBase<QuestionType>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        const response = await fetch(`${API_URL}/question-types/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to fetch question type details');
    }
};

export interface CreateExamRequest {
    examTitle: string;
    examDescription: string;
    totalMarks: number;
    passingMarks: number;
    durationInMinutes: number;
}

export interface CreateExamResponse {
    code: number;
    message: string;
    data: {
        examId: number;
        examTitle: string;
        examDescription: string;
        totalMarks: number;
        passingMarks: number;
        durationInMinutes: number;
        examDate: string;
        createdAt: string;
        updatedAt: string;
        matrix: any;
    };
}

export const createExam = async (examData: CreateExamRequest): Promise<CreateExamResponse> => {
    try {
        const token = useAuthStore.getState().token;
        
        if (!token) {
            throw new Error('No authentication token found');
        }

        const response = await fetch(`${API_URL}/exams`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(examData)
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || `HTTP error! status: ${response.status}`);
        }
        return data;
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to create exam');
    }
};

export const getTeacherProfile = async (teacherId: string) => {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${API_URL}/${teacherId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });
        return await response.json();
    } catch (error) {
        throw new Error('Failed to fetch teacher profile');
    }
};

export const getSubjects = async () => {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${API_URL}/subjects/list`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });
        return await response.json();
    } catch (error) {
        throw new Error('Failed to fetch subjects');
    }
};

export const updateSubject = async (subjectId: number, subjectData: { subjectName: string; subjectCode: string }) => {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${API_URL}/subjects/${subjectId}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(subjectData),
        });
        return await response.json();
    } catch (error) {
        throw new Error('Failed to update subject');
    }
};

export const createSubject = async (subjectData: { subjectName: string; subjectCode: string }) => {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${API_URL}/subjects/`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(subjectData),
        });
        return await response.json();
    } catch (error) {
        throw new Error('Failed to create subject');
    }
};

export const updateLesson = async (lessonId: number, lessonData: { 
    lessonTitle: string; 
    lessonCode: string; 
    lessonOrder: number; 
    lessonContent: string; 
    learningObjectives: string;
}) => {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${API_URL}/lessons/${lessonId}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(lessonData),
        });
        return await response.json();
    } catch (error) {
        throw new Error('Failed to update lesson');
    }
};

export const createLesson = async (lessonData: { 
    lessonTitle: string; 
    lessonCode: string; 
    lessonOrder: number; 
    lessonContent: string; 
    learningObjectives: string;
}) => {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${API_URL}/lessons/`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(lessonData),
        });
        return await response.json();
    } catch (error) {
        throw new Error('Failed to create lesson');
    }
};

export const updateGrade = async (gradeId: number, gradeData: { 
    gradeName: string; 
    gradeDescription: string; 
    gradeLevel: string;
}) => {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${API_URL}/grades/${gradeId}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(gradeData),
        });
        return await response.json();
    } catch (error) {
        throw new Error('Failed to update grade');
    }
};

export const createGrade = async (gradeData: { 
    gradeName: string; 
    gradeDescription: string; 
    gradeLevel: string;
}) => {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${API_URL}/grades/`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(gradeData),
        });
        return await response.json();
    } catch (error) {
        throw new Error('Failed to create grade');
    }
};

export const getLessons = async () => {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${API_URL}/lessons/list`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });
        return await response.json();
    } catch (error) {
        throw new Error('Failed to fetch lessons');
    }
};

export const getGrades = async () => {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${API_URL}/grades/list`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });
        return await response.json();
    } catch (error) {
        throw new Error('Failed to fetch grades');
    }
};

export const getTeachers = async () => {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${API_URL}/v1/teachers`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });
        return await response.json();
    } catch (error) {
        throw new Error('Failed to fetch teachers');
    }
};

export const updateTeacherProfile = async (teacherId: string, teacherData: TeacherDTO) => {
    const token = useAuthStore.getState().token;
    try {
        console.log('Sending update request:', {
            url: `${API_URL}/${teacherId}`,
            token,
            data: teacherData
        }); 

        const response = await fetch(`${API_URL}/${teacherId}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                firstName: teacherData.firstName,
                lastName: teacherData.lastName,
                email: teacherData.email,
                accountStatus: 'ACTIVE'
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Update failed:', {
                status: response.status,
                statusText: response.statusText,
                body: errorText
            });
            throw new Error(`Update failed: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        console.log('Update successful:', data);
        return data;
    } catch (error) {
        console.error('Update error:', error);
        throw error;
    }
};

// Question APIs
export const createQuestion = async (questionData: CreateQuestionDTO): Promise<ResponseBase<QuestionResponse>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }        console.log('Creating question:', questionData);

        const response = await fetch(`${API_URL}/questions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(questionData)
        });

        console.log('Response status:', response.status);
        console.log('Response headers:', Object.fromEntries(response.headers.entries()));

        let data;
        try {
            data = await response.json();
        } catch (jsonError) {
            console.error('Failed to parse JSON response:', jsonError);
            const text = await response.text();
            console.error('Response text:', text);
            throw new Error(`HTTP error! status: ${response.status} - Response: ${text}`);
        }

        console.log('Response data:', data);

        if (!response.ok) {
            console.error('Create question error:', {
                status: response.status,
                statusText: response.statusText,
                data: data
            });
            throw new Error(data?.message || `HTTP error! status: ${response.status} - ${response.statusText}`);
        }

        console.log('Question created successfully:', data);
        return data;
    } catch (error) {
        console.error('Create question error:', error);
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to create question');
    }
};

// Option APIs
export const createOption = async (optionData: CreateOptionDTO): Promise<ResponseBase<OptionResponse>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        console.log('Creating option:', optionData);

        const response = await fetch(`${API_URL}/options/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(optionData)
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            console.error('Create option error:', errorData);
            throw new Error(errorData?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Option created successfully:', data);
        return data;
    } catch (error) {
        console.error('Create option error:', error);
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to create option');
    }
};

// Link Option to Question
export const linkOptionToQuestion = async (questionId: number, optionId: number): Promise<ResponseBase<QuestionResponse>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        console.log(`Linking option ${optionId} to question ${questionId}`);

        const response = await fetch(`${API_URL}/questions/${questionId}/option/${optionId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            console.error('Link option to question error:', errorData);
            throw new Error(errorData?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Option linked to question successfully:', data);
        return data;
    } catch (error) {
        console.error('Link option to question error:', error);
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to link option to question');
    }
};

// Link Question to Level
export const linkQuestionToLevel = async (questionId: number, levelId: number): Promise<ResponseBase<QuestionResponse>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        console.log(`Linking question ${questionId} to level ${levelId}`);

        const response = await fetch(`${API_URL}/questions/${questionId}/${levelId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            console.error('Link question to level error:', errorData);
            throw new Error(errorData?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Question linked to level successfully:', data);
        return data;
    } catch (error) {
        console.error('Link question to level error:', error);
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to link question to level');
    }
};

// Link Question to Question Type
export const linkQuestionToQuestionType = async (questionId: number, questionTypeId: number): Promise<ResponseBase<QuestionResponse>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        console.log(`Linking question ${questionId} to question type ${questionTypeId}`);

        const response = await fetch(`${API_URL}/questions/type/${questionTypeId}/${questionId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            console.error('Link question to type error:', errorData);
            throw new Error(errorData?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Question linked to type successfully:', data);
        return data;
    } catch (error) {
        console.error('Link question to type error:', error);
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to link question to type');
    }
};

// Matrix APIs
export const createMatrix = async (matrixData: CreateMatrixDTO): Promise<ResponseBase<MatrixResponse>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        console.log('Creating matrix with data:', matrixData);

        const response = await fetch(`${API_URL}/matrix/new`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(matrixData)
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            console.error('Create matrix error:', errorData);
            throw new Error(errorData?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Matrix created successfully:', data);
        return data;
    } catch (error) {
        console.error('Create matrix error:', error);
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to create matrix');
    }
};

// Link Matrix to Exam
export const linkMatrixToExam = async (matrixId: number, examId: number): Promise<ResponseBase<MatrixResponse>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        console.log(`Linking matrix ${matrixId} to exam ${examId}`);

        const response = await fetch(`${API_URL}/matrix/${matrixId}/exam/${examId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            console.error('Link matrix to exam error:', errorData);
            throw new Error(errorData?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Matrix linked to exam successfully:', data);
        return data;
    } catch (error) {
        console.error('Link matrix to exam error:', error);
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to link matrix to exam');
    }
};

// Link Question to Matrix
export const linkQuestionToMatrix = async (matrixId: number, questionId: number, questionOrder: number = 0): Promise<ResponseBase<MatrixQuestionResponse>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        console.log(`Linking question ${questionId} to matrix ${matrixId} with order ${questionOrder}`);

        const response = await fetch(`${API_URL}/matrix/v1/matrices/${matrixId}/questions/${questionId}?questionOrder=${questionOrder}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            console.error('Link question to matrix error:', errorData);
            throw new Error(errorData?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Question linked to matrix successfully:', data);
        return data;
    } catch (error) {
        console.error('Link question to matrix error:', error);
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to link question to matrix');
    }
};

// Get all matrices
export const getAllMatrices = async (): Promise<MatrixResponse[]> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        console.log('Fetching all matrices...');

        const response = await fetch(`${API_URL}/matrix/list`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            console.error('Get matrices error:', errorData);
            throw new Error(errorData?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Matrices retrieved successfully:', data);
        
        // If the API returns ResponseBase<MatrixResponse[]>, extract the data
        if (data.data) {
            return data.data;
        }
        
        // Otherwise assume it returns MatrixResponse[] directly
        return data;
    } catch (error) {
        console.error('Get matrices error:', error);
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to get matrices');
    }
};

// Get matrix questions (all questions in all matrices)
export const getMatrixQuestions = async (): Promise<ResponseBase<MatrixQuestionResponse[]>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        console.log('Fetching matrix questions...');

        const response = await fetch(`${API_URL}/matrix/v1/matrix-questions`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            console.error('Get matrix questions error:', errorData);
            throw new Error(errorData?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Matrix questions retrieved successfully:', data);
        return data;
    } catch (error) {
        console.error('Get matrix questions error:', error);
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to get matrix questions');
    }
};

// Exam APIs
export const getAllExams = async (): Promise<ResponseBase<ExamResponse[]>> => {
    try {
        const token = useAuthStore.getState().token;
        if (!token) {
            throw new Error('No authentication token found');
        }

        console.log('Fetching all exams...');

        const response = await fetch(`${API_URL}/exams/list`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            console.error('Get exams error:', errorData);
            throw new Error(errorData?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Exams retrieved successfully:', data);
        return data;
    } catch (error) {
        console.error('Get exams error:', error);
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Failed to get exams');
    }
};