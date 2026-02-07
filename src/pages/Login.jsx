import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (email === "Hi@gmail.com" && password === "123456") {
        setIsLoggedIn(true);
        navigate("/dashbord");
        setLoading(false);
      } else {
        setError("❌ كلمة السر أو البريد الإلكتروني خاطئة");
        setLoading(false);
      }
    }, 800);
  };
  return (
    <div className="login-page">
      <div className="login-card">
        <h2>🎮 GameHub</h2>
        <form onSubmit={handleLogin}>
          {error && <p className="error-message">{error}</p>}
          <div className="form-group">
            <label>📧 البريد الإلكتروني</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Hi@gmail.com"
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label>🔐 كلمة المرور</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="123456"
              disabled={loading}
            />
          </div>
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "⏳ جاري التحميل..." : "🚀 دخول"}
          </button>
        </form>
        <p
          style={{
            textAlign: "center",
            marginTop: "1.5rem",
            color: "#999",
            fontSize: "0.9rem",
          }}
        >
          البريد: Hi@gmail.com | كلمة المرور: 123456
        </p>
      </div>
    </div>
  );
}
export default Login;
