import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createSkill } from "../../api/skillApi";
import { getSkillSuggestions } from "../../api/aiApi";
import { toast } from "react-toastify";

function AddSkill() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    fetchSuggestions();
  }, []);

  const fetchSuggestions = async () => {
    try {
      setLoadingAI(true);
      const res = await getSkillSuggestions();
      setSuggestions(res.data.suggestions || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingAI(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createSkill({ name });
      toast.success("Skill added successfully");
      navigate("/my-profiles");
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <div className="container py-5">
      <div className="card mx-auto p-4" style={{ maxWidth: "600px" }}>
        <h3>Add Skill</h3>

        {/* INPUT */}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Type or choose AI suggestion..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <button className="btn btn-primary w-100">
            Save Skill
          </button>
        </form>

        {/* AI SUGGESTIONS */}
        <div className="mt-4">
          <h6 className="text-muted">AI Suggestions</h6>

          {loadingAI ? (
            <p>Loading suggestions...</p>
          ) : (
            <div className="d-flex flex-wrap gap-2">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setName(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AddSkill;