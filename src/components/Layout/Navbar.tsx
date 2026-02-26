import React from 'react';
import { Search, Menu, Code } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { COURSES } from '../../courses/registry';

interface NavbarProps {
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
    isSidebarCollapsed?: boolean;
    setIsSidebarCollapsed?: (collapsed: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
    sidebarOpen,
    setSidebarOpen,
    isSidebarCollapsed = false,
    setIsSidebarCollapsed
}) => {
    const [searchOpen, setSearchOpen] = React.useState(false);
    const location = useLocation();

    return (
        <div className="flex flex-col w-full z-50 sticky top-0">
            {/* Top Bar - Global Navigation */}
            <div className="flex items-center justify-between bg-[#0b1a2b] h-[60px] px-4 text-white relative border-b border-white/15">
                <div className="flex items-center gap-4">

                    <div className="flex items-center gap-2 cursor-pointer group">
                        {/* Logo Placeholder */}
                        <div className="bg-gradient-to-br from-[#04AA6D] to-[#028A58] p-2 rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300">
                            <Code size={28} className="text-white" />
                        </div>
                        <span className="font-extrabold text-2xl tracking-wide hidden sm:block bg-gradient-to-r from-[#04AA6D] via-[#2ecc71] to-[#04AA6D] bg-clip-text text-transparent group-hover:from-[#00cba9] group-hover:to-[#5ce69a] transition-all duration-300 font-sans">
                            Study The Skill
                        </span>
                        <span className="font-extrabold text-2xl tracking-wide sm:hidden bg-gradient-to-r from-[#04AA6D] to-[#2ecc71] bg-clip-text text-transparent font-sans">
                            STS
                        </span>
                    </div>

                    <nav className="hidden md:flex gap-1 ml-4 h-full items-center">
                        {/* Focus button moved to TopicViewer/DSATopicPage */}
                    </nav>
                </div>

                <div className="flex items-center gap-4">
                    {/* Mobile Search Toggle */}
                    <button
                        onClick={() => setSearchOpen(!searchOpen)}
                        className="sm:hidden p-2 hover:bg-white/10 rounded"
                    >
                        <Search size={20} />
                    </button>

                    <div className={`
                        absolute sm:relative top-full left-0 w-full sm:w-auto bg-[#0b1a2b] sm:bg-transparent p-4 sm:p-0
                        ${searchOpen ? 'block' : 'hidden'} sm:block z-50 shadow-lg sm:shadow-none
                    `}>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="bg-white/90 text-black px-4 py-1.5 rounded-full w-full sm:w-40 focus:w-60 transition-all outline-none"
                            />
                            <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Secondary Bar - Dynamic Course Links from Registry */}
            <div className="bg-[#0b1a2b] text-white overflow-x-auto whitespace-nowrap scrollbar-hide border-b border-white/15">
                <div className="flex px-2 items-center">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className={`md:hidden p-2 mr-1 hover:bg-white/10 rounded shrink-0 transition-colors ${sidebarOpen ? 'bg-white/20' : ''}`}
                    >
                        <Menu size={24} />
                    </button>
                    {COURSES.map((course) => {
                        const isActive = location.pathname.startsWith(course.basePath);
                        return (
                            <Link
                                to={course.basePath}
                                key={course.id}
                                className={`px-4 py-3 text-sm transition-colors font-bold block !text-white`}
                                style={{
                                    backgroundColor: isActive ? course.color : 'transparent',
                                }}
                                onMouseEnter={(e) => {
                                    if (!isActive) e.currentTarget.style.backgroundColor = course.color + '80';
                                }}
                                onMouseLeave={(e) => {
                                    if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                                }}
                            >
                                {course.name}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
