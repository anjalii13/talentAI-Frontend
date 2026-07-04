import { useEffect, useState } from "react";
import {
  useLocation,
  useNavigate
} from "react-router-dom";
import "../index.css"
import {
  searchProfiles
} from "../../api/profileApi";

function Search() {

  const location = useLocation();
  const navigate = useNavigate();

  const [profiles, setProfiles] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const params =
    new URLSearchParams(
      location.search
    );

  const keyword =
    params.get("q") || "";

  useEffect(() => {
    fetchProfiles();
  }, [keyword]);

  const fetchProfiles =
  async () => {

    try {

      setLoading(true);

      const res =
        await searchProfiles(
          keyword
        );

      setProfiles(
        res.data.profiles
      );

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  return (
    <div
      className="container"
      style={{
        maxWidth: "900px",
        marginTop: "30px"
      }}
    >

      <h3 className="mb-4">
        Search Results
      </h3>

      {loading && (
        <p>Loading...</p>
      )}

      {!loading &&
        profiles.length === 0 && (
          <p>
            No profiles found
          </p>
        )}

      {!loading &&
        profiles.map(
          (profile) => (

            <div
              key={profile.id}
              className="search-result"
              onClick={() =>
                navigate(
                  `/profile/${profile.id}`
                )
              }
            >

              <h5>
                {
                  profile.User
                    ?.name
                }
              </h5>

              <p className="mb-1 text-muted">
                {profile.title}
              </p>

              <small>
                {
                  profile.location
                }
              </small>

            </div>

          )
        )}

    </div>
  );
}

export default Search;