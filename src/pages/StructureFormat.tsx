import { Header } from "../components/layout/Header";

export default function StructureFormat() {
    return (
        <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-pink-200 to-blue-700">
            <div className="w-full max-w-md p-8 sm:p-12 bg-white/90 rounded-2xl shadow-2xl border-2 border-blue-300 flex flex-col items-center">
                <h3 className="text-3xl font-bold text-center text-blue-700 mb-8 drop-shadow-lg">Định dạng đề thi</h3>
                <form className="w-full flex flex-col gap-6">
                    <div>
                        <label htmlFor="examTitle" className="block mb-2 text-sm font-bold text-gray-900">Tên đề thi</label>
                        <input type="text" id="examTitle" className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg" placeholder="Nhập tên đề thi" />
                    </div>
                    <div>
                        <label htmlFor="mathFormat" className="block mb-2 text-sm font-bold text-gray-900">Định dạng công thức toán học</label>
                        <select id="mathFormat" className="w-full px-4 py-3 rounded-lg border border-blue-200 bg-blue-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all duration-300 shadow-sm hover:shadow-lg">
                            <option value="text">Văn bản thường</option>
                            <option value="mathype">Mathype</option>
                            <option value="latex">Latex</option>
                        </select>
                    </div>
                    <button type="submit" className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-pink-400 text-white font-bold text-lg shadow-md hover:from-pink-400 hover:to-blue-500 hover:scale-105 transition-all duration-300 active:scale-95">Tiếp theo</button>
                </form>
            </div>
        </div>
    </>
    );
}