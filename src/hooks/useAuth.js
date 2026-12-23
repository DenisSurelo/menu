import { useState, useEffect } from 'react';

const USERS_KEY = 'la_tavola_users';
const CURRENT_USER_KEY = 'la_tavola_current_user';

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Хук для регистрации, входа и хранения профиля пользователя в localStorage.
 */
export function useAuth() {
  const [user, setUser] = useState(() => readStorage(CURRENT_USER_KEY, null));

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(CURRENT_USER_KEY);
      }
    } catch {
      // Игнорируем ошибки доступа к localStorage
    }
  }, [user]);

  const register = ({ name, email, phone, password }) => {
    const users = readStorage(USERS_KEY, []);
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some((u) => u.email === normalizedEmail)) {
      return { ok: false, error: 'Пользователь с таким email уже зарегистрирован.' };
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password,
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));

    const { password: _, ...safeUser } = newUser;
    setUser(safeUser);
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const users = readStorage(USERS_KEY, []);
    const normalizedEmail = email.trim().toLowerCase();
    const found = users.find(
      (u) => u.email === normalizedEmail && u.password === password
    );

    if (!found) {
      return { ok: false, error: 'Неверный email или пароль.' };
    }

    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
  };

  return {
    user,
    register,
    login,
    logout,
  };
}
