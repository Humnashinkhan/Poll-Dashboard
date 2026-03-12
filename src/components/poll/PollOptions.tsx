import { useState } from "react";
import { Plus, Trash2, ListChecks } from "lucide-react";

const PollOptions = () => {

  const [options, setOptions] = useState([
    "Yes, Definitely",
    "No Keep as is"
  ]);

  const addOption = () => {
    if (options.length < 5) {
      setOptions([...options, ""]);
    }
  };

  const updateOption = (value: string, index: number) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  const deleteOption = (index: number) => {
    if (options.length > 2) {
      const updated = options.filter((_, i) => i !== index);
      setOptions(updated);
    }
  };

  return (
    <div className="max-w-3xl bg-white border border-gray-200 rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">

        <div className="flex items-center gap-2">
          <ListChecks size={20} className="text-[#083569]" />
          <h2 className="text-lg font-semibold text-gray-900">
            Poll Options
          </h2>
        </div>

        <p className="text-xs text-[#94A3B8]">
          Min 2, Max 5 options
        </p>

      </div>

      {/* Options */}
      <div className="space-y-3">

        {options.map((option, index) => (

          <div
            key={index}
            className="flex items-center gap-2"
          >

            <input
              type="text"
              value={option}
              onChange={(e) =>
                updateOption(e.target.value, index)
              }
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
            />
            {options.length > 2 && (
              <button
                onClick={() => deleteOption(index)}
                className="text-gray-400 hover:text-red-500"
              >
                <Trash2 size={18} />
              </button>
            )}

          </div>

        ))}

      </div>
      {options.length < 5 && (
        <button
          onClick={addOption}
          className="flex items-center gap-2 text-sm mt-4 text-[#1E40AF] font-medium"
        >
          <Plus size={16} />
          Add Option
        </button>
      )}

    </div>
  );
};

export default PollOptions;