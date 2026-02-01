import { useEffect, useState } from 'react';
import { getGrades, updateGrade, createGrade } from '../../services/api';
import { toast } from 'react-toastify';

interface Grade {
    gradeId: number;
    gradeName: string;
    gradeDescription: string;
    gradeLevel: string;
    createdAt: string;
    updatedAt: string | null;
}

export const GradeManagement = () => {
    const [grades, setGrades] = useState<Grade[]>([]);
    const [loading, setLoading] = useState(true);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingGrade, setEditingGrade] = useState<Grade | null>(null);
    const [editForm, setEditForm] = useState({
        gradeName: '',
        gradeDescription: '',
        gradeLevel: ''
    });
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [createForm, setCreateForm] = useState({
        gradeName: '',
        gradeDescription: '',
        gradeLevel: ''
    });

    useEffect(() => {
        const fetchGrades = async () => {
            try {
                const response = await getGrades();
                if (response.code === 200) {
                    setGrades(response.data);
                } else {
                    toast.error(response.message || 'Failed to fetch grades');
                }
            } catch (error) {
                toast.error('Error fetching grades');
            } finally {
                setLoading(false);
            }
        };

        fetchGrades();
    }, []);

    const handleEditClick = (grade: Grade) => {
        setEditingGrade(grade);
        setEditForm({
            gradeName: grade.gradeName,
            gradeDescription: grade.gradeDescription,
            gradeLevel: grade.gradeLevel
        });
        setIsEditModalOpen(true);
    };

    const handleEditSubmit = async () => {
        if (!editingGrade) return;

        try {
            const response = await updateGrade(editingGrade.gradeId, editForm);
            if (response.code === 200) {
                toast.success('Grade updated successfully');
                setIsEditModalOpen(false);
                // Refresh grades list
                const updatedResponse = await getGrades();
                if (updatedResponse.code === 200) {
                    setGrades(updatedResponse.data);
                }
            } else {
                toast.error(response.message || 'Failed to update grade');
            }
        } catch (error) {
            toast.error('Error updating grade');
        }
    };

    const handleModalClose = () => {
        setIsEditModalOpen(false);
        setEditingGrade(null);
        setEditForm({
            gradeName: '',
            gradeDescription: '',
            gradeLevel: ''
        });
    };

    const handleCreateClick = () => {
        setCreateForm({
            gradeName: '',
            gradeDescription: '',
            gradeLevel: ''
        });
        setIsCreateModalOpen(true);
    };

    const handleCreateSubmit = async () => {
        try {
            const response = await createGrade(createForm);
            if (response.code === 201) {
                toast.success('Grade created successfully');
                setIsCreateModalOpen(false);
                // Refresh grades list
                const updatedResponse = await getGrades();
                if (updatedResponse.code === 200) {
                    setGrades(updatedResponse.data);
                }
            } else {
                toast.error(response.message || 'Failed to create grade');
            }
        } catch (error) {
            toast.error('Error creating grade');
        }
    };

    const handleCreateModalClose = () => {
        setIsCreateModalOpen(false);
        setCreateForm({
            gradeName: '',
            gradeDescription: '',
            gradeLevel: ''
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
                <h2 className="text-2xl font-bold">Grade Management</h2>
                <button 
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    onClick={handleCreateClick}
                >
                    + Add Grade
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created At</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Updated At</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {grades.map((grade) => (
                            <tr key={grade.gradeId} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{grade.gradeId}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{grade.gradeName}</td>
                                <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{grade.gradeDescription}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{grade.gradeLevel}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(grade.createdAt).toLocaleString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {grade.updatedAt ? new Date(grade.updatedAt).toLocaleString() : '-'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <button 
                                        className="text-blue-600 hover:text-blue-900 mr-4"
                                        onClick={() => handleEditClick(grade)}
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
                    <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
                        <div className="mt-3">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Edit Grade</h3>
                            
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Grade Name
                                </label>
                                <input
                                    type="text"
                                    value={editForm.gradeName}
                                    onChange={(e) => setEditForm({ ...editForm, gradeName: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Grade Description
                                </label>
                                <textarea
                                    value={editForm.gradeDescription}
                                    onChange={(e) => setEditForm({ ...editForm, gradeDescription: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-20"
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Grade Level
                                </label>
                                <input
                                    type="text"
                                    value={editForm.gradeLevel}
                                    onChange={(e) => setEditForm({ ...editForm, gradeLevel: e.target.value })}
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
                    <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
                        <div className="mt-3">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Create Grade</h3>
                            
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Grade Name
                                </label>
                                <input
                                    type="text"
                                    value={createForm.gradeName}
                                    onChange={(e) => setCreateForm({ ...createForm, gradeName: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Grade Description
                                </label>
                                <textarea
                                    value={createForm.gradeDescription}
                                    onChange={(e) => setCreateForm({ ...createForm, gradeDescription: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-20"
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Grade Level
                                </label>
                                <input
                                    type="text"
                                    value={createForm.gradeLevel}
                                    onChange={(e) => setCreateForm({ ...createForm, gradeLevel: e.target.value })}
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
                                    Create Grade
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
