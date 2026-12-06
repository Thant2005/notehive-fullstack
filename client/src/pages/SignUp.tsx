import { useState, type ChangeEvent } from "react";
import AccountInformation from "../components/AccountInformation";
import ProgressBar from "../components/ProgressBar";
import AcamedicInformation from "../components/AcamedicInformation";
import { Link } from "react-router";
import { MoveRight } from "lucide-react";
import AccountReview from "../components/AccountReview";
import { useSignUp } from "../hooks/useAuth";

export interface FormDataType {
  name: string;
  email: string;
  password: string;
  university: string;
  year: string;
  faculty: string;
}
function SignUp() {
  const [currentStep, setCurrentStep] = useState(1);
  const { mutate: register } = useSignUp();
  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    email: "",
    password: "",
    university: "",
    year: "",
    faculty: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };
  const handleNext = () => {
    setCurrentStep((step) => Math.min(3, step + 1));
  };
  const handleSubmit = () => {
    console.log(formData);
    register(formData);
  };
  const handlePrimaryAction = () => {
    if (currentStep === 3) {
      handleSubmit();
    } else {
      handleNext();
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto  pt-20 px-2 ">
      <div className="bg-white px-8 py-10 rounded-lg border border-line/40 ">
        <div className="flex items-center gap-1 justify-center mb-3">
          <img src="./notehive_logo.svg" alt="" />
          <h1 className="font-extrabold text-lg">Note Hive</h1>
        </div>
        {/* Progress Bar */}
        <ProgressBar currentStep={currentStep} />

        {currentStep === 1 && (
          <AccountInformation formData={formData} handleChange={handleChange} />
        )}
        {currentStep === 2 && (
          <AcamedicInformation
            formData={formData}
            handleChange={handleChange}
          />
        )}
        {currentStep === 3 && <AccountReview formData={formData} />}
        <div className="flex gap-1 items-center mt-5 ">
          <button
            onClick={() => setCurrentStep((step) => Math.max(1, step - 1))}
            disabled={currentStep === 1}
            className="text-white disabled:opacity-40 text-sm font-bold flex-1 rounded-lg bg-muted py-2"
          >
            Back
          </button>
          <button
            onClick={handlePrimaryAction}
            className="bg-primary gap-1 flex-2  hover:bg-primary-dark w-full py-2 rounded-lg flex items-center justify-center text-white font-bold"
          >
            {currentStep === 3 ? (
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  color="white"
                  className="size-5.5"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="9"
                    cy="7.5"
                    r="3.5"
                    stroke="currentColor"
                    stroke-width="2"
                  />
                  <path
                    d="M2.5 20c.5-3.2 2.8-5 6.5-5 2.1 0 3.7.6 4.8 1.7M19 9v8m-4-4h8"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span>Create Account</span>
              </div>
            ) : (
              <>
                <span className="text-sm">Continue</span>
                <MoveRight size={20} className="font-extrabold" />
              </>
            )}
          </button>
        </div>
        <p className="text-muted text-sm text-center mt-3">
          Already have an account?{" "}
          <Link to={"sign-in"} className="font-bold text-primary">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
