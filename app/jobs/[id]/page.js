"use client";
import { useEffect, useState, useContext } from "react";
import { useParams } from "next/navigation";
import { AppliedJobsContext } from "../../../context/AppliedJobsContext";

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  const { appliedJobs, addJob } = useContext(AppliedJobsContext);
  const [applied, setApplied] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    const selectedJob = jobs[id]; 
    setJob(selectedJob);

    if (selectedJob && appliedJobs.some((j) => j.id === selectedJob.id)) {
      setApplied(true);
    }
  }, [id, appliedJobs]);

  if (!job) return <p className="p-8">Job not found.</p>;

  const handleApply = () => {
    addJob(job);
    setApplied(true);
    setShowAlert(true);

    setTimeout(() => setShowAlert(false), 2500);
  };

  return (
    <div className="p-8 min-h-screen max-w-4xl mx-auto relative">
      <h1 className="text-4xl font-bold text-indigo-600 mb-2">{job.title}</h1>
      <p className="text-gray-700 text-lg font-medium mb-1">{job.company}</p>
      <p className="text-gray-500 mb-4">{job.location}</p>
      <p className="text-gray-800 font-semibold mb-4">Salary: {job.salary}</p>
      <h2 className="text-2xl font-bold text-indigo-600 mb-2">Job Description</h2>
      <p className="text-gray-700 whitespace-pre-line">{job.description}</p>

      <div className="text-center mt-8">
        <button
          onClick={handleApply}
          disabled={applied}
          className={`px-6 py-3 rounded-lg transition ${
            applied
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700 text-white"
          }`}
        >
          {applied ? "Applied ✅" : "Apply Now"}
        </button>
      </div>

      {showAlert && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 translate-x-10 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-[9999] opacity-0 animate-fade-in">
          Successfully applied to <b>{job.title}</b>!
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          0% {
            opacity: 0;
            transform: translateY(-10px) translateX(-50%);
          }
          100% {
            opacity: 1;
            transform: translateY(0) translateX(-50%);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s forwards;
        }
      `}</style>
    </div>
  );
}
