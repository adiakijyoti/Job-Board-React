import React from "react";
import JobItem from "./JobItem";

const JobList = ({ jobs = [], onDelete, searchTerm = "" }) => {
  const filteredJobs = jobs.filter(
    (job) =>
      job &&
      job.name &&
      job.name.toLowerCase().includes(searchTerm.toLocaleLowerCase())
  );
  return (
    <div className="job-list max-w-4xl mx-auto p-4">
      <h2 className="text-xl font-bold mb-4 text-center">
        Current Jobs ({filteredJobs.length})
      </h2>
      {/* Map through jobs and render JobItem components */}
      {filteredJobs.length > 0 ? (
        filteredJobs.map((job) => (
          <JobItem key={job.id} job={job} onDelete={onDelete} />
        ))
      ) : (
        <p className="text-gray-500 text-center py-8">No Job Found</p>
      )}
    </div>
  );
};

export default JobList;
