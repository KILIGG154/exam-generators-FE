import { useEffect, useState } from 'react';
import { getSubjects, updateSubject, createSubject } from '../../services/api';
import { toast } from 'react-toastify';

interface Subject {
    subjectId: number;
    subjectName: string;
    subjectCode: string;
    createAt: string;
    updateAt: string | null;
}

export const SubjectManagement = () => {
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [loading, setLoading] = useState(true);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
    const [editForm, setEditForm] = useState({
        subjectName: '',
        subjectCode: ''
    });
    const [createForm, setCreateForm] = useState({
        subjectName: '',
        subjectCode: ''
    });

    useEffect(() => {
        const fetchSubjects = async () => {
            try {
                const response = await getSubjects();
                if (response.code === 200) {
                    setSubjects(response.data);
                } else {
                    toast.error(response.message || 'Failed to fetch subjects');
                }
            } catch (error) {
                toast.error('Error fetching subjects');
            } finally {
                setLoading(false);
            }
        };

        fetchSubjects();
    }, []);

    const handleEditClick = (subject: Subject) => {
        setEditingSubject(subject);
        setEditForm({
            subjectName: subject.subjectName,
            subjectCode: subject.subjectCode
        });
        setIsEditModalOpen(true);
    };

    const handleEditSubmit = async () => {
        if (!editingSubject) return;

        try {
            const response = await updateSubject(editingSubject.subjectId, editForm);
            if (response.code === 200) {
                toast.success('Subject updated successfully');
                setIsEditModalOpen(false);
                // Refresh subjects list
                const updatedResponse = await getSubjects();
                if (updatedResponse.code === 200) {
                    setSubjects(updatedResponse.data);
                }
            } else {
                toast.error(response.message || 'Failed to update subject');
            }
        } catch (error) {
            toast.error('Error updating subject');
        }
    };

    const handleModalClose = () => {
        setIsEditModalOpen(false);
        setEditingSubject(null);
        setEditForm({
            subjectName: '',
            subjectCode: ''
        });
    };

    const handleCreateClick = () => {
        setCreateForm({
            subjectName: '',
            subjectCode: ''
        });
        setIsCreateModalOpen(true);
    };

    const handleCreateSubmit = async () => {
        try {
            const response = await createSubject(createForm);
            if (response.code === 201) {
                toast.success('Subject created successfully');
                setIsCreateModalOpen(false);
                // Refresh subjects list
                const updatedResponse = await getSubjects();
                if (updatedResponse.code === 200) {
                    setSubjects(updatedResponse.data);
                }
            } else {
                toast.error(response.message || 'Failed to create subject');
            }
        } catch (error) {
            toast.error('Error creating subject');
        }
    };

    const handleCreateModalClose = () => {
        setIsCreateModalOpen(false);
        setCreateForm({
            subjectName: '',
            subjectCode: ''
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
                <h2 className="text-2xl font-bold">Subject Management</h2>
                <button
                    onClick={handleCreateClick}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                    + Add Subject
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject Code</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created At</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Updated At</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {subjects.map((subject) => (
                            <tr key={subject.subjectId} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{subject.subjectName}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{subject.subjectCode}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(subject.createAt).toLocaleString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {subject.updateAt ? new Date(subject.updateAt).toLocaleString() : '-'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <button className="text-blue-600 hover:text-blue-900 mr-4" onClick={() => handleEditClick(subject)}>Edit</button>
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
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Edit Subject</h3>
                            
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Subject Name
                                </label>
                                <input
                                    type="text"
                                    value={editForm.subjectName}
                                    onChange={(e) => setEditForm({ ...editForm, subjectName: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Subject Code
                                </label>
                                <input
                                    type="text"
                                    value={editForm.subjectCode}
                                    onChange={(e) => setEditForm({ ...editForm, subjectCode: e.target.value })}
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
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Create Subject</h3>
                            
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Subject Name
                                </label>
                                <input
                                    type="text"
                                    value={createForm.subjectName}
                                    onChange={(e) => setCreateForm({ ...createForm, subjectName: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Subject Code
                                </label>
                                <input
                                    type="text"
                                    value={createForm.subjectCode}
                                    onChange={(e) => setCreateForm({ ...createForm, subjectCode: e.target.value })}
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
                                    Create Subject
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
