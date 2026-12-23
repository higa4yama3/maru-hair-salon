import { z } from "zod";
import { CustomerInfo, CustomerErrors } from "../types";

// 携帯・IP電話など 0X0 で始まる番号（X は 5〜9）は 11 桁、それ以外は 10 桁
const PHONE_REGEX =
  /^(?:0-?[5-9]-?0(?:-?\d){8}|(?!0-?[5-9]-?0)0(?:-?\d){9})$/;

const PHONE_SEPARATORS = /[\s()\-‐‑–—―−ー]+/g;

/** "０９０（１２３４）５６７８" → "090-1234-5678" */
function normalizePhone(phone: string): string {
  return phone
    .normalize("NFKC")
    .replace(PHONE_SEPARATORS, "-")
    .replace(/^-|-$/g, "");
}

export function normalizeCustomer(info: CustomerInfo): CustomerInfo {
  return {
    name: info.name.trim(),
    phone: normalizePhone(info.phone),
    note: info.note.trim(),
  };
}

export const customerSchema = z.object({
  name: z
    .string()
    .min(1, "お名前を入力してください")
    .max(50, "お名前は50文字以内で入力してください"),
  phone: z
    .string()
    .min(1, "電話番号を入力してください")
    .regex(PHONE_REGEX, "電話番号の形式が正しくありません"),
  note: z
    .string()
    .max(500, "備考は500文字以内で入力してください"),
});

export function validateCustomer(info: CustomerInfo): CustomerErrors {
  const result = customerSchema.safeParse(normalizeCustomer(info));

  if (result.success) {
    return {};
  }

  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as string;
    if (!errors[field]) {
      errors[field] = issue.message;
    }
  }

  return errors;
}

export function hasValidationErrors(errors: CustomerErrors): boolean {
  return Boolean(errors.name || errors.phone);
}
