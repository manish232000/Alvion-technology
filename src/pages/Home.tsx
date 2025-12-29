import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { deleteProfile, editProfile } from "../store/profileSlice";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const profiles = useSelector((state: RootState) => state.profile.profiles);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="app-wrapper">
      <div className="container">
        <h2>Profile Dashboard</h2>
        <p style={{ textAlign: "center", color: "#64748b", marginBottom: 20 }}>
          Manage user profiles efficiently
        </p>

        <button
          className="primary"
          style={{ width: "100%", marginBottom: 10 }}
          onClick={() => navigate("/step-1")}
        >
          + Add Profile
        </button>

        {profiles.length === 0 && (
          <p style={{ textAlign: "center", color: "#94a3b8" }}>
            No profiles created yet
          </p>
        )}

        {profiles.map(profile => (
          <div key={profile.id} className="profile-card">
            <strong>{profile.fullName}</strong>
            <p>{profile.email}</p>

            <div className="button-row">
              <button
                className="secondary"
                onClick={() => {
                  dispatch(editProfile(profile));
                  navigate("/step-1");
                }}
              >
                Edit
              </button>
              <button
                className="danger"
                onClick={() => dispatch(deleteProfile(profile.id))}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
