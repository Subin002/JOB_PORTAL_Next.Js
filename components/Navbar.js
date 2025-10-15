"use client";
import Link from "next/link";
import { useContext } from "react";
import { AppliedJobsContext } from "../context/AppliedJobsContext";

export default function Navbar() {
  const { appliedJobs } = useContext(AppliedJobsContext);

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-indigo-600">JobPortal</h1>
      <div className="space-x-6 font-medium flex items-center">
        <Link href="/" className="hover:text-indigo-600 transition">Home</Link>
        <Link href="/post-job" className="hover:text-indigo-600 transition">Post-Job</Link>
        <Link href="/about" className="hover:text-indigo-600 transition">About</Link>
        <Link href="/applied" className="hover:text-indigo-600 transition">
          Applied ({appliedJobs.length})
        </Link>

        <Link href="/profile" className="ml-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-7 h-7 text-gray-600 hover:text-indigo-600 transition"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5.121 17.804A10.007 10.007 0 0112 15c2.28 0 4.374.76 6.001 2.04M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </Link>
      </div>
    </nav>
  );
}
