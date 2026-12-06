import { Check } from "lucide-react";

export default function ProgressBar({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex justify-around items-center">
      <div className="w-7 h-7 flex items-center justify-center text-white text-xs bg-primary rounded-full">
        {currentStep === 1 ? (
          "1"
        ) : currentStep > 1 ? (
          <Check size={14} strokeWidth={3} />
        ) : (
          ""
        )}
      </div>
      <div className="flex-1 h-px bg-muted mx-2"></div>
      <div
        className={`w-7 h-7 flex items-center justify-center  text-xs ${currentStep < 2 ? "bg-gray-200 text-ink" : "bg-primary text-white"} rounded-full`}
      >
        {currentStep > 2 ? <Check size={14} strokeWidth={3} /> : "2"}
      </div>
      <div className="flex-1 h-px bg-muted mx-2"></div>
      <div
        className={`w-7 h-7 flex items-center justify-center  ${currentStep < 3 ? "bg-gray-200 text-ink" : "bg-primary text-white"} text-xs  rounded-full`}
      >
        {currentStep > 3 ? <Check size={14} strokeWidth={3} /> : "3"}
      </div>
    </div>
  );
}
