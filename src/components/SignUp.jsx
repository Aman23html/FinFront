import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";
import { signupStyles } from "../assets/dummyStyles";
import { API_URL as BACKEND_URL } from "../config/api";

const SignUp = ({ API_URL = BACKEND_URL, onSignup }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    const normalizedEmail = email.trim();

    if (!name.trim()) {
      newErrors.name = "Full name is required";
    }
    if (!normalizedEmail) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const fetchProfile = async (token) => {
    if (!token) return null;

    const response = await axios.get(`${API_URL}/api/user/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data?.user ?? response.data;
  };

  const persistAuth = (profile, token) => {
    const storage = rememberMe ? localStorage : sessionStorage;

    try {
      if (token) storage.setItem("token", token);
      if (profile) storage.setItem("user", JSON.stringify(profile));
    } catch (error) {
      console.error("Could not save signup session:", error);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isLoading || !validateForm()) return;

    setIsLoading(true);
    setErrors({});

    try {
      const normalizedEmail = email.trim();
      const response = await axios.post(
        `${API_URL}/api/user/register`,
        { name: name.trim(), email: normalizedEmail, password },
        { headers: { "Content-Type": "application/json" } }
      );

      const data = response.data ?? {};
      const token = data.token ?? null;
      let profile = data.user ?? null;

      if (!profile) {
        const remainingData = { ...data };
        delete remainingData.token;
        delete remainingData.user;
        if (Object.keys(remainingData).length > 0) profile = remainingData;
      }

      if (!profile && token) {
        try {
          profile = await fetchProfile(token);
        } catch (error) {
          console.warn("Could not fetch profile after signup:", error);
        }
      }

      profile ??= { name: name.trim(), email: normalizedEmail };
      persistAuth(profile, token);

      if (typeof onSignup === "function") {
        try {
          onSignup(profile, rememberMe, token);
        } catch (error) {
          console.error("Signup callback failed:", error);
          navigate("/");
        }
      } else {
        navigate("/");
      }

      setPassword("");
    } catch (error) {
      console.error("Signup error:", error?.response ?? error);
      const responseErrors = error?.response?.data?.errors;

      if (responseErrors && typeof responseErrors === "object") {
        setErrors(
          Object.fromEntries(
            Object.entries(responseErrors).map(([field, message]) => [
              field,
              Array.isArray(message) ? message.join(", ") : String(message),
            ])
          )
        );
      } else {
        setErrors({
          api:
            error?.response?.data?.message ??
            error?.message ??
            "We couldn't create your account. Please try again.",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const fieldClassName = (field) =>
    `${signupStyles.input} ${
      errors[field] ? "border-rose-400 focus:ring-rose-500" : ""
    }`;

  return (
    <main className={signupStyles.pageContainer}>
      <section className={signupStyles.cardContainer} aria-labelledby="signup-title">
        <header className={signupStyles.header}>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className={signupStyles.backButton}
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className={signupStyles.avatar}>
            <User className="h-10 w-10 text-white" aria-hidden="true" />
          </div>
          <h1 id="signup-title" className={signupStyles.headerTitle}>
            Create your account
          </h1>
          <p className={signupStyles.headerSubtitle}>
            A clearer view of your money starts here.
          </p>
        </header>

        <div className={signupStyles.formContainer}>
          {errors.api && (
            <div
              className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              role="alert"
            >
              {errors.api}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-5">
              <label htmlFor="name" className={signupStyles.label}>
                Full name
              </label>
              <div className={signupStyles.inputContainer}>
                <div className={signupStyles.inputIcon}>
                  <User className="h-5 w-5" aria-hidden="true" />
                </div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setErrors((previous) => ({ ...previous, name: undefined }));
                  }}
                  className={fieldClassName("name")}
                  placeholder="Jane Smith"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  required
                />
              </div>
              {errors.name && (
                <p id="name-error" className={signupStyles.fieldError} role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="mb-5">
              <label htmlFor="email" className={signupStyles.label}>
                Email address
              </label>
              <div className={signupStyles.inputContainer}>
                <div className={signupStyles.inputIcon}>
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setErrors((previous) => ({ ...previous, email: undefined }));
                  }}
                  className={fieldClassName("email")}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  required
                />
              </div>
              {errors.email && (
                <p id="email-error" className={signupStyles.fieldError} role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="mb-5">
              <label htmlFor="password" className={signupStyles.label}>
                Password
              </label>
              <div className={signupStyles.inputContainer}>
                <div className={signupStyles.inputIcon}>
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setErrors((previous) => ({
                      ...previous,
                      password: undefined,
                    }));
                  }}
                  className={signupStyles.passwordInput}
                  placeholder="At least 6 characters"
                  autoComplete="new-password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "password-error" : "password-hint"
                  }
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  className={signupStyles.passwordToggle}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password ? (
                <p id="password-error" className={signupStyles.fieldError} role="alert">
                  {errors.password}
                </p>
              ) : (
                <p id="password-hint" className="mt-1 text-xs text-slate-500">
                  Use at least 6 characters.
                </p>
              )}
            </div>

            <div className={`${signupStyles.checkboxContainer} mb-5`}>
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                className={signupStyles.checkbox}
              />
              <label htmlFor="remember" className={signupStyles.checkboxLabel}>
                Keep me signed in on this device
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`${signupStyles.button} ${
                isLoading ? signupStyles.buttonDisabled : ""
              }`}
            >
              {isLoading ? (
                <>
                  <span className={signupStyles.spinner} aria-hidden="true">
                    <svg
                      className="h-4 w-4 animate-spin"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  </span>
                  Creating your account...
                </>
              ) : (
                "Create account"
              )}
            </button>
          </form>

          <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            Your financial information stays private.
          </p>

          <div className={signupStyles.signInContainer}>
            <p className={signupStyles.signInText}>
              Already have an account?{" "}
              <Link to="/login" className={signupStyles.signInLink}>
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SignUp;
