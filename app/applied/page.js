"use client";
import { useContext } from "react";
import { AppliedJobsContext } from "../../context/AppliedJobsContext";

export default function AppliedPage() {
  const { appliedJobs } = useContext(AppliedJobsContext);

  if (!appliedJobs || appliedJobs.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500 text-lg">
        No applied jobs yet.
      </div>
    );
  }

  const reversedJobs = [...appliedJobs].reverse();

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-indigo-600 text-center">
        Applied Jobs
      </h1>

      {reversedJobs.map((job, index) => (
        <div
          key={index}
          className="border border-gray-200 p-5 mb-4 rounded-xl shadow-sm bg-white hover:shadow-lg transition-all duration-200 hover:scale-[1.01]"
        >
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">{job.title}</h2>
              <p className="text-gray-600">{job.company}</p>
            </div>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
              ✅Applied
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
