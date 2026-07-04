import {useEffect,useState} from "react";

import {getSavedJobs,deleteSavedJob} from "../../../api/savedJobApi";

import {FaTrash} from "react-icons/fa";

import {toast} from "react-toastify";

function SavedJobs() {

  const [jobs, setJobs] =
    useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs =
    async () => {

      try {

        const res =
          await getSavedJobs();

        setJobs(
          res.data.jobs
        );

      } catch (error) {

        console.log(error);

      }

    };

  const handleDelete =
    async (id) => {

      try {

        await deleteSavedJob(id);

        toast.success(
          "Removed"
        );

        fetchJobs();

      } catch (error) {

        toast.error(
          "Failed"
        );

      }

    };

  return (
    <div className="container py-4">

      <h2 className="fw-bold mb-4">
        🔖 Saved Jobs
      </h2>

      {jobs.length === 0 ? (

        <div className="card p-5 text-center">

          No saved jobs yet

        </div>

      ) : (

        jobs.map(job => (

          <div
            key={job.id}
            className="card shadow-sm border-0 mb-3"
          >

            <div className="card-body">

              <div className="d-flex justify-content-between">

                <div>

                  <h5>
                    {job.title}
                  </h5>

                  <p className="text-muted mb-1">
                    {job.company}
                  </p>

                  <p>
                    📍 {job.location}
                  </p>

                </div>

                <div className="d-flex gap-1 align-items-center">

  <a
    href={job.applyLink}
    target="_blank"
    rel="noreferrer"
    className="btn btn-success btn-sm px-2 py-1 me-3"
  >
    Apply
  </a>

  <button
    className="btn btn-outline-danger btn-sm px-2 py-1"
    onClick={() => handleDelete(job.id)}
  >
    <FaTrash
  size={16}
  color="red"
  style={{ cursor: "pointer" }}
  onClick={() => handleDelete(job.id)}
/>
  </button>

</div>

              </div>

            </div>

          </div>

        ))

      )}

    </div>
  );
}

export default SavedJobs;