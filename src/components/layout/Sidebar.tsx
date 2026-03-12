import {
    BookOpen,
    ClipboardList,
    Calendar,
    CreditCard,
    Trophy,
    MessageSquare,
    Scale,
    HelpCircle,
    Settings,
    ChevronDown,
} from "lucide-react";
import { MdClass } from "react-icons/md";

const Sidebar = () => {
    return (
        <aside className="w-64 bg-white border-r h-[calc(100vh-64px)] overflow-y-auto p-4">

            <div className="space-y-2">

                <SidebarItem icon={<MdClass size={18} />} label="Class" />
                <SidebarItem icon={<BookOpen size={18} />} label="Classroom" />
                <SidebarItem icon={<ClipboardList size={18} />} label="Exam" />
                <SidebarItem icon={<Calendar size={18} />} label="Timetable" />
                <SidebarItem icon={<CreditCard size={18} />} label="Fees & Payments" />
                <SidebarItem icon={<Trophy size={18} />} label="Events" />

                {/* COMMUNICATION SECTION */}
                <div className="mt-3 rounded-lg overflow-hidden">

                    {/* Communication Header */}
                    <div className="flex items-center justify-between px-3 py-2 bg-[#083569] text-white font-medium cursor-pointer">
                        <div className="flex items-center gap-3">
                            <MessageSquare size={18} />
                            Communication
                        </div>

                        <ChevronDown size={16} />
                    </div>

                    {/* Modules */}
                    <div className="bg-white text-black text-sm">

                        <p className="px-8 py-2 cursor-pointer hover:bg-gray-100">
                            Messages
                        </p>

                        <p className="px-8 py-2 cursor-pointer hover:bg-gray-100">
                            Notice Board
                        </p>

                        <p className="px-8 py-2 cursor-pointer hover:bg-gray-100">
                            Groups
                        </p>

                        {/* ACTIVE PAGE */}
                        <p className="px-8 py-2 bg-[#e6edf5] text-[#083569] font-medium cursor-pointer">
                            Surveys & Polls
                        </p>

                        <p className="px-8 py-2 cursor-pointer hover:bg-gray-100">
                            IVR
                        </p>

                    </div>

                </div>

                <SidebarItem icon={<Scale size={18} />} label="Disciplinary" />
                <SidebarItem icon={<HelpCircle size={18} />} label="Support & Help desk" />
                <SidebarItem icon={<Settings size={18} />} label="Settings" />

            </div>

        </aside>
    );
};

export default Sidebar;

type SidebarItemProps = {
    icon: React.ReactNode;
    label: string;
};

const SidebarItem = ({ icon, label }: SidebarItemProps) => {
    return (
        <div className="flex items-center gap-3 px-3 py-2 text-gray-700 text-sm hover:bg-gray-100 rounded-lg cursor-pointer">
            {icon}
            <span>{label}</span>
        </div>
    );
};