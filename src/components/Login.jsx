// src/components/Login.jsx
import { useState } from "react";
import { 
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import { toast } from "react-toastify";

const Login = () => {
  // State quản lý form
  const [isSignUp, setIsSignUp] = useState(false); // false = Đăng nhập, true = Đăng ký
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 1. Xử lý Google Login (Giữ nguyên)
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("Chào mừng bạn quay lại! 🚀");
    } catch (error) {
      toast.error("Lỗi Google Login: " + error.message);
    }
  };

  // 2. Xử lý Email/Password (Mới)
  const handleEmailAuth = async (e) => {
    e.preventDefault(); // Chặn reload trang
    setLoading(true);

    try {
      if (isSignUp) {
        // --- LOGIC ĐĂNG KÝ ---
        await createUserWithEmailAndPassword(auth, email, password);
        toast.success("Tài khoản đã được tạo thành công! 🎉");
      } else {
        // --- LOGIC ĐĂNG NHẬP ---
        await signInWithEmailAndPassword(auth, email, password);
        toast.success("Đăng nhập thành công! 🔥");
      }
    } catch (error) {
      console.error(error);
      // Xử lý thông báo lỗi thân thiện hơn
      let msg = error.message;
      if (msg.includes("auth/email-already-in-use")) msg = "Email này đã được đăng ký rồi!";
      if (msg.includes("auth/wrong-password")) msg = "Sai mật khẩu!";
      if (msg.includes("auth/user-not-found")) msg = "Không tìm thấy tài khoản này!";
      if (msg.includes("auth/weak-password")) msg = "Mật khẩu phải có ít nhất 6 ký tự!";
      
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-wrapper">
      
      {/* --- PHẦN NỀN AURORA (ANIMATION) --- */}
      <div className="aurora-blob blob-1"></div>
      <div className="aurora-blob blob-2"></div>
      <div className="aurora-blob blob-3"></div>

      {/* --- KHUNG LOGIN --- */}
      <div className="login-box">
        {/* Tiêu đề hiệu ứng Aurora Text */}
        <h1 className="aurora-text">Todo App</h1>
        <p style={{marginBottom: '30px', opacity: 0.8}}>
          {isSignUp ? "Tạo tài khoản mới để bắt đầu" : "Quản lý công việc hiệu quả"}
        </p>

        <form onSubmit={handleEmailAuth}>
          <input 
            type="email" 
            placeholder="Email của bạn..." 
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input 
            type="password" 
            placeholder="Mật khẩu..." 
            className="auth-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          <button type="submit" className="auth-btn primary-btn" disabled={loading}>
            {loading ? "Đang xử lý..." : (isSignUp ? "Đăng Ký Ngay" : "Đăng Nhập")}
          </button>
        </form>

        <div style={{display: 'flex', alignItems: 'center', margin: '20px 0'}}>
          <div style={{flex: 1, height: '1px', background: 'rgba(255,255,255,0.2)'}}></div>
          <span style={{padding: '0 10px', fontSize: '14px', opacity: 0.7}}>HOẶC</span>
          <div style={{flex: 1, height: '1px', background: 'rgba(255,255,255,0.2)'}}></div>
        </div>

        <button onClick={handleGoogleLogin} className="auth-btn google-btn">
          <img 
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
            alt="G" 
            width="20" 
          />
          Đăng nhập với Google
        </button>

        <p style={{marginTop: '20px', fontSize: '14px'}}>
          {isSignUp ? "Đã có tài khoản?" : "Chưa có tài khoản?"}
          <span 
            className="toggle-link" 
            onClick={() => setIsSignUp(!isSignUp)}
          >
            {isSignUp ? "Đăng nhập" : "Đăng ký ngay"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;