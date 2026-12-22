const FREE_CREDITS = 100;
const PERIOD_MS = 30 * 24 * 60 * 60 * 1000;

// Free accounts get their credits back every 30 days (see billing/config/plans.js).
// Changes the user in place and returns true when it refilled.
export const refillFreeCredits = (user, now = Date.now()) => {
  if (user.plan !== "free") return false;
  if (user.planExpiresAt && user.planExpiresAt.getTime() > now) return false;

  user.credits = Math.max(user.credits, FREE_CREDITS);
  user.totalCredits = Math.max(user.totalCredits, FREE_CREDITS);
  user.planExpiresAt = new Date(now + PERIOD_MS);
  return true;
};
