import { Header } from "./Header"
import { UserSidebar } from "./UserSidebar"
import { Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export const UserLayout = () => {
    const user = useAuthStore(state => state.user);
    
    return (
        <div className="min-h-screen">
            <Header />
            <div className="flex pt-2">
                <UserSidebar />                <main className="flex-1 min-h-screen bg-gradient-to-br from-blue-200 via-pink-200 to-blue-700">
                    <div className="container mx-auto px-6 py-8">
                        <div className="bg-white/90 rounded-2xl shadow-2xl border-2 border-blue-300 p-6">
                            <Outlet />
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};
