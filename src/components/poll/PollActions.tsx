import { useState } from "react";
import PublishSuccessModal from "./PublishSuccessModal";
import { useNavigate } from "react-router-dom";

const PollActions = () => {

    const [openModal, setOpenModal] = useState(false);
    const navigate = useNavigate();


    const handleSaveDraft = () => {
        console.log("Draft saved");
    };

    const handlePublish = () => {
        setOpenModal(true);
    };
    const handleCloseModal = () => {
        setOpenModal(false);
        navigate("/PollResultPage");
    };

    return (
        <>
            <div className="w-[320px] flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                    onClick={handleSaveDraft}
                    className="flex-1 bg-white text-gray-700 py-2.5 text-sm font-medium border-r border-gray-300"
                >
                    Save as Draft
                </button>
                <button
                    onClick={handlePublish}
                    className="flex-1 bg-[#0C4E9C] text-white py-2.5 text-sm font-medium"
                >
                    Publish
                </button>

            </div>

            {/* Success Modal */}
            <PublishSuccessModal
                open={openModal}
                onClose={handleCloseModal}
            />
        </>
    );
};

export default PollActions;