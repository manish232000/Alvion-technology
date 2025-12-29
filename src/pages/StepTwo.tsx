import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateDraft } from "../store/profileSlice";
import { RootState } from "../store/store";
import { useNavigate } from "react-router-dom";

export default function StepTwo() {
  const draft = useSelector((state: RootState) => state.profile.draft);

  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [bio, setBio] = useState("");
  const [skillsInput, setSkillsInput] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (draft) {
      setCity(draft.city);
      setState(draft.state);
      setCountry(draft.country);
      setBio(draft.bio);
      setSkillsInput(draft.skills.join(", "));
    }
  }, [draft]);

  const next = () => {
    dispatch(updateDraft({
      city,
      state,
      country,
      bio,
      skills: skillsInput.split(",").map(s => s.trim()).filter(Boolean),
    }));
    navigate("/summary");
  };

  return (
    <div className="app-wrapper">
      <div className="container">
        <div className="steps">
          <div className="step">Personal</div>
          <div className="step active">Details</div>
          <div className="step">Summary</div>
        </div>

        <h3>Additional Details</h3>

        <label>City</label>
        <input value={city} onChange={e => setCity(e.target.value)} />

        <label>State</label>
        <input value={state} onChange={e => setState(e.target.value)} />

        <label>Country</label>
        <input value={country} onChange={e => setCountry(e.target.value)} />

        <label>Short Bio</label>
        <textarea
          value={bio}
          maxLength={150}
          onChange={e => setBio(e.target.value)}
          style={{ width: "100%", padding: 12, borderRadius: 10 }}
        />
        <small>{bio.length}/150</small>

        <label>Skills (comma separated)</label>
        <input
          value={skillsInput}
          placeholder="React, Redux, TypeScript"
          onChange={e => setSkillsInput(e.target.value)}
        />

        <div className="button-row">
          <button className="secondary" onClick={() => navigate("/step-1")}>Back</button>
          <button className="primary" onClick={next}>Continue</button>
        </div>
      </div>
    </div>
  );
}
