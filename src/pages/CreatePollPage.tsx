import PageHeader from "../components/poll/PageHeader";
import SelectAudience from "../components/poll/SelectAudience";
import GeneralInformation from "../components/poll/GeneralInformation";
import PollOptions from "../components/poll/PollOptions";
import PollSettings from "../components/poll/PollSettings";
import PollActions from "../components/poll/PollActions";

const CreatePollPage = () => {
    return (
        <div>
            <PageHeader />

            <div className="flex gap-6">

                {/* LEFT FORM */}
                <div className="flex flex-col flex-1">
                    <SelectAudience />
                    <GeneralInformation />
                    <PollOptions />
                </div>
                  {/* Right Column */}
                <div className="flex flex-col gap-4">

                    <PollSettings />


                    <PollActions />

                </div>

            </div>
        </div>
    );
};

export default CreatePollPage;