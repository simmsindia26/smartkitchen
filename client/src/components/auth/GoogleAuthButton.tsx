import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: any) => void;
          renderButton: (parent: HTMLElement, options: any) => void;
          prompt: () => void;
        };
      };
    };
  }
}

interface GoogleAuthButtonProps {
  text?: "signin_with" | "signup_with" | "continue_with";
  label?: string;
  mode?: "login" | "register";
}

export const GoogleAuthButton: React.FC<GoogleAuthButtonProps> = ({
  text = "continue_with",
  label = "Continue with Google",
  mode = "login",
}) => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const googleBtnContainerRef = useRef<HTMLDivElement>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";

  useEffect(() => {
    // If already loaded
    if (window.google?.accounts?.id) {
      setScriptLoaded(true);
      return;
    }

    // Load Google Identity Services script
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => {
      setScriptLoaded(true);
    };
    script.onerror = () => {
      console.warn("Failed to load Google Identity Services SDK");
    };
    document.body.appendChild(script);

    return () => {
      // Don't remove script on unmount to keep it cached
    };
  }, []);

  const handleCredentialResponse = async (response: any) => {
    try {
      setIsLoading(true);
      const credential = response.credential;
      if (!credential) {
        toast.error("Google sign-in did not return valid credentials.");
        return;
      }

      const res = await api.post("/auth/google", { credential, mode });
      const token = res.data?.data?.token || res.data?.token;

      if (token) {
        await login(token);
        if (mode === "register") {
          toast.success("Account created successfully with Google!");
        } else {
          toast.success("Signed in with Google successfully!");
        }
        navigate("/");
      } else {
        toast.error("Authentication failed: No token received.");
      }
    } catch (error: any) {
      console.error("Google auth error:", error);
      const errorMessage =
        error.response?.data?.message ||
        (mode === "login"
          ? "No account found with this email. Please register first."
          : "Google authentication failed. Please try again.");
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!scriptLoaded || !clientId || !googleBtnContainerRef.current) {
      return;
    }

    try {
      window.google?.accounts.id.initialize({
        client_id: clientId,
        callback: handleCredentialResponse,
        auto_select: false,
        cancel_on_tap_outside: true,
      });

      // Render the official Google Sign-In button
      googleBtnContainerRef.current.innerHTML = "";
      window.google?.accounts.id.renderButton(googleBtnContainerRef.current, {
        theme: "filled_black",
        size: "large",
        type: "standard",
        text: text,
        shape: "rectangular",
        logo_alignment: "left",
        width: googleBtnContainerRef.current.offsetWidth || 340,
      });
    } catch (err) {
      console.error("Error initializing Google Identity Services:", err);
    }
  }, [scriptLoaded, clientId, text, mode]);

  const handleMissingClientIdClick = () => {
    toast.error(
      "Google Client ID is missing! Add VITE_GOOGLE_CLIENT_ID to your client/.env file.",
      { duration: 5000 }
    );
  };

  return (
    <div className="w-full">
      {isLoading ? (
        <div className="flex h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] text-sm font-medium text-gray-300">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          <span>
            {mode === "register"
              ? "Creating account with Google..."
              : "Verifying Google account..."}
          </span>
        </div>
      ) : clientId ? (
        <div className="relative flex justify-center w-full min-h-[44px]">
          <div
            ref={googleBtnContainerRef}
            className="w-full flex justify-center [&>div]:w-full [&>div>iframe]:!w-full [&>div>iframe]:!rounded-xl"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={handleMissingClientIdClick}
          className="group flex h-[44px] w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-gray-200 transition-all hover:bg-white/[0.08] hover:border-white/20 active:scale-[0.99]"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
            />
          </svg>
          <span>{label}</span>
        </button>
      )}
    </div>
  );
};

export default GoogleAuthButton;
