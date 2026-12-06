import type { FormDataType } from "../pages/SignUp";
import UserIcon from "../assets/notehive-icons/user.svg";
import MailIcon from "../assets/notehive-icons/mail.svg";
import LockIcon from "../assets/notehive-icons/lock.svg";
export default function AccountInformation({
  formData,
  handleChange,
}: {
  formData: FormDataType;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <>
      <div className=" my-4 mt-6 flex flex-col gap-0">
        <h1 className="text-lg font-extrabold leading-tight">
          Create your accout
        </h1>
        <p className="text-xs text-muted">
          Join NoteHive and share your note with your classmates.
        </p>
      </div>
      <div className="space-y-4 mt-2">
        <div className=" relative">
          <div className="flex flex-col space-y-1">
            <label className="text-xs font-bold">Full name</label>
            <img src={UserIcon} className="size-4 absolute top-6.5 left-2 " />
            <input
              type="text"
              value={formData.name}
              onChange={handleChange}
              name="name"
              className=" border-line border-2  focus:outline-none focus:ring-1 focus:ring-primary  placeholder:text-muted rounded-md px-2 pl-7 py-1 "
              placeholder="Enter your full name"
            />
          </div>
        </div>
        <div className="relative ">
          <div className="flex flex-col space-y-1">
            <label className="text-xs font-bold">Email</label>
            <img src={MailIcon} className="size-4 absolute top-8 left-2" />
            <input
              type="text"
              value={formData.email}
              onChange={handleChange}
              name="email"
              className=" border-line border-2  focus:outline-none focus:ring-1 focus:ring-primary  placeholder:text-muted rounded-md px-2 pl-7 py-1.5"
              placeholder="you@example.com"
            />
          </div>
        </div>
        <div className="relative">
          <div className="flex flex-col space-y-1">
            <label className="text-xs font-bold" htmlFor="username">
              Password
            </label>
            <img src={LockIcon} className="size-4 absolute top-7 left-2" />
            <input
              type="text"
              value={formData.password}
              onChange={handleChange}
              name="password"
              className=" border-line border-2  focus:outline-none focus:ring-1 focus:ring-primary  placeholder:text-muted rounded-md px-2 pl-7 py-1 "
              placeholder="Enter your full name"
            />
          </div>
        </div>
      </div>
    </>
  );
}
