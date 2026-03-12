import { CheckCircle } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

const PublishSuccessModal = ({ open, onClose }: Props) => {

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-50">

      <div className="bg-[#F0FDF4] rounded-xl p-8 w-[380px] text-center shadow-lg">

        <CheckCircle size={48} className="text-green-600 mx-auto mb-4" />

        <h2 className="text-lg font-semibold text-gray-900 mb-2">
          Poll Published Successfully!
        </h2>

        <p className="text-sm text-gray-700">
          Student Feedback on Canteen Quality is now live
        </p>

        <button
          onClick={onClose}
          className="mt-6 bg-[#0C4E9C] text-white px-4 py-2 rounded-lg"
        >
          Close
        </button>

      </div>

    </div>
  );
};

export default PublishSuccessModal;