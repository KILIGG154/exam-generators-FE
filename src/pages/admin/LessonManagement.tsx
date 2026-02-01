import { useEffect, useState } from 'react';
import { getLessons, updateLesson, createLesson } from '../../services/api';
import { toast } from 'react-toastify';

interface Lesson {
    lessonId: number;
    lessonTitle: string;
    lessonCode: string;
    lessonOrder: number;
    lessonContent: string;
    learningObjectives: string;
    createdAt: string;
    updatedAt: string;
}

export const LessonManagement = () => {
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [loading, setLoading] = useState(true);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
    const [editForm, setEditForm] = useState({
        lessonTitle: '',
        lessonCode: '',
        lessonOrder: 0,
        lessonContent: '',
        learningObjectives: ''
    });
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [createForm, setCreateForm] = useState({
        lessonTitle: '',
        lessonCode: '',
        lessonOrder: 0,
        lessonContent: '',
        learningObjectives: ''
    });

    useEffect(() => {
        const fetchLessons = async () => {
            try {
                const response = await getLessons();
                if (response.code === 200) {
                    setLessons(response.data);
                } else {
                    toast.error(response.message || 'Failed to fetch lessons');
                }
            } catch (error) {
                toast.error('Error fetching lessons');
            } finally {
                setLoading(false);
            }
        };

        fetchLessons();
    }, []);

    const handleEditClick = (lesson: Lesson) => {
        setEditingLesson(lesson);
        setEditForm({
            lessonTitle: lesson.lessonTitle,
            lessonCode: lesson.lessonCode,
            lessonOrder: lesson.lessonOrder,
            lessonContent: lesson.lessonContent,
            learningObjectives: lesson.learningObjectives
        });
        setIsEditModalOpen(true);
    };

    const handleEditSubmit = async () => {
        if (!editingLesson) return;

        try {
            const response = await updateLesson(editingLesson.lessonId, editForm);
            if (response.code === 200) {
                toast.success('Lesson updated successfully');
                setIsEditModalOpen(false);
                // Refresh lessons list
                const updatedResponse = await getLessons();
                if (updatedResponse.code === 200) {
                    setLessons(updatedResponse.data);
                }
            } else {
                toast.error(response.message || 'Failed to update lesson');
            }
        } catch (error) {
            toast.error('Error updating lesson');
        }
    };

    const handleModalClose = () => {
        setIsEditModalOpen(false);
        setEditingLesson(null);
        setEditForm({
            lessonTitle: '',
            lessonCode: '',
            lessonOrder: 0,
            lessonContent: '',
            learningObjectives: ''
        });
    };

    const handleCreateClick = () => {
        setIsCreateModalOpen(true);
    };

    const handleCreateSubmit = async () => {
        try {
            const response = await createLesson(createForm);
            if (response.code === 201) {
                toast.success('Lesson created successfully');
                setIsCreateModalOpen(false);
                // Refresh lessons list
                const updatedResponse = await getLessons();
                if (updatedResponse.code === 200) {
                    setLessons(updatedResponse.data);
                }
                // Reset form
                setCreateForm({
                    lessonTitle: '',
                    lessonCode: '',
                    lessonOrder: 0,
                    lessonContent: '',
                    learningObjectives: ''
                });
            } else {
                toast.error(response.message || 'Failed to create lesson');
            }
        } catch (error) {
            toast.error('Error creating lesson');
        }
    };

    const handleCreateModalClose = () => {
        setIsCreateModalOpen(false);
        setCreateForm({
            lessonTitle: '',
            lessonCode: '',
            lessonOrder: 0,
            lessonContent: '',
            learningObjectives: ''
        });
    };

    if (loading) {
        return <div className="flex justify-center items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>;
    }

    return (
        <div>
            <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold">Lesson Management</h2>
                <button 
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    onClick={handleCreateClick}
                >
                    + Add Lesson
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lesson Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Content</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Objectives</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created At</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Updated At</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {lessons.map((lesson) => (
                            <tr key={lesson.lessonId} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{lesson.lessonId}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{lesson.lessonTitle}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lesson.lessonCode}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lesson.lessonOrder}</td>
                                <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{lesson.lessonContent}</td>
                                <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{lesson.learningObjectives}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(lesson.createdAt).toLocaleString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(lesson.updatedAt).toLocaleString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <button 
                                        className="text-blue-600 hover:text-blue-900 mr-4"
                                        onClick={() => handleEditClick(lesson)}
                                    >
                                        Edit
                                    </button>
                                    <button className="text-red-600 hover:text-red-900">Delete</button>
                                </td>
                            </tr>
                        ))}                    </tbody>
                </table>
            </div>

            {/* Edit Modal */}
            {isEditModalOpen && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                    <div className="relative top-10 mx-auto p-5 border w-[600px] shadow-lg rounded-md bg-white">
                        <div className="mt-3">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Edit Lesson</h3>
                            
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Lesson Title
                                </label>
                                <input
                                    type="text"
                                    value={editForm.lessonTitle}
                                    onChange={(e) => setEditForm({ ...editForm, lessonTitle: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Lesson Code
                                </label>
                                <input
                                    type="text"
                                    value={editForm.lessonCode}
                                    onChange={(e) => setEditForm({ ...editForm, lessonCode: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Lesson Order
                                </label>
                                <input
                                    type="number"
                                    value={editForm.lessonOrder}
                                    onChange={(e) => setEditForm({ ...editForm, lessonOrder: parseInt(e.target.value) || 0 })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Lesson Content
                                </label>
                                <textarea
                                    value={editForm.lessonContent}
                                    onChange={(e) => setEditForm({ ...editForm, lessonContent: e.target.value })}
                                    rows={4}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Learning Objectives
                                </label>
                                <textarea
                                    value={editForm.learningObjectives}
                                    onChange={(e) => setEditForm({ ...editForm, learningObjectives: e.target.value })}
                                    rows={3}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="flex justify-end space-x-3">
                                <button
                                    onClick={handleModalClose}
                                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleEditSubmit}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Create Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                    <div className="relative top-10 mx-auto p-5 border w-[600px] shadow-lg rounded-md bg-white">
                        <div className="mt-3">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Create Lesson</h3>
                            
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Lesson Title
                                </label>
                                <input
                                    type="text"
                                    value={createForm.lessonTitle}
                                    onChange={(e) => setCreateForm({ ...createForm, lessonTitle: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Lesson Code
                                </label>
                                <input
                                    type="text"
                                    value={createForm.lessonCode}
                                    onChange={(e) => setCreateForm({ ...createForm, lessonCode: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Lesson Order
                                </label>
                                <input
                                    type="number"
                                    value={createForm.lessonOrder}
                                    onChange={(e) => setCreateForm({ ...createForm, lessonOrder: parseInt(e.target.value) || 0 })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Lesson Content
                                </label>
                                <textarea
                                    value={createForm.lessonContent}
                                    onChange={(e) => setCreateForm({ ...createForm, lessonContent: e.target.value })}
                                    rows={4}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Learning Objectives
                                </label>
                                <textarea
                                    value={createForm.learningObjectives}
                                    onChange={(e) => setCreateForm({ ...createForm, learningObjectives: e.target.value })}
                                    rows={3}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="flex justify-end space-x-3">
                                <button
                                    onClick={handleCreateModalClose}
                                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleCreateSubmit}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                                >
                                    Create Lesson
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
