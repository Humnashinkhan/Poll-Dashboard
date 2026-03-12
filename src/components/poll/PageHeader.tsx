import { ArrowLeft } from "lucide-react";

const PageHeader = () => {
  return (
    <div className="mb-6">

      {/* Row */}
      <div className="flex items-center gap-3">

        <button className="p-2 rounded-md hover:bg-gray-100">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>

        <h1 className="text-2xl font-bold text-black">
          Create Poll
        </h1>

      </div>
      <p className="text-sm text-[#64748B] mt-1 ml-11">
        Gather instant feedback from your school community.
      </p>

    </div>
  );
};

export default PageHeader;