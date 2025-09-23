import {useState} from "react";
import {Header} from "../components/layout/Header.tsx";


export default function Home() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [subject, setSubject] = useState('Toán Học');
    const [classes, setClasses] = useState('--Chọn Lớp Học--');
    const [lesson, setLesson] = useState('--Chọn Bài Học--');
    return (

        <>

            <Header/>

            {/* Main content để test navbar */}
            <main className="min-h-screen bg-gray-50">
                <div className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
                    <div className="px-4 py-6 sm:px-0">
                        <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 flex">
                            <div className="text-left">

                                {/* <p className="text-lg text-gray-600 mb-8">
                  Navbar đã được cấu hình đúng với Tailwind CSS v4
                </p> */}
                                <div className="space-y-4">
                                    <div className="bg-white p-6 rounded-lg shadow-md display:inline-block">
                                        <h3>Môn học</h3>
                                        <select value={subject}
                                                onChange={(e) => setSubject(e.target.value)}
                                                className='w-full rounded-md border border-gray-300 bg-white
    py-2 pl-3 pr-10 text-gray-900 shadow-sm
    focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500
    text-sm'>
                                            <option value="">Toán Học</option>
                                            <option value="">Vật Lý</option>
                                            <option value="">Sinh Học</option>
                                            <option value="">Hoá Học</option>
                                            <option value="">Tin Học</option>
                                            <option value="">Lịch Sử</option>
                                            <option value="">Địa Lý</option>
                                            <option value="">Tiếng Anh</option>
                                            <option value="">Giáo Dục KT và Pháp Luật</option>
                                            <option value="">Công Nghệ Công Nghiệp</option>
                                            <option value="">KHTN (Cấp 2)</option>
                                            <option value="">Lịch Sử (Cấp 2)</option>
                                            <option value="">Địa Lý (Cấp 2)</option>
                                            <option value="">Giáo Dục CD (Cấp 2)</option>
                                        </select>
                                        <h3>Lớp Học</h3>
                                        <select value={classes}
                                                onChange={(e) => setClasses(e.target.value)}
                                                className='w-full rounded-md border border-gray-300 bg-white
    py-2 pl-3 pr-10 text-gray-900 shadow-sm
    focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500
    text-sm'>
                                            <option value="">--Chọn Lớp Học--</option>
                                            <option value="">Lớp 1</option>
                                            <option value="">Lớp 2</option>
                                            <option value="">Lớp 3</option>
                                            <option value="">Lớp 4</option>
                                            <option value="">Lớp 5</option>
                                            <option value="">Lớp 6</option>
                                            <option value="">Lớp 7</option>
                                            <option value="">Lớp 8</option>
                                            <option value="">Lớp 9</option>
                                            <option value="">Lớp 10</option>
                                            <option value="">Lớp 11</option>
                                            <option value="">Lớp 12</option>
                                        </select>
                                        <h3>Bài Học</h3>
                                        <select></select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}