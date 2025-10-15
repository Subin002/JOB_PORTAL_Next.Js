"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function Home() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    setJobs(storedJobs);
  }, []);

  return (
    <div>
      <div className="w-full h-32 bg-blue-100 clip-path-top flex flex-col justify-center items-center text-center p-4 mb-8">
        <h1 className="text-3xl font-bold text-indigo-700 mb-2">
          Find Your Dream Job Today
        </h1>
        <p className="text-indigo-900 text-sm max-w-xl">
          Explore thousands of job opportunities from top companies. Whether you are
          starting your career or looking for growth, your next opportunity awaits!
        </p>
      </div>

      <div className="p-8">
        {jobs.length === 0 ? (
          <p className="text-gray-600">No jobs posted yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...jobs].reverse().map((job, index) => (
              <Link
                key={index}
                href={`/jobs/${jobs.length - 1 - index}`} 
className="block border border-gray-200 p-4 rounded-lg shadow transition-all duration-200 bg-white hover:shadow-xl hover:scale-[1.0001]"
              >
                <h2 className="text-xl font-bold text-indigo-600">{job.title}</h2>
                <p className="text-gray-700 font-medium">{job.company}</p>
                <p className="text-gray-500">{job.location}</p>
                <p className="mt-2 text-gray-600">
                  {job.description?.length > 50
                    ? job.description.slice(0, 50) + "..."
                    : job.description}
                </p>
                <p className="text-sm text-green-600 font-semibold mt-2">
                  Salary: {job.salary}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
      <Footer/>
    </div>
  );
}
