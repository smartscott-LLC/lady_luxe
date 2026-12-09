/**
 * The studio allowlist — the people the house rooms answer to.
 * One list, every gated surface reads it from here.
 */
export const STAFF = ["s.slater@smartscott.com", "ss.helixsphereai@gmail.com"];

export const isStaff = (email: string | null | undefined): boolean =>
  !!email && STAFF.includes(email.toLowerCase());
