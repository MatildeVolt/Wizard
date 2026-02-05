export interface UserFormData {
    fullName: string;
    role: string | null;
    experienceYears: number;
}

export const INITIAL_DATA: UserFormData = {
    fullName: "",
    role: null,
    experienceYears: 0,
};

// Roles derived from the user request
export const ROLES = [
    "UI Designer",
    "UX Researcher",
    "Motion Designer",
    "Frontend Dev",
    "Product Manager",
    "Vibe Coder",
] as const;
