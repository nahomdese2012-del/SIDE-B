
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import { supabase } from "../services/supabase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadUser() {
      const { data, error } = await supabase.auth.getUser();

      if (mounted) {
        if (error && error.name !== "AuthSessionMissingError") {
          console.error("Could not load user:", error.message);
        }

        setUser(data?.user ?? null);
        setLoading(false);
      }
    }

    loadUser();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // REGISTER
  async function signUp(email, password, fullName, redirectTo) {
    return await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectTo,
        data: {
          full_name: fullName
        }
      }
    });
  }

  // RESEND CONFIRMATION EMAIL
  async function resendConfirmation(email, redirectTo) {
    return await supabase.auth.resend({
      type: "signup",
      email,
      options: {
        emailRedirectTo: redirectTo
      }
    });
  }

  // LOGIN
  async function signIn(email, password) {
    return await supabase.auth.signInWithPassword({
      email,
      password
    });
  }

  // LOGOUT
  async function signOut() {
    return await supabase.auth.signOut();
  }

  const value = {
    user,
    loading,
    signUp,
    resendConfirmation,
    signIn,
    signOut
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
