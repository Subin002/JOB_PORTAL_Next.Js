"use client";
import { useState, useEffect } from "react";

export default function PostJob() {
  const [jobs, setJobs] = useState([]);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    setJobs(storedJobs);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newJob = {
      id: Date.now(),
      title,
      company,
      location,
      salary,
      description,
    };
    const updatedJobs = [...jobs, newJob];
    setJobs(updatedJobs);
    localStorage.setItem("jobs", JSON.stringify(updatedJobs));
    setTitle(""); setCompany(""); setLocation(""); setSalary(""); setDescription("");
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this job?")) {
      const filteredJobs = jobs.filter(job => job.id !== id);
      setJobs(filteredJobs);
      localStorage.setItem("jobs", JSON.stringify(filteredJobs));
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto"> 
      <h1 className="text-3xl font-bold mb-6 text-indigo-600">Post a Job</h1>
      <form onSubmit={handleSubmit} className="space-y-4 mb-10">
        <input type="text" placeholder="Job Title" value={title} onChange={e => setTitle(e.target.value)} required className="w-full border p-2 rounded"/>
        <input type="text" placeholder="Company Name" value={company} onChange={e => setCompany(e.target.value)} required className="w-full border p-2 rounded"/>
        <input type="text" placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} required className="w-full border p-2 rounded"/>
        <input type="text" placeholder="Salary" value={salary} onChange={e => setSalary(e.target.value)} required className="w-full border p-2 rounded"/>
        <textarea placeholder="Job Description" value={description} onChange={e => setDescription(e.target.value)} required className="w-full border p-2 rounded h-32"/>
        <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition">Post Job</button>
      </form>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
        {jobs.map(job => (
          <div key={job.id} className="border rounded-lg p-5 shadow-md flex flex-col justify-between bg-white h-full w-full">
            <div>
              <h2 className="text-lg font-bold">{job.title}</h2>
              <p className="text-gray-700">{job.company}</p>
              <p className="text-sm text-gray-500">{job.location}</p>
              <p className="text-sm text-gray-500">Salary: {job.salary}</p>
            </div>
            <button
              onClick={() => handleDelete(job.id)}
              className="mt-4 bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600 transition self-start"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
