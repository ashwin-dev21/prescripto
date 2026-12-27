import { useContext } from "react";
import { AdminContext } from "../context/AdminContext";

const DoctorCard = ({ doctor }) => {
  const { changeAvailability } = useContext(AdminContext);

  return (
    <div className="group w-full max-w-60 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:border-indigo-200 hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Image Container with Floating Status Badge */}
      <div className="relative bg-slate-50 group-hover:bg-indigo-50/60 transition-colors duration-300 overflow-hidden aspect-4/3">
        <img
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          src={doctor.image}
          alt={doctor.name}
        />

        {/* Dynamic Status Pill */}
        <span
          className={`absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-md shadow-sm ${
            doctor.available
              ? "bg-emerald-50/90 text-emerald-700 border border-emerald-200/60"
              : "bg-slate-100/90 text-slate-600 border border-slate-200/60"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              doctor.available ? "bg-emerald-500 animate-pulse" : "bg-slate-400"
            }`}
          />
          {doctor.available ? "Available" : "Unavailable"}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-4">
        <div>
          <h3 className="text-slate-800 text-base font-semibold leading-snug truncate">
            {doctor.name}
          </h3>
          <p className="text-slate-500 text-sm mt-0.5 truncate">
            {doctor.speciality}
          </p>
        </div>

        {/* Modern Toggle Switch */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <span className="text-xs font-medium text-slate-500">
            Availability
          </span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={doctor.available}
              onChange={() => changeAvailability(doctor._id)}
            />
            <div className="w-9 h-5 bg-slate-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-indigo-300 peer-checked:bg-emerald-500 transition-colors duration-200 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:shadow-sm after:transition-transform after:duration-200 peer-checked:after:translate-x-4" />
          </label>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;