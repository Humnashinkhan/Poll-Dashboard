import { Users, GraduationCap, UserCheck, Layers, Search } from "lucide-react";

const SelectAudience = () => {
  return (
    <div className="max-w-3xl bg-white border border-gray-200 rounded-lg p-6 mb-6">

      {/* Title */}
      <div className="flex items-center gap-2 mb-4">
        <Users className="text-[#083569]" size={20} />
        <h2 className="text-lg font-semibold text-gray-900">
          Select Audience
        </h2>
      </div>

      {/* Quick Selection */}
      <p className="text-md text-black font-semibold mb-4">
        Quick Selection
      </p>

      <div className="flex gap-3 mb-6">

        <button className="flex items-center gap-2 text-gray-600 px-4 py-2 border rounded-full hover:bg-[#e6edf5] hover:text-[#083569] font-semibold">
          <GraduationCap size={16} />
          All Students
        </button>

        <button className="flex items-center gap-2 text-gray-600 px-4 py-2 border rounded-full hover:bg-[#e6edf5] hover:text-[#083569] font-semibold">
          <UserCheck size={16} />
          All Staff
        </button>

        <button className="flex items-center gap-2 text-gray-600 px-4 py-2 border rounded-full hover:bg-[#e6edf5] hover:text-[#083569] font-semibold">
          <Layers size={16} />
          All Groups
        </button>

      </div>

      {/* Search Section */}
      <p className="text-md text-black font-semibold mb-2">
        Search Classes or Members
      </p>

      <div className="flex items-center border rounded-lg px-3 py-2 w-full w-[400px] border border-gray-200">
        <Search size={16} className="text-gray-400" />

        <input
          type="text"
          placeholder="Search by name, class or roll number..."
          className="ml-2 w-full outline-none text-sm"
        />
      </div>

    </div>
  );
};

export default SelectAudience;


