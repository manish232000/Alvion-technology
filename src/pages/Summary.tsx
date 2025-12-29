import { useNavigate } from "react-router-dom";
import { saveProfile } from "../store/profileSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";

export default function Summary() {
  const draft = useSelector((state: RootState) => state.profile.draft);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!draft) return null;

  return (
    <div className="app-wrapper">
      <div className="container">
        <div className="steps">
          <div className="step">Personal</div>
          <div className="step">Details</div>
          <div className="step active">Summary</div>
        </div>

        <h3>Profile Preview</h3>

        <div className="profile-card">
          <p><strong>{draft.fullName}</strong> — {draft.profession}</p>
          <p>{draft.email} | {draft.phone}</p>
          <p>{draft.city}, {draft.state}, {draft.country}</p>

          <hr />

          <p><strong>Bio</strong></p>
          <p>{draft.bio}</p>

          <p><strong>Skills</strong></p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {draft.skills.map(skill => (
              <span
                key={skill}
                style={{
                  background: "#e0e7ff",
                  padding: "4px 10px",
                  borderRadius: 20,
                  fontSize: 12,
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="button-row">
          <button className="secondary" onClick={() => navigate("/step-1")}>
            Edit
          </button>
          <button
            className="primary"
            onClick={() => {
              dispatch(saveProfile());
              navigate("/");
            }}
          >
            Save Profile
          </button>
        </div>
      </div>
    </div>
  );
}
