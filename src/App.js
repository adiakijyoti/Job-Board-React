import JobList from "./components/JobList";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./output.css";
import { useState } from "react";
// ""
function App() {
  // State for jobs list - manage all job data
  const [jobs, setJobs] = useState([
    { id: 1, name: "Email Extractor", status: "running" },
    { id: 2, name: "Data Analyzer", status: "completed" },
    { id: 3, name: "Report Generator", status: "running" },
  ]);
  // State for showing/hiding job list - toggle functionality
  const [showJob, setShowJobs] = useState(true);

  // State for search functionality - filter jobs by name
  const [searchTerm, setSearchTerm] = useState("");

  // State for new job form inputs
  const [newJobName, setNewJobName] = useState("");
  const [newJobStatus, setNewJobStatus] = useState("running");

  // Function to add a new job to the list
  const addJob = () => {
    if (newJobName.trim()) {
      const newJob = {
        id: Date.now(),
        name: newJobName.trim(),
        status: newJobStatus,
      };
      setJobs([...jobs, newJob]);
      setNewJobName("");
    }
  };
  // A function to delete a job by ID
  const deleteJob = (jobId) => {
    setJobs(jobs.filter((job) => job.id !== jobId));
  };
  const toggleJobList = () => {
    setShowJobs(!showJob);
  };
  return (
    <div className="app min-h-screen bg-gray-50">
      <Header />
      {/* <JobList jobs={jobs} /> */}
      {/* <JobList /> */}
      {/* <Footer /> */}
      {/* Main Content Area  */}
      <main className="container max-auto px-4 py-6">
        {/* Control panel */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          {/* add a toggle button  */}
          <div className="mb-4">
            <button
              onClick={toggleJobList}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
            ></button>
            {showJob ? "Hide Jobs" : "Show Jobs"}
          </div>
          {/* Search Bar only show when jobs are visible  */}
          {showJob && (
            <div className="mb-4 ">
              <input
                type="text"
                placeholder="Search jobs by name...."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-2 border  border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}
          {/* add new job form   */}
          <div>
            <input
              className="bg-red-100"
              type="text"
              placeholder="Enter job name..."
              value={newJobName}
              onChange={(e) => setNewJobName(e.target.value)}
            />
            {/*Job status selector*/}
            <select
              class="bg-gray-50 border-blue-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 "
              value={newJobStatus}
              onChange={(e) => setNewJobStatus(e.target.value)}
            >
              <option className="border-blue-300 " value="running">
                Running
              </option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors m-2"
            onClick={addJob}
          >
            Add Job
          </button>
        </div>

        {showJob && (
          <JobList
            jobs={jobs || []}
            onDelete={deleteJob}
            searchTerm={searchTerm || ""}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
