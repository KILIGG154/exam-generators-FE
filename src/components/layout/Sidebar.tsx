import { Link } from 'react-router-dom';

const menuItems = [
    { title: 'Subject Management', path: '/admin/subjects', icon: '📚' },
    { title: 'Lesson Management', path: '/admin/lessons', icon: '📖' },
    { title: 'Grade Management', path: '/admin/grades', icon: '🎓' },
    { title: 'Teacher Management', path: '/admin/teachers', icon: '👨‍🏫' },
    { title: 'Matrix Management', path: '/admin/matrix', icon: '📊' },
    { title: 'Question Management', path: '/admin/questions', icon: '❓' },
];

export const Sidebar = () => {    return (
        <div className="w-64 min-h-screen bg-gradient-to-b from-blue-700 to-blue-900 text-white sticky top-0">
            <div className="p-4 border-b border-blue-600">
                <h2 className="text-2xl font-bold">Admin Dashboard</h2>
            </div>
            <nav className="mt-6">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className="flex items-center px-6 py-4 text-gray-100 hover:bg-blue-800 transition-colors duration-200 ease-in-out"
                    >
                        <span className="text-xl mr-3">{item.icon}</span>
                        <span className="text-sm font-medium">{item.title}</span>
                    </Link>
                ))}
            </nav>
        </div>
    );
};
