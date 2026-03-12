import { FileText } from "lucide-react";

const GeneralInformation = () => {
  return (
    <div className="max-w-3xl bg-white border border-gray-200 rounded-lg p-6 mb-6">

      <div className="flex items-center gap-2 mb-4">
        <FileText className="text-[#083569]" size={20} />

        <h2 className="text-lg font-semibold text-gray-900">
          General Information
        </h2>
      </div>

      
      <label className="text-sm font-medium text-gray-700">
        Poll Question
      </label>

      <textarea
        placeholder="Enter Title here..."
        className="mt-2 w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        rows={3}
      />

    </div>
  );
};

export default GeneralInformation;