//Style cách code

export interface LoginDTO {
    email: string;
    password: string;
}

export interface TeacherDTO {
    firstName: string;
    lastName: string;
    email: string;
    password?: string;
    accountStatus?: string;
}

export interface RegisterTeacherDTO {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    accountStatus?: string;
}

export interface Role {
    roleId: number;
    roleName: string;
    teachers: any[];
}

export interface Authority {
    authority: string;
}

export interface Teacher {
    teacherId: number;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    accountStatus: string;
    createdAt: string;
    updateAt: string;
    role: Role;
    teacherMatrixs: any[];
    enabled: boolean;
    authorities: Authority[];
}

export interface ResponseBase<T = any> {
    code: number;
    message: string;
    data: T;
}

export interface LoginResponse {
    teacher: Teacher;
    token: string; // Thêm trường token
}

export interface RegisterResponse {
    token: string;
    teacher: Teacher;
}

export interface Grade {
    gradeId: number;
    gradeName: string;
    gradeDescription: string;
    gradeLevel: string;
    createdAt: string;
    updatedAt: string;
    subject: Subject | null;
    lessons: any[];
}

export interface Lesson {
    lessonId: number;
    lessonTitle: string;
    lessonCode: string;
    lessonOrder: number;
    lessonContent: string;
    learningObjectives: string;
    createdAt: string;
    updatedAt: string;
    grade: Grade | null;
    questions: any[] | null;
}

export interface Level {
    levelId: number;
    levelName: string;
    difficultyScore: number;
    description: string;
    createdAt: string;
    questions: any[] | null;
}

export interface QuestionType {
    questionTypeId: number;
    typeName: string;
    typeDescription: string;
    createdAt: string;
    questions: any[] | null;
}

export interface Subject {
    subjectId: number;
    subjectName: string;
    subjectCode: string;
    createAt: string;
    updateAt: string | null;
}

// Question and Option types
export interface CreateQuestionDTO {
    questionText: string;
    questionCode?: number;
    correctAnswer?: string;
    mark: number;
    explanation?: string;
    levelId?: number;
    questionTypeId?: number;
    lessonId?: number;
}

export interface QuestionResponse {
    questionId: number;
    questionText: string;
    questionCode: number;
    correctAnswer: string;
    mark: number;
    explanation: string;
    createdAt: string;
    updatedAt: string;
    level: Level | null;
    questionType: QuestionType | null;
    lesson: Lesson | null;
    options: OptionResponse[] | null;
}

export interface CreateOptionDTO {
    optionText: string;
    content: string;
    correct: boolean;
}

export interface OptionResponse {
    optionId: number;
    optionText: string;
    content: string;
    createdAt: string | null;
    correct: boolean;
}

// Matrix types
export interface CreateMatrixDTO {
    matrixName: string;
    matrixDescription?: string;
    totalQuestions: number;
}

export interface MatrixResponse {
    matrixId: number;
    matrixName: string;
    matrixDescription: string;
    totalQuestions: number | null;
    createdAt: string;
    updatedAt: string;
    exams: any[];
}

// Matrix Question types
export interface MatrixQuestionResponse {
    id: {
        matrixId: number;
        questionId: number;
    };
    matrix: MatrixResponse;
    question: QuestionResponse;
    questionOrder: number;
    assignedAt: string;
    createdAt: string;
}

// Exam types
export interface ExamResponse {
    examId: number;
    examTitle: string;
    examDescription: string;
    totalMarks: number;
    passingMarks: number;
    durationInMinutes: number;
    examDate: string | null;
    createdAt: string;
    updatedAt: string;
}
