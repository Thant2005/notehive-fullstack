import type { FormDataType } from "../pages/SignUp";

function AccountReview({ formData }: { formData: FormDataType }) {
  return (
    <>
      <div className=" my-4 mt-6 flex flex-col gap-0">
        <h1 className="text-lg font-extrabold leading-tight">
          Review & Create Account
        </h1>
        <p className="text-xs text-muted">
          Please review your information before creating your account.
        </p>
      </div>
      <div className="flex flex-col gap-4">
        <div className="bg-primary-soft/97 rounded-lg p-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <svg
                className="size-4 bg-line w-6 p-1 h-6 rounded-full"
                xmlns="http://www.w3.org/2000/svg"
                color="#5046eb"
                width="25"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="8"
                  r="3.5"
                  stroke="currentColor"
                  stroke-width="2"
                />
                <path
                  d="M4.5 20c.6-3.4 3.2-5.2 7.5-5.2s6.9 1.8 7.5 5.2"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span className="text-xs font-bold">Account Information</span>
            </div>
            <div className="text-xs font-bold text-primary cursor-pointer">
              Edit
            </div>
          </div>
          <div className="mt-2 flex flex-col space-y-1.5">
            <div className="grid grid-cols-2 items-center">
              <span className="text-xs text-muted">Full name</span>
              <span className="text-xs ">{formData.name}</span>
            </div>
            <div className="grid grid-cols-2">
              <span className="text-xs text-muted">Email</span>
              <span className="text-xs">{formData.email}</span>
            </div>
            <div className="grid grid-cols-2">
              <span className="text-xs text-muted">Password</span>
              <span className="">************</span>
            </div>
          </div>
        </div>
        <div></div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="bg-primary-soft/97 rounded-lg p-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4 bg-line w-6 p-1 h-6 rounded-full"
                color="#5046eb"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linejoin="round"
                />
                <path
                  d="M6 11v5.2c3.7 2.8 8.3 2.8 12 0V11M21.5 9v6"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <circle cx="21.5" cy="16.5" r="1" fill="currentColor" />
              </svg>
              <span className="text-xs font-bold">Academic Information</span>
            </div>
            <div className="text-xs font-bold text-primary cursor-pointer">
              Edit
            </div>
          </div>
          <div className="mt-2 flex flex-col space-y-1.5">
            <div className="grid grid-cols-2 items-center">
              <span className="text-xs text-muted">University</span>
              <span className="text-xs ">{formData.university}</span>
            </div>
            <div className="grid grid-cols-2">
              <span className="text-xs text-muted">Faculty</span>
              <span className="text-xs">{formData.faculty}</span>
            </div>
            <div className="grid grid-cols-2">
              <span className="text-xs text-muted">Year</span>
              <span className="text-xs">
                {formData.year === "1"
                  ? "First Year"
                  : formData.year === "2"
                    ? "Second Year"
                    : formData.year === "3"
                      ? "Third Year"
                      : formData.year === "4"
                        ? "Fourth Year"
                        : formData.year === "5"
                          ? "Final Year"
                          : ""}
              </span>
            </div>
            <div className="grid grid-cols-2">
              <span className="text-xs text-muted">Semester</span>
              <span className="text-xs">2nd Semester</span>
            </div>
          </div>
        </div>
        <div></div>
      </div>
    </>
  );
}

export default AccountReview;
