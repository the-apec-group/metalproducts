const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "tempmail.com",
  "10minutemail.com",
  "yopmail.com",
  "sharklasers.com",
  "trashmail.com",
  "maildrop.cc",
  "getnada.com",
]);

export const MIN_FORM_FILL_MS = 2500;
export const CLIENT_JS_TOKEN = "mp-human-v1";

export function isSuspiciousEmail(email: string): boolean {
  const lower = email.trim().toLowerCase();
  const parts = lower.split("@");
  if (parts.length !== 2) return true;

  const [rawLocal, domain] = parts;
  const local = rawLocal.split("+")[0];

  if (DISPOSABLE_DOMAINS.has(domain)) {
    return true;
  }

  const dotCount = (local.match(/\./g) || []).length;

  if (domain === "gmail.com" || domain === "googlemail.com") {
    if (dotCount >= 3) return true;
    const segments = local.split(".");
    const tinySegments = segments.filter((s) => s.length <= 2).length;
    if (segments.length >= 3 && tinySegments >= 3) return true;
  }

  if (dotCount >= 4) {
    return true;
  }

  return false;
}

function countCaseTransitions(lettersOnly: string): number {
  let transitions = 0;
  for (let i = 1; i < lettersOnly.length; i++) {
    const prevIsUpper =
      lettersOnly[i - 1] >= "A" && lettersOnly[i - 1] <= "Z";
    const currIsUpper = lettersOnly[i] >= "A" && lettersOnly[i] <= "Z";
    if (prevIsUpper !== currIsUpper) {
      transitions++;
    }
  }
  return transitions;
}

const VALID_ENGLISH_5_CONSONANT_PATTERNS =
  /str|spr|spl|scr|sch|thr|chr|tch|nch|ngth|rch|rsh|rst|mph|lch|ckh/;

const VALID_ENGLISH_4_CONSONANT_PATTERNS =
  /sch|str|spr|spl|scr|thr|chr|tch|nch|rch|rsh|rst|mph|lch|ckh|ch|sh|th|ph|wh|ck|ng|nk|nd[lrs]|nt[lrs]|st[lrmn]|sk[lr]|sp[lr]|ld[rs]|lt[rs]|rt[ls]|rd[ls]|rk[ls]|rm[ls]|rn[ls]|lm[s]|ln[s]|lp[s]|lf[s]|lk[s]|mp[ls]|ct[s]|pt[s]|ft[s]/;

function isGibberishToken(rawToken: string): boolean {
  if (
    rawToken.includes("@") ||
    rawToken.includes("http") ||
    rawToken.includes("/") ||
    /\d/.test(rawToken)
  ) {
    return false;
  }

  const letters = rawToken.replace(/[^A-Za-z]/g, "");
  if (letters.length < 5) return false;

  const transitions = countCaseTransitions(letters);
  if (letters.length >= 7 && transitions >= 4) {
    return true;
  }
  if (/[A-Z]{2,}[a-z]{1,3}[A-Z]{2,}/.test(letters)) {
    return true;
  }
  if (/[a-z][A-Z]{3,}[a-z]/.test(letters)) {
    return true;
  }

  const lower = letters.toLowerCase();
  const fiveConsonantMatches = lower.match(/[bcdfghjklmnpqrstvwxz]{5,}/g);
  if (
    fiveConsonantMatches &&
    fiveConsonantMatches.some(
      (cluster) => !VALID_ENGLISH_5_CONSONANT_PATTERNS.test(cluster),
    )
  ) {
    return true;
  }

  const fourConsonantMatches = lower.match(/[bcdfghjklmnpqrstvwxz]{4}/g);
  if (
    fourConsonantMatches &&
    fourConsonantMatches.some(
      (cluster) => !VALID_ENGLISH_4_CONSONANT_PATTERNS.test(cluster),
    )
  ) {
    return true;
  }

  if (/[bcdfghjklmpqrstvwxz][bcdfgjkpqtvxz]n$/.test(lower)) {
    return true;
  }

  const vowels = (lower.match(/[aeiouy]/g) || []).length;
  const vowelRatio = vowels / lower.length;
  if ((lower.length >= 4 && vowels === 0) || (lower.length >= 10 && vowelRatio < 0.12)) {
    return true;
  }

  return false;
}

export function containsGibberish(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return false;

  const tokens = trimmed.split(/\s+/);
  for (const token of tokens) {
    if (isGibberishToken(token)) {
      return true;
    }
  }
  return false;
}
