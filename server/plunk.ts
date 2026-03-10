const PLUNK_BASE = "https://next-api.useplunk.com";

export interface CreateContactPayload {
  email: string;
  subscribed: boolean;
  data?: Record<string, unknown>;
}

export async function createContact(
  secretKey: string,
  payload: CreateContactPayload
): Promise<{ success: true; data: unknown } | { success: false; error: { message: string; code?: string } }> {
  const res = await fetch(`${PLUNK_BASE}/contacts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  let json: unknown;
  try {
    json = await res.json();
  } catch {
    return {
      success: false,
      error: { message: "Plunk request failed (invalid response)" },
    };
  }

  if (!res.ok) {
    const err = json && typeof json === "object" && "error" in json && json.error && typeof (json as { error: { message?: string; code?: string } }).error === "object"
      ? (json as { error: { message?: string; code?: string } }).error
      : null;
    const msg = err?.message ?? "Plunk request failed";
    return {
      success: false,
      error: { message: msg, code: err?.code },
    };
  }

  // Accept { success: true, data }, flat { success: true, id, email, ... }, or any 2xx response (Plunk response shape can vary)
  const obj = json && typeof json === "object" ? (json as Record<string, unknown>) : null;
  if (obj?.success === true || (obj != null && obj.id != null && obj.email != null)) {
    return { success: true, data: obj.data ?? obj };
  }
  if (res.ok) {
    return { success: true, data: json };
  }

  const errObj = obj?.error && typeof obj.error === "object" ? (obj.error as { message?: string }) : null;
  return {
    success: false,
    error: { message: errObj?.message ?? "Plunk request failed" },
  };
}
