import Link from "next/link";

export default function JobCard({ job }) {
  if (!job) return null; 

  return (
    <Link href={`/jobs/${job.id}`}>
      <div className="border p-4 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
        <h2 className="text-xl font-bold text-indigo-600">{job.title}</h2>
        <p className="text-gray-700 font-medium">{job.company}</p>
        <p className="text-gray-500">{job.location}</p>
        <p className="mt-2 text-gray-600">
          {job.description ? job.description.slice(0, 50) + "..." : ""}
        </p>
      </div>
    </Link>
  );
}
