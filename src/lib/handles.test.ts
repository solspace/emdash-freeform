import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { FormField, FormRow } from "../types";
import {
  isValidFieldHandle,
  normalizeRowHandles,
  toHandle,
  uniqueFieldHandle,
  validateFieldHandles,
} from "./handles.ts";

function field(partial: Partial<FormField>): FormField {
  return {
    id: partial.id ?? "f1",
    type: partial.type ?? "text",
    label: partial.label ?? "Text",
    handle: partial.handle ?? "text",
    required: partial.required ?? false,
  };
}

function rows(...fields: FormField[]): FormRow[] {
  return [{ id: "r1", fields }];
}

describe("handles", () => {
  it("derives valid handles from labels", () => {
    assert.equal(toHandle("Name"), "name");
    assert.equal(toHandle("  Company Name  "), "company_name");
    assert.equal(toHandle("Phone #"), "phone");
    assert.equal(toHandle("1st Choice"), "field_1st_choice");
    assert.equal(toHandle("___"), "field");
    assert.equal(toHandle(""), "field");
  });

  it("validates field handle syntax", () => {
    assert.equal(isValidFieldHandle("email"), true);
    assert.equal(isValidFieldHandle("first_name"), true);
    assert.equal(isValidFieldHandle("companyName2"), true);
    assert.equal(isValidFieldHandle(""), false);
    assert.equal(isValidFieldHandle("1bad"), false);
    assert.equal(isValidFieldHandle("_bad"), false);
    assert.equal(isValidFieldHandle("has space"), false);
    assert.equal(isValidFieldHandle("bad-dash"), false);
  });

  it("generates unique handles excluding the field being edited", () => {
    const r = rows(
      field({ id: "f1", label: "Company Name", handle: "company_name" }),
      field({ id: "f2", label: "Email", handle: "email" }),
    );
    assert.equal(uniqueFieldHandle(r, "Company Name"), "company_name_2");
    assert.equal(uniqueFieldHandle(r, "Company Name", "f1"), "company_name");
    assert.equal(uniqueFieldHandle(r, "Email", "f1"), "email_2");
  });

  it("rejects empty, whitespace, invalid, and duplicate field handles", () => {
    const empty = validateFieldHandles(rows(field({ id: "f1", label: "Company", handle: "" })));
    assert.equal(empty.firstError?.reason, "empty");
    assert.equal(empty.firstError?.fieldId, "f1");
    assert.match(empty.firstError!.message, /missing a handle/);

    const whitespace = validateFieldHandles(rows(field({ id: "f1", label: "Company", handle: "   " })));
    assert.equal(whitespace.firstError?.reason, "empty");

    const invalid = validateFieldHandles(rows(field({ id: "f1", label: "Company", handle: "bad handle" })));
    assert.equal(invalid.firstError?.reason, "invalid");

    const dup = validateFieldHandles(
      rows(
        field({ id: "f1", label: "Primary", handle: "email" }),
        field({ id: "f2", label: "Secondary", handle: " email " }),
      ),
    );
    assert.equal(dup.firstError?.reason, "duplicate");
    assert.equal(dup.byFieldId.has("f1"), true);
    assert.equal(dup.byFieldId.has("f2"), true);

    const ok = validateFieldHandles(
      rows(
        field({ id: "f1", label: "Name", handle: "name" }),
        field({ id: "f2", label: "Company", handle: "companyName" }),
      ),
    );
    assert.equal(ok.firstError, null);
    assert.equal(ok.byFieldId.size, 0);
  });

  it("trims surrounding whitespace when normalizing row handles", () => {
    const normalized = normalizeRowHandles(
      rows(field({ id: "f1", label: "Name", handle: "  name  " })),
    );
    assert.equal(normalized[0].fields[0].handle, "name");
  });
});
