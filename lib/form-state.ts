export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
  /** Submitted values, returned on error so the form can be re-filled */
  values?: Record<string, string>;
};

export const initialFormState: FormState = { status: "idle" };
