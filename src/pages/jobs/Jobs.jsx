import { useEffect, useState } from "react";
import { searchJobs } from "../../../api/jobApi";
import { FaBookmark } from "react-icons/fa";

import { saveJob } from "../../../api/savedJobApi";

import { toast } from "react-toastify";
function Jobs() {

  const [keyword, setKeyword] =
    useState("Developer");

  const [jobs, setJobs] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs =
    async (searchKeyword = keyword) => {

      try {

        setLoading(true);

        const res =
          await searchJobs(
            searchKeyword
          );

        setJobs(
          res.data.jobs || []
        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

  const handleSearch = (
    e
  ) => {

    e.preventDefault();

    fetchJobs(keyword);

  };
const handleSaveJob =
  async (job) => {

    try {

      await saveJob({
        jobId: job.id,
        title: job.title,
        company: job.company,
        location: job.location,
        applyLink: job.redirectUrl
      });

      toast.success(
        "Job saved"
      );

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Failed to save job"
      );

    }

  };
  return (
    <div className="container py-4">

      {/* Header */}

      <div className="mb-4">

        <h2 className="fw-bold">
          💼 Jobs
        </h2>

        <p className="text-muted">
          Search and apply for jobs
        </p>

      </div>

      {/* Search */}

      <form
        onSubmit={handleSearch}
        className="mb-4"
      >

        <div className="input-group">

          <input
            type="text"
            className="form-control"
            placeholder="React Developer, Node.js, Java..."
            value={keyword}
            onChange={(e) =>
              setKeyword(
                e.target.value
              )
            }
          />

          <button
            className="btn btn-primary"
            type="submit"
          >
            Search
          </button>

        </div>

      </form>

      {/* Loading */}

      {loading && (
        <div className="text-center py-5">
          Loading jobs...
        </div>
      )}

      {/* No Jobs */}

      {!loading &&
        jobs.length === 0 && (
          <div className="card p-4 text-center">
            No jobs found
          </div>
        )}

      {/* Jobs List */}

      {!loading &&
        jobs.map(job => (

          <div
            key={job.id}
            className="card shadow-sm border-0 mb-3"
          >

            <div className="card-body">

              <div className="d-flex justify-content-between align-items-start">

                <div>

                  <h5 className="fw-bold">
                    {job.title}
                  </h5>

                  <p className="mb-1 text-muted">
                    {job.company}
                  </p>

                  <p className="mb-2">
                    📍 {job.location}
                  </p>

                  {(job.salaryMin ||
                    job.salaryMax) && (

                    <p className="mb-2">

                      💰 ₹
                      {job.salaryMin?.toLocaleString()}

                      {" - "}

                      ₹
                      {job.salaryMax?.toLocaleString()}

                    </p>

                  )}

                  <p
                    className="text-muted"
                    style={{
                      maxHeight: "90px",
                      overflow: "hidden"
                    }}
                  >
                    {
                      job.description
                    }
                  </p>

                </div>

                <div className="d-flex gap-2">

  <button
    className="btn btn-outline-warning"
    onClick={() =>
      handleSaveJob(job)
    }
  >
    <FaBookmark />
  </button>

  <a
    href={job.redirectUrl}
    target="_blank"
    rel="noreferrer"
    className="btn btn-success"
  >
    Apply
  </a>

</div>

              </div>

            </div>

          </div>

        ))}

    </div>
  );
}

export default Jobs;