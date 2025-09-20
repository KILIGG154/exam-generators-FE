
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBook } from '@fortawesome/free-solid-svg-icons';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (

    <>
      
        <nav className="bg-gradient-to-r from-[#007BFF] to-[#00C853] text-white py-4 px-6 rounded-b-3xl shadow-md" >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 p-5" >
            <div className="flex h-16 items-center justify-between" >
              {/* Mobile menu button */}
              < div className="flex items-center md:hidden" >
                <button
                  onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                  className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                  aria-expanded="false"
                >
                  <span className="sr-only" > Open main menu </span>
                  {/* Hamburger Icon */}
                  <svg
                    className={`h-6 w-6 ${isMobileMenuOpen ? "hidden" : "block"}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                    />
                  </svg>
                  {/* Close Icon */}
                  <svg
                    className={`h-6 w-6 ${isMobileMenuOpen ? "block" : "hidden"}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>

              </div>

              {/* Logo */}
              <div className="flex items-center" >

                <div className="hidden md:block" >
                  <div className="ml-10 flex items-baseline space-x-4" >
                    <a
                      href="#"

                      aria-current="page"
        >
                    <p className='font-bold text-white text-[45px]' > <FontAwesomeIcon icon={faBook} className='text-white-600 w-6 h-6' /> Trợ lý tạo đề thi AI </p>
                    < p className='font-medium text-lg text-[23px] ml-[10px]' > Tạo đề kiểm tra, đáp án, ma trận và bảng đặc tả theo chương trình giáo dục.</p>
                  </a>
                  {/* <a
                    href="#"
                    className="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 text-sm font-medium"
                  >
                    Team
                  </a>
                  <a
                    href="#"
                    className="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 text-sm font-medium"
                  >
                    Projects
                  </a>
                  <a
                    href="#"
                    className="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 text-sm font-medium"
                  >
                    Calendar
                  </a> */}
                </div>
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center" >
              <div className="flex items-center ml-4 md:ml-6" >
                {/* Notification Button */}
                < button
                  type="button"
                  className="relative rounded-md border-2 p-1 text-white  hover:text-black hover:bg-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
                >
                  {/* <span className="sr-only">View notifications</span>
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
                    />
                  </svg> */}
                  < p className='hover:text-black' > Cấu hình API key </p>
                </button>

                {/* Profile dropdown
                <div className="relative ml-3">
                  <div>
                    <button
                      type="button"
                      onClick={() => setIsProfileOpen((prev) => !prev)}
                      className="relative flex max-w-xs items-center rounded-full bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
                      id="user-menu-button"
                      aria-expanded="false"
                      aria-haspopup="true"
                    >
                      <span className="sr-only">Open user menu</span>
                      <img
                        className="h-8 w-8 rounded-full"
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                        alt=""
                      />
                    </button>
                  </div>

                  {isProfileOpen && (
                    <div
                      className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
                      role="menu"
                      aria-orientation="vertical"
                      aria-labelledby="user-menu-button"
                    >
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        role="menuitem"
                      >
                        Your Profile
                      </a>
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        role="menuitem"
                      >
                        Settings
                      </a>
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        role="menuitem"
                      >
                        Sign out
                      </a>
                    </div>
                  )}
                </div> */}
              </div>
            </div>
          </div>
        </div>

    {/* Mobile menu */}
      {
        isMobileMenuOpen && (
          <div className="md:hidden" >
            <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3" >
              <a
                href="#"
                className="bg-gray-900 text-white block rounded-md px-3 py-2 text-base font-medium"
                aria-current="page"
            >
              Dashboard
            </a>
            < a
              href="#"
              className="text-gray-300 hover:bg-gray-700 hover:text-white block rounded-md px-3 py-2 text-base font-medium"
            >
              Team
            </a>
            < a
              href="#"
              className="text-gray-300 hover:bg-gray-700 hover:text-white block rounded-md px-3 py-2 text-base font-medium"
            >
              Projects
            </a>
            < a
              href="#"
              className="text-gray-300 hover:bg-gray-700 hover:text-white block rounded-md px-3 py-2 text-base font-medium"
            >
              Calendar
            </a>
          </div>
            </div>
        )
}
    </nav >
    </>
    );
}