import type { FormDataType } from "../pages/SignUp";
import UniversityIcon from "../assets/notehive-icons/university.svg";
import CalendarIcon from "../assets/notehive-icons/calendar.svg";
import FacultyIcon from "../assets/notehive-icons/graduation-cap.svg";
function AcamedicInformation({
  formData,
  handleChange,
}: {
  formData: FormDataType;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
}) {
  return (
    <>
      <div className=" my-4 mt-6 flex flex-col gap-0">
        <h1 className="text-lg font-extrabold leading-tight">
          Academic Information
        </h1>
        <p className="text-xs text-muted">
          Tell us about your university and study details.
        </p>
      </div>
      <div className="space-y-4 mt-2">
        <div className="relative">
          <div className="flex flex-col space-y-1">
            <label className="text-xs font-bold" htmlFor="university">
              University
            </label>
            <img
              src={UniversityIcon}
              className="size-4 absolute top-7 left-2"
            />
            <input
              type="text"
              value={formData.university}
              onChange={handleChange}
              name="university"
              className=" border-line border-2  focus:outline-none focus:ring-1 focus:ring-primary  placeholder:text-muted rounded-md px-2 pl-7 py-1 "
              placeholder="Enter university"
            />
          </div>
        </div>

        <div className="relative">
          <div className="flex flex-col space-y-1">
            <label className="text-xs font-bold" htmlFor="username">
              Faculty
            </label>
            <img src={FacultyIcon} className="size-4 absolute top-7 left-2" />
            <input
              type="text"
              value={formData.faculty}
              onChange={handleChange}
              name="faculty"
              className=" border-line border-2  focus:outline-none focus:ring-1 focus:ring-primary  placeholder:text-muted rounded-md px-2 pl-7 py-1 "
              placeholder="Enter faculty"
            />
          </div>
        </div>
        <div className="flex flex-col space-y-1">
          <div className="flex justify-between items-center gap-6">
            <div className="w-full relative">
              <label className="text-xs font-bold" htmlFor="year">
                Year
              </label>
              <img
                src={CalendarIcon}
                className="absolute left-2 top-7.5 size-4"
              />
              <select
                name="year"
                id="year"
                value={formData.year}
                onChange={handleChange}
                className=" border-line border-2 w-full focus:outline-none focus:ring-1 focus:ring-primary  placeholder:text-muted rounded-md px-2 pl-7 py-1"
              >
                <option value="">Select Year</option>
                <option value="1">First Year</option>
                <option value="2">Second Year</option>
                <option value="3">Third Year</option>
                <option value="4">Fourth Year</option>
                <option value="5">Final Year</option>
              </select>
            </div>
            <div className="w-full relative">
              <label className="text-xs font-bold" htmlFor="semester">
                Semester
              </label>
              <img
                src={CalendarIcon}
                className="absolute left-2 top-7.5 size-4"
              />
              <select
                name="semester"
                id="semester"
                className=" border-line border-2 w-full focus:outline-none focus:ring-1 focus:ring-primary  placeholder:text-muted rounded-md px-2 pl-7 py-1 "
              >
                <option value="">Select Semester</option>
                <option value="Semester1">Semester 1</option>
                <option value="Semester2">Semester 2</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AcamedicInformation;
