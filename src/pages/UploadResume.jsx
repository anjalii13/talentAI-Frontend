import { useState } from "react";
import {
  useNavigate,
  useParams
} from "react-router-dom";

import { uploadResume }
  from "../../api/resumeApi";

import { toast }
  from "react-toastify";

function UploadResume() {

  const { profileId } =
    useParams();

  const navigate =
    useNavigate();

  const [file, setFile] =
    useState(null);

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      if (!file) {
        return toast.error(
          "Select a PDF"
        );
      }

      try {

        const formData =
          new FormData();

        formData.append(
          "resume",
          file
        );

        await uploadResume(
          profileId,
          formData
        );

        toast.success(
          "Resume uploaded"
        );

        navigate(
          `/manage-profile/${profileId}`
        );

      } catch (error) {

        toast.error(
          error.response?.data?.message
        );

      }

    };

  return (
    <div className="container py-5">

      <div
        className="card shadow-sm border-0 mx-auto"
        style={{
          maxWidth: "600px"
        }}
      >

        <div className="card-body p-4">

          <h3 className="mb-4">
            Upload Resume
          </h3>

          <form
            onSubmit={handleSubmit}
          >

            <input
              type="file"
              accept=".pdf"
              className="form-control mb-4"
              onChange={(e) =>
                setFile(
                  e.target.files[0]
                )
              }
            />

            <button className="btn btn-primary">
              Upload
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default UploadResume;