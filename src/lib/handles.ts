import type { FormRow } from "../types";

export const FIELD_HANDLE_RE = /^[a-zA-Z][a-zA-Z0-9_]*$/;

export function uid(): string {
  return Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
}

/** Check whether a field handle is a valid non-empty identifier. */
export function isValidFieldHandle(handle: string): boolean {
  return FIELD_HANDLE_RE.test(handle);
}

/** Derive a safe snake_case handle starting with a letter from a label. */
export function toHandle(label: string): string {
  const clean = label
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "_")
    .replace(/[^a-z0-9_]/g, "")
    .replace(/^_+|_+$/g, "");
  if (!clean) return "field";
  return /^[a-z]/.test(clean) ? clean : `field_${clean}`;
}

/** Return a handle derived from `base` that is unique across `rows` (optionally excluding one field). */
export function uniqueFieldHandle(
  rows: FormRow[],
  base: string,
  excludeFieldId?: string,
): string {
  const taken = new Set(
    rows.flatMap((r) =>
      r.fields.filter((f) => f.id !== excludeFieldId).map((f) => f.handle.trim()),
    ),
  );
  const stem = toHandle(base);
  if (!taken.has(stem)) return stem;
  let n = 2;
  while (taken.has(`${stem}_${n}`)) n += 1;
  return `${stem}_${n}`;
}

export interface FieldHandleValidationError {
  fieldId: string;
  label: string;
  handle: string;
  reason: "empty" | "invalid" | "duplicate";
  fieldMessage: string;
  message: string;
}

/** Validate all field handles in `rows` (non-empty, valid syntax, and unique per form). */
export function validateFieldHandles(rows: FormRow[]): {
  byFieldId: Map<string, FieldHandleValidationError>;
  firstError: FieldHandleValidationError | null;
} {
  const byFieldId = new Map<string, FieldHandleValidationError>();
  let firstError: FieldHandleValidationError | null = null;

  const counts = new Map<string, number>();
  for (const row of rows) {
    for (const field of row.fields) {
      const trimmed = (field.handle ?? "").trim();
      if (trimmed) {
        counts.set(trimmed, (counts.get(trimmed) ?? 0) + 1);
      }
    }
  }

  for (const row of rows) {
    for (const field of row.fields) {
      const label = (field.label ?? "").trim() || field.type;
      const trimmed = (field.handle ?? "").trim();
      let err: FieldHandleValidationError | null = null;

      if (!trimmed) {
        err = {
          fieldId: field.id,
          label,
          handle: trimmed,
          reason: "empty",
          fieldMessage: "Handle is required.",
          message: `Field "${label}" is missing a handle.`,
        };
      } else if (!isValidFieldHandle(trimmed)) {
        err = {
          fieldId: field.id,
          label,
          handle: trimmed,
          reason: "invalid",
          fieldMessage:
            "Must start with a letter and use only letters, numbers, and underscores.",
          message: `Field "${label}" has an invalid handle "${trimmed}". Must start with a letter and use only letters, numbers, and underscores.`,
        };
      } else if ((counts.get(trimmed) ?? 0) > 1) {
        err = {
          fieldId: field.id,
          label,
          handle: trimmed,
          reason: "duplicate",
          fieldMessage: `Handle "${trimmed}" is already used on this form.`,
          message: `Duplicate field handle "${trimmed}" on "${label}". Each field must have a unique handle.`,
        };
      }

      if (err) {
        byFieldId.set(field.id, err);
        if (!firstError) firstError = err;
      }
    }
  }

  return { byFieldId, firstError };
}

/** Trim surrounding whitespace on every field handle in `rows`. */
export function normalizeRowHandles(rows: FormRow[]): FormRow[] {
  return rows.map((row) => ({
    ...row,
    fields: row.fields.map((field) => {
      const trimmed = (field.handle ?? "").trim();
      return trimmed === field.handle ? field : { ...field, handle: trimmed };
    }),
  }));
}
