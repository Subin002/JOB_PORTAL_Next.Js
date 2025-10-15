"use client";
import { createContext, useState, useEffect } from "react";

export const AppliedJobsContext = createContext();

export const AppliedJobsProvider = ({ children }) => {
  const [appliedJobs, setAppliedJobs] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("appliedJobs")) || [];
    setAppliedJobs(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));
  }, [appliedJobs]);

  const addJob = (job) => {
    if (!appliedJobs.some((j) => j.id === job.id)) {
      setAppliedJobs([...appliedJobs, job]);
    }
  };

  return (
    <AppliedJobsContext.Provider value={{ appliedJobs, addJob }}>
      {children}
    </AppliedJobsContext.Provider>
  );
};
