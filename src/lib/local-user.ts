const LOCAL_USER_ID_KEY = 'my_little_monster_user_id';

export function getLocalUserId() {
  if (typeof window === 'undefined') {
    return null;
  }

  const existingId = localStorage.getItem(LOCAL_USER_ID_KEY);

  if (existingId) {
    return existingId;
  }

  const newId = crypto.randomUUID();

  localStorage.setItem(LOCAL_USER_ID_KEY, newId);

  return newId;
}