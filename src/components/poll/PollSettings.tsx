import { useState } from "react";

const PollSettings = () => {

  const [anonymous, setAnonymous] = useState(false);
  const [instantPublish, setInstantPublish] = useState(false);

  return (
    <div className="h-[750px] w-[320px] bg-white border border-gray-200 rounded-xl p-6 flex flex-col gap-6">
      <h2 className="text-lg font-semibold text-gray-900">
        Poll Settings
      </h2>

      {/* Anonymous Poll */}
      <div className="flex items-start justify-between">

        <div>
          <p className="text-sm font-medium text-gray-900">
            Anonymous Poll
          </p>

          <p className="text-xs text-gray-500">
            Hide voter identities
          </p>
        </div>

        <button
          onClick={() => setAnonymous(!anonymous)}
          className={`w-10 h-5 flex items-center rounded-full p-1 transition
          ${anonymous ? "bg-[#083569]" : "bg-gray-300"}`}
        >
          <div
            className={`bg-white w-4 h-4 rounded-full shadow-md transform transition
            ${anonymous ? "translate-x-5" : ""}`}
          />
        </button>

      </div>

      {/* Instant Publish */}
      <div className="flex items-start justify-between">

        <p className="text-sm font-medium text-gray-900">
          Instant Publish
        </p>

        <button
          onClick={() => setInstantPublish(!instantPublish)}
          className={`w-10 h-5 flex items-center rounded-full p-1 transition
          ${instantPublish ? "bg-[#083569]" : "bg-gray-300"}`}
        >
          <div
            className={`bg-white w-4 h-4 rounded-full shadow-md transform transition
            ${instantPublish ? "translate-x-5" : ""}`}
          />
        </button>

      </div>

      {/* End Date */}
      <div className="flex flex-col gap-2">

        <label className="text-sm font-medium text-gray-900">
          End Date
        </label>

        <input
          type="date"
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
        />

      </div>

    </div>
  );
};

export default PollSettings;