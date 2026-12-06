import { useState, type ChangeEvent } from "react";
import MailIcon from "../assets/notehive-icons/mail.svg";
import LockIcon from "../assets/notehive-icons/lock.svg";
import { Link } from "react-router";
import { useSignIn } from "../hooks/useAuth";

export interface FormDataType {
  email: string;
  password: string;
}
function SignIn() {
  const [formData, setFormData] = useState<FormDataType>({
    email: "",
    password: "",
  });
  const { mutate: Login } = useSignIn();
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((data) => ({ ...data, [name]: value }));
  };
  const handleSubmit = () => {
    Login(formData);
  };

  return (
    <div className="min-h-screen max-w-md mx-auto  pt-20 px-2 ">
      <div className="bg-white px-8 py-10 rounded-lg border border-line/40 ">
        <div className="flex items-center gap-1 justify-center mb-3">
          <img src="./notehive_logo.svg" alt="" />
          <h1 className="font-extrabold text-lg">Note Hive</h1>
        </div>

        <div className=" my-4 mt-6 flex flex-col gap-0">
          <h1 className="text-lg font-extrabold leading-tight">
            Create your accout
          </h1>
          <p className="text-xs text-muted">
            Join NoteHive and share your note with your classmates.
          </p>
        </div>
        <div className="space-y-4 mt-2">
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
                type="password"
                value={formData.password}
                onChange={handleChange}
                name="password"
                className=" border-line border-2  focus:outline-none focus:ring-1 focus:ring-primary  placeholder:text-muted rounded-md px-2 pl-7 py-1 "
                placeholder="Enter your password"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-1 items-center mt-5 ">
          <button
            onClick={handleSubmit}
            className="bg-primary gap-1 flex-2  hover:bg-primary-dark w-full py-2 rounded-lg flex items-center justify-center text-white font-bold"
          >
            <div className="flex items-center gap-2">
              <span>Login</span>
            </div>
          </button>
        </div>
        <p className="text-muted text-sm text-center mt-3">
          Don't have an account?{" "}
          <Link to={"sign-up"} className="font-bold text-primary">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignIn;
