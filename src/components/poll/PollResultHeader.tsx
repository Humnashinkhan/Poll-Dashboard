import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PollResultHeader = () => {

  const navigate = useNavigate();

  return (
    <div className="mb-6">

      {/* Row */}
      <div className="flex items-center gap-3">

        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-md hover:bg-gray-100"
        >
          <ArrowLeft size={20} className="text-gray-700" />
        </button>

        <h1 className="text-2xl font-semibold text-gray-900">
          Poll Results
        </h1>

      </div>
      <p className="text-sm text-gray-500 mt-1 ml-11">
        Published on Oct 24, 2023 • Ends in 2 days
      </p>

    </div>
  );
};

export default PollResultHeader;