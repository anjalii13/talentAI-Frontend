import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProject } from "../../api/projectApi";
import { toast } from "react-toastify";

function AddProject() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    techStack: "",
    githubLink: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createProject(formData);

      toast.success("Project added");

      navigate("/my-profiles");
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <div className="container py-5">
      <div className="card mx-auto p-4" style={{ maxWidth: "700px" }}>
        <h3>Add Project</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            className="form-control mb-3"
            placeholder="Project Name"
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            className="form-control mb-3"
            placeholder="Description"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="techStack"
            className="form-control mb-3"
            placeholder="React Node MySQL"
            onChange={handleChange}
          />

          <input
            type="text"
            name="githubLink"
            className="form-control mb-3"
            placeholder="GitHub Link"
            onChange={handleChange}
          />

          <button className="btn btn-primary">Save Project</button>
        </form>
      </div>
    </div>
  );
}

export default AddProject;