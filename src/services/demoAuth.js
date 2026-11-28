export const AUTH_ROLES = {
  USER: "user",
  ADMIN: "admin",
};

export const DEMO_AUTH_STORAGE = {
  userProfile: "swedec.ai.demo.user.profile",
  session: "swedec.ai.demo.session",
};

function readStoredValue(key) {
  try {
    const storedValue = sessionStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : null;
  } catch {
    return null;
  }
}

function writeStoredValue(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function createUserRegistrationPayload(values) {
  return {
    role: AUTH_ROLES.USER,
    name: values.name.trim(),
    email: values.email.trim().toLowerCase(),
    phone: values.phone.trim(),
    password: values.password,
    termsAccepted: Boolean(values.terms),
  };
}

export function registerDemoUser(values) {
  const payload = createUserRegistrationPayload(values);
  const user = {
    id: `demo-user-${Date.now()}`,
    role: payload.role,
    name: payload.name,
    email: payload.email,
    phone: payload.phone,
    termsAccepted: payload.termsAccepted,
    createdAt: new Date().toISOString(),
  };

  writeStoredValue(DEMO_AUTH_STORAGE.userProfile, user);
  return user;
}

export function startDemoUserSession(email) {
  const normalizedEmail = email.trim().toLowerCase();
  const storedProfile = readStoredValue(DEMO_AUTH_STORAGE.userProfile);
  const matchingProfile = storedProfile?.email === normalizedEmail ? storedProfile : null;
  const session = {
    role: AUTH_ROLES.USER,
    name: matchingProfile?.name || "User",
    email: normalizedEmail,
    phone: matchingProfile?.phone || "",
    signedInAt: new Date().toISOString(),
  };

  writeStoredValue(DEMO_AUTH_STORAGE.session, session);
  return session;
}

export function getDemoSession() {
  return readStoredValue(DEMO_AUTH_STORAGE.session);
}

export function updateDemoUserProfile(updates) {
  const session = readStoredValue(DEMO_AUTH_STORAGE.session);
  if (!session) return null;

  const nextSession = {
    ...session,
    ...updates,
    role: session.role,
  };

  writeStoredValue(DEMO_AUTH_STORAGE.session, nextSession);

  const storedProfile = readStoredValue(DEMO_AUTH_STORAGE.userProfile);
  if (storedProfile) {
    writeStoredValue(DEMO_AUTH_STORAGE.userProfile, {
      ...storedProfile,
      ...updates,
    });
  }

  return nextSession;
}

export function clearDemoSession() {
  try {
    sessionStorage.removeItem(DEMO_AUTH_STORAGE.session);
    sessionStorage.removeItem(DEMO_AUTH_STORAGE.userProfile);
  } catch {
    // The demo continues without persistent browser state.
  }
}

export function getDashboardPathForRole(role) {
  return role === AUTH_ROLES.ADMIN ? "/admin-dashboard" : "/user-dashboard";
}
