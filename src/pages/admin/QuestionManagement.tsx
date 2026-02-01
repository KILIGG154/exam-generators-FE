export const QuestionManagement = () => {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-6">Question Management</h2>
            <div className="flex justify-between mb-6">
                <div className="flex-1 max-w-lg">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search questions..."
                            className="w-full px-4 py-2 rounded-lg border border-blue-200 bg-blue-50"
                        />
                        <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1 rounded-lg bg-blue-500 text-white">
                            Search
                        </button>
                    </div>
                </div>
                <button className="ml-4 px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-pink-400 text-white font-bold">
                    + Add Question
                </button>
            </div>
            {/* Question content will be added here */}
        </div>
    );
};
