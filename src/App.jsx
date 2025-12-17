// src/App.jsx
import { useEffect, useState } from "react";
import { TodoList } from "./components/TodoList";
import Login from "./components/Login"; // Import component Login mới
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { ToastContainer } from "react-toastify";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser || null);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    if(window.confirm("Bạn muốn đăng xuất?")) {
        signOut(auth);
    }
  };

  if (loading) return <div style={{backgroundColor: '#000', color: '#fff', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>Loading Aurora...</div>;

  return (
    <>
      <ToastContainer autoClose={2000} theme="dark" />
      
      {user ? (
        // --- TRƯỜNG HỢP 1: ĐÃ ĐĂNG NHẬP  ---
        <div className="app-background-wrapper">
          <div className="main-content-container">
             {/* Panel thông tin user & logout */}
             <div className="user-info-panel">
                <img 
                  src={user.photoURL || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} // Avatar mặc định nếu đăng nhập bằng email
                  alt="Avt" 
                  style={{width: 28, height: 28, borderRadius: '50%', objectFit: 'cover'}}
                />
                <span style={{fontSize: '13px', color: '#333', fontWeight: '600', maxWidth: '100px', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis'}}>
                   {user.displayName || user.email.split('@')[0]}
                </span>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
             </div>

             {/* Component chính */}
             <TodoList user={user} />
          </div>
        </div>
      ) : (
        // --- TRƯỜNG HỢP 2: CHƯA ĐĂNG NHẬP (Giao diện Login Aurora full màn hình) ---
        // Component này tự nó đã bao gồm wrapper full màn hình rồi, không bọc gì thêm bên ngoài
        <Login />
      )}
    </>
  );
}

export default App;