import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Profile, ProfileState } from "../types/Profile";

const initialState: ProfileState = {
  profiles: [],
  draft: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    startDraft: (state, action: PayloadAction<Profile>) => {
      state.draft = action.payload;
    },
    updateDraft: (state, action: PayloadAction<Partial<Profile>>) => {
      if (state.draft) {
        state.draft = { ...state.draft, ...action.payload };
      }
    },
    saveProfile: (state) => {
      if (state.draft) {
        const index = state.profiles.findIndex(p => p.id === state.draft!.id);
        if (index >= 0) state.profiles[index] = state.draft;
        else state.profiles.push(state.draft);
        state.draft = null;
      }
    },
    editProfile: (state, action: PayloadAction<Profile>) => {
      state.draft = action.payload;
    },
    deleteProfile: (state, action: PayloadAction<string>) => {
      state.profiles = state.profiles.filter(p => p.id !== action.payload);
    },
  },
});

export const {
  startDraft,
  updateDraft,
  saveProfile,
  editProfile,
  deleteProfile,
} = profileSlice.actions;

export default profileSlice.reducer;
