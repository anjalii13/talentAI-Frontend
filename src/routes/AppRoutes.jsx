import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import MainLayout from "../layouts/MainLayout";

import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Home from "../pages/Home";
import Search from "../pages/Search";
import ProfileDetails from "../pages/ProfileDetails";
// import Profile from "../pages/Profile";
// import AIChat from "../pages/AIChat";
import MyProfiles from "../pages/MyProfiles";
import AddSkill from "../pages/AddSkill";
import AddProject from "../pages/AddProject";
import UploadResume from "../pages/UploadResume";
import Jobs from "../pages/jobs/Jobs";
import SavedJobs from "../pages/jobs/SavedJobs";
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<AuthLayout />}>
          <Route
            path="/login"
            element={<Login />}
          />
          <Route
            path="/signup"
            element={<Signup />}
          />
        </Route>

        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/search"
            element={<Search />}
          />
          <Route
            path="/profile/:id"
            element={<ProfileDetails />}
          />
          {/* <Route
            path="/profile/:id"
            element={<Profile />}
          /> */}

          {/* <Route
            path="/chat/:profileId"
            element={<AIChat />}
          /> */}

          <Route path="/my-profiles" element={<MyProfiles />} />
          <Route
            path="/add-skill"
            element={<AddSkill />}
          />

          <Route
            path="/add-project"
            element={<AddProject />}
          />

          <Route
            path="/upload-resume/:profileId"
            element={<UploadResume />}
          />
          <Route path="/jobs" element={<Jobs />} />
          <Route
            path="/saved-jobs"
            element={<SavedJobs />}
          />
        </Route>


      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;