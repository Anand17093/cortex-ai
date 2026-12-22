const FREE_CREDITS = 100;
const PERIOD_MS = 30 * 24 * 60 * 60 * 1000;

// Accounts listed in OWNER_EMAILS (comma separated) are topped up whenever they
// run low, so the project owner can always demo the app.
const isOwner = (email) =>
  (process.env.OWNER_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
    .includes((email || "").toLowerCase());

// Free accounts get their credits back every 30 days (see billing/config/plans.js).
// Changes the user in place and returns true when it refilled.
export const refillFreeCredits = (user, now = Date.now()) => {
  if (isOwner(user.email) && user.credits < FREE_CREDITS) {
    user.credits = FREE_CREDITS;
    return true;
  }
  if (user.plan !== "free") return false;
  if (user.planExpiresAt && user.planExpiresAt.getTime() > now) return false;

  user.credits = Math.max(user.credits, FREE_CREDITS);
  user.totalCredits = Math.max(user.totalCredits, FREE_CREDITS);
  user.planExpiresAt = new Date(now + PERIOD_MS);
  return true;
};
