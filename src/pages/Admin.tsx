import { Header } from '../components/layout/Header';
import { Sidebar } from '../components/layout/Sidebar';
import { useAuthStore } from '../store/authStore';
import { Outlet } from 'react-router-dom';

export default function Admin() {
    const user = useAuthStore(state => state.user);
    
    return (
        <div className="min-h-screen ">
            <Header  />
            <div className="flex pt-2">
                <Sidebar />
                <main className="flex-1 min-h-screen bg-gradient-to-br from-blue-200 via-pink-200 to-blue-700">
                    <div className="container mx-auto px-6 py-8">
                        {/* Admin Header */}
                        <div className="bg-white/90 rounded-2xl shadow-2xl border-2 border-blue-300 p-6 mb-6">
                            <div className="flex justify-between items-center">
                                <h1 className="text-3xl font-bold text-blue-700">Trang Quản Trị</h1>
                            </div>
                        </div>
                        
                        {/* Main Content Area */}
                        <div className="bg-white/90 rounded-2xl shadow-2xl border-2 border-blue-300 p-6">
                            <Outlet />
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}


