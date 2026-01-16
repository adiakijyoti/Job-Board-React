import React from "react";

const JobItem = ({ job, onDelete }) => {
  // Implement conditional rendering based on job status
  if (!job) return null;

  const statusColor =
    job.status === "completed"
      ? "bg-green-100 border-green-400"
      : "bg-yellow-100 border-yellow-400";
  const statusText =
    job.status === "completed" ? "text-green-800" : "text-yellow-800";

  return (
    <div
      className={`job-item p-4 m-2 border-2 rounded-lg ${statusColor} flex justify-between item-center`}
    >
      <div>
        <h3 className="font-semibold text-lg">{job.name || "Unamed Job"}</h3>
        <p className={`capitalize font-medium ${statusText}`}>
          Status: {job.status || "unknown"}{" "}
        </p>
      </div>
      <button
        onClick={() => onDelete(job.id)}
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors"
      >
        Delete
      </button>
    </div>
  );
};

export default JobItem;
