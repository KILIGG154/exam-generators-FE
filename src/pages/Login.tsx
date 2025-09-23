import './Login.css'

export default function Login() {

    return (
        <>
            <div className="min-h-screen bg-gradient-to-b from-blue-200 to-blue-700 flex items-center justify-center">
                <div className="max-w-sm p-20 bg-white border border-gray-200 rounded-lg shadow-sm flex-col items-start" >
                    <h3 className="text-black font-bold text-[30px] text-center"
                        style={{ textShadow: "2px 2px 2px gray" }}>Login</h3>
                    <div className='mt-3'>
                        <label htmlFor='username' className='block mb-2 text-sm font-bold text-gray-900 dark:text-white'>Username</label>
                        <input type="text" id='username' className='bg-gray-500 text-white rounded-md w-55 transition-all duration-300 hover:shadow-[4px_4px_8px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:border-amber-500 hover:bg-blue-600  focus:shadow-[4px_4px_8px_rgba(0,0,0,0.3)] focus:-translate-y-1 focus:border-gray-400 focus:outline-none focus:bg-blue-600 ' placeholder=' Enter your username' />
                    </div>
                    <div className='mt-3'>
                        <label htmlFor='password' className='block mb-2 text-sm font-bold text-gray-900 dark:text-white'>Password</label>
                        <input type="text" id='password' className='bg-gray-500 text-white rounded-md w-55 transition-all duration-300 hover:shadow-[4px_4px_8px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:border-amber-500 hover:bg-blue-600  focus:shadow-[4px_4px_8px_rgba(0,0,0,0.3)] focus:-translate-y-1 focus:border-gray-400 focus:outline-none focus:bg-blue-600 ' placeholder=' Enter your password' />
                    </div>

                    <div className='mt-7 justify-center flex'>
                        <button className='w-20 rounded-md bg-blue-600 transition-all duration-300 hover:shadow-[4px_4px_8px_rgba(0,0,0,0.3)] hover:-translate-y-1'>Login</button>
                    </div>
                </div>
            </div>
        </>
    )

}