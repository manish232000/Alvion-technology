import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { startDraft } from "../store/profileSlice";
import { RootState } from "../store/store";
import { useNavigate } from "react-router-dom";
import { v4 as uuid } from "uuid";

export default function StepOne() {
  const draft = useSelector((state: RootState) => state.profile.draft);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [profession, setProfession] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (draft) {
      setFullName(draft.fullName);
      setEmail(draft.email);
      setAge(draft.age);
      setPhone(draft.phone);
      setProfession(draft.profession);
    }
  }, [draft]);

  const next = () => {
    if (!fullName || !email || !age) {
      alert("Please fill required fields");
      return;
    }

    dispatch(
      startDraft({
        id: draft?.id ?? uuid(),
        fullName,
        email,
        age,
        phone,
        profession,
        bio: draft?.bio ?? "",
        skills: draft?.skills ?? [],
        city: draft?.city ?? "",
        state: draft?.state ?? "",
        country: draft?.country ?? "",
      })
    );

    navigate("/step-2");
  };

  return (
    <div className="app-wrapper">
      <div className="container">
        <div className="steps">
          <div className="step active">Personal</div>
          <div className="step">Address</div>
          <div className="step">Summary</div>
        </div>

        <h3>Personal Details</h3>

        <label>Full Name *</label>
        <input value={fullName} onChange={e => setFullName(e.target.value)} />

        <label>Email *</label>
        <input value={email} onChange={e => setEmail(e.target.value)} />

        <label>Age *</label>
        <input value={age} onChange={e => setAge(e.target.value)} />

        <label>Phone</label>
        <input value={phone} onChange={e => setPhone(e.target.value)} />

        <label>Profession</label>
        <input value={profession} onChange={e => setProfession(e.target.value)} />

        <div className="button-row">
          <button className="primary" onClick={next}>Continue</button>
        </div>
      </div>
    </div>
  );
}
