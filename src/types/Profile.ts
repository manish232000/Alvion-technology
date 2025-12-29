export interface Profile {
  id: string;
  fullName: string;
  email: string;
  age: string;
  phone: string;
  profession: string;
  bio: string;
  skills: string[];
  city: string;
  state: string;
  country: string;
}

export interface ProfileState {
  profiles: Profile[];
  draft: Profile | null;
}
