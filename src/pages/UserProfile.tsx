import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
import { getTeacherProfile, updateTeacherProfile } from "../services/api";
import { useAuthStore } from "../store/authStore";
import { toast } from "react-toastify";

interface TeacherProfile {
    firstName: string;
    lastName: string;
    email: string;
    accountStatus: string;
    password?: string;
}

export default function UserProfile() {
    const [profile, setProfile] = useState<TeacherProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState<TeacherProfile | null>(null);
    const navigate = useNavigate();
    const { logout } = useAuthStore();useEffect(() => {
        const fetchProfile = async () => {
            try {
                const teacherId = localStorage.getItem('accountId');
                if (!teacherId) {
                    toast.error('Không tìm thấy thông tin người dùng');
                    return;
                }
                const response = await getTeacherProfile(teacherId);
                if (response.code === 200) {
                    setProfile(response.data);
                } else {
                    toast.error(response.message || 'Lỗi khi tải thông tin');
                }
            } catch (error) {
                toast.error('Không thể tải thông tin người dùng');
            } finally {
                setLoading(false);
            }
        };
        
        fetchProfile();
    }, []);useEffect(() => {
        if (profile && !formData) {
            setFormData(profile);
        }
    }, [profile]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData(prev => prev ? { ...prev, [id]: value } : null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData) return;

        try {            const teacherId = localStorage.getItem('accountId');
            if (!teacherId) {
                toast.error('Không tìm thấy thông tin người dùng');
                return;
            }
            
            console.log('Updating profile with data:', formData);
            
            const updateData = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                accountStatus: 'ACTIVE' as const
            };
            
            const response = await updateTeacherProfile(teacherId, updateData);

            if (response.code === 200) {
                toast.success('Cập nhật thông tin thành công');
                setProfile(response.data);
                setIsEditing(false);
            } else {
                toast.error(response.message || 'Lỗi khi cập nhật thông tin');
            }
        } catch (error) {
            toast.error('Không thể cập nhật thông tin người dùng');
        }
    };

    const handleLogout = () => {
        logout();
        toast.success('Đăng xuất thành công');
        navigate('/login');
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">
            <div className="text-2xl text-blue-600">Đang tải...</div>
        </div>;
    }    return (
        <>
        {/* <Header /> */}

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-pink-200 to-blue-700">
            <div className="w-full max-w-md p-8 sm:p-12 bg-white/90 rounded-2xl shadow-2xl border-2 border-blue-300 flex flex-col items-center mt-[30px] mb-[50px]">
                <h3 className="text-3xl font-bold text-center text-blue-700 mb-8 drop-shadow-lg">User Profile</h3>
                <form className="w-full flex flex-col gap-6"><div>
                        <label htmlFor="firstName" className="block mb-2 text-sm font-bold text-gray-900">First name</label>
                        <input 
                            type="text" 
                            id="firstName" 
                            value={formData?.firstName || ''} 
                            onChange={handleInputChange}
                            readOnly={!isEditing}
                            className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg" />
                    </div>                    <div>
                        <label htmlFor="lastname" className="block mb-2 text-sm font-bold text-gray-900">Last name</label>
                        <input 
                            type="text" 
                            id="lastName" 
                            value={formData?.lastName || ''} 
                            onChange={handleInputChange}
                            readOnly={!isEditing}
                            className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block mb-2 text-sm font-bold text-gray-900">Email</label>
                        <input                            type="email" 
                            id="email" 
                            value={formData?.email || ''} 
                            onChange={handleInputChange}
                            readOnly={!isEditing}
                            className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg" />
                    </div>
                    <div>
                        <label htmlFor="status" className="block mb-2 text-sm font-bold text-gray-900">Account Status</label>
                        <input 
                            type="text" 
                            id="status" 
                            value={profile?.accountStatus || ''} 
                            readOnly
                            className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg" />
                    </div>
                    {isEditing ? (
                        <div className="flex gap-4">
                            <button 
                                type="submit" 
                                onClick={handleSubmit}
                                className="flex-1 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-pink-400 text-white font-bold text-lg shadow-md hover:from-pink-400 hover:to-blue-500 hover:scale-105 transition-all duration-300 active:scale-95"
                            >
                                Save Changes
                            </button>
                            <button 
                                type="button" 
                                onClick={() => {
                                    setIsEditing(false);
                                    setFormData(profile);
                                }}
                                className="flex-1 py-3 rounded-lg bg-gray-500 text-white font-bold text-lg shadow-md hover:bg-gray-600 hover:scale-105 transition-all duration-300 active:scale-95"
                            >
                                Cancel
                            </button>
                        </div>                    ) : (
                        <div className="flex flex-col gap-4">
                            <button 
                                type="button" 
                                onClick={() => setIsEditing(true)} 
                                className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-pink-400 text-white font-bold text-lg shadow-md hover:from-pink-400 hover:to-blue-500 hover:scale-105 transition-all duration-300 active:scale-95"
                            >
                                Edit Profile
                            </button>
                            <button 
                                type="button" 
                                onClick={handleLogout} 
                                className="w-full py-3 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white font-bold text-lg shadow-md hover:from-red-600 hover:to-red-700 hover:scale-105 transition-all duration-300 active:scale-95"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </form>
            </div>
        </div>
    </>
    )
}
