import { useEffect, useRef, useState, useMemo } from "react";
import { TodoInput } from "./TodoInput";
import TodoBody from "./TodoBody";
import TodoEdit from "./TodoEdit";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { db } from "../firebase";
import { 
  collection, addDoc, deleteDoc, updateDoc, doc, query, where, onSnapshot, serverTimestamp 
} from "firebase/firestore";

// Import ảnh
import bannerImage from '../assets/banner.png'; 
import emptyStateImage from '../assets/empty.png';

export const TodoList = ({ user }) => {
  // --- STATE ---
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // State cho Create
  const [newTask, setNewTask] = useState("");
  const [newDeadline, setNewDeadline] = useState(""); 
  
  // State cho Search/Filter
  const [searchText, setSearchText] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); 
  const [sortBy, setSortBy] = useState("default");

  // State cho Edit (Update)
  const [editTaskId, setEditTaskId] = useState(null); 
  const [editTaskValue, setEditTaskValue] = useState("");
  const [editDeadlineValue, setEditDeadlineValue] = useState(""); // [NEW] State lưu deadline đang sửa

  const inputRef = useRef(null);
  const editInputRef = useRef(null);

  // --- LOGIC FIREBASE (READ) ---
  useEffect(() => {
    if (!user) return;
    setIsLoading(true);

    const q = query(collection(db, "todos"), where("uid", "==", user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedTasks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTasks(fetchedTasks);
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, [user]);

  // --- CRUD: CREATE ---
  const addTasks = async () => {
    if (newTask.trim() === "" || newDeadline === "") {
      toast.warning("Vui lòng nhập tên và deadline!");
      return;
    }
    try {
      await addDoc(collection(db, "todos"), {
        text: newTask,
        deadline: newDeadline,
        status: "pending",
        finishTime: null,
        uid: user.uid,
        createdAt: serverTimestamp()
      });
      setNewTask("");
      setNewDeadline("");
      toast.success("Đã thêm công việc!");
    } catch (error) {
      toast.error("Lỗi thêm task: " + error.message);
    }
  }

  // --- CRUD: UPDATE STATUS ---
  const toggleTaskStatus = async (id, isChecked) => {
    const newStatus = isChecked ? "done" : "pending";
    await updateDoc(doc(db, "todos", id), {
      status: newStatus,
      finishTime: newStatus === "done" ? new Date().toISOString() : null
    });
  }

  // --- CRUD: UPDATE CONTENT (TEXT & DEADLINE) ---
  const saveEditTask = async () => {
    if (!editTaskValue.trim() || !editDeadlineValue) {
      toast.warning("Thông tin không được để trống");
      return;
    }
    try {
      // Cập nhật cả text và deadline lên Firestore
      await updateDoc(doc(db, "todos", editTaskId), { 
        text: editTaskValue,
        deadline: editDeadlineValue 
      });
      
      // Reset state sau khi lưu
      setEditTaskId(null);
      setEditTaskValue("");
      setEditDeadlineValue("");
      toast.success("Cập nhật thành công");
    } catch (error) {
      toast.error("Lỗi cập nhật: " + error.message);
    }
  }

  // --- CRUD: DELETE ---
  const deleteTask = async (id) => {
    if(window.confirm("Bạn chắc chắn muốn xóa?")) {
       await deleteDoc(doc(db, "todos", id));
       toast.error("Đã xóa công việc");
    }
  }

  // --- LOGIC SEARCH & FILTER ---
  const processedTasks = useMemo(() => {
    let result = [...tasks];
    const now = new Date(); 

    if (searchText) {
      result = result.filter(t => t.text.toLowerCase().includes(searchText.toLowerCase()));
    }

    if (filterStatus === "late") {
      result = result.filter(t => t.status !== 'done' && new Date(t.deadline) < now);
    } else if (filterStatus !== "all") {
      result = result.filter(t => t.status === filterStatus);
    }

    if (sortBy === "deadline_asc") result.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    else if (sortBy === "deadline_desc") result.sort((a, b) => new Date(b.deadline) - new Date(a.deadline));
    else result.sort((a, b) => (a.status === 'done') - (b.status === 'done'));

    return result;
  }, [tasks, searchText, filterStatus, sortBy]);

  // --- PREPARE EDIT DATA ---
  function handleEditTask(task) {
    setEditTaskId(task.id);
    setEditTaskValue(task.text);
    setEditDeadlineValue(task.deadline); // [NEW] Nạp deadline cũ vào state để sửa
    setTimeout(() => editInputRef.current?.focus(), 0);
  }

  // --- RENDER ---
  return (
    <>
      <header>
        <img src={bannerImage} alt="Banner" className="header-banner-img" />

        <TodoInput
          newTask={newTask} setNewTask={setNewTask}
          newDeadline={newDeadline} setNewDeadline={setNewDeadline}
          addTasks={addTasks} inputRef={inputRef}
        />

        <div className="controls-container">
          <input 
            className="modern-input" type="text" placeholder="🔍 Tìm kiếm..." 
            value={searchText} onChange={(e) => setSearchText(e.target.value)}
          />
          
          <select className="modern-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">Tất cả trạng thái</option>
            <option value="pending">⏳ Đang làm</option>
            <option value="done">✅ Đã xong</option>
            <option value="late">🔥 Quá hạn (Trễ)</option>
          </select>

          <select className="modern-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="default">Sắp xếp mặc định</option>
            <option value="deadline_asc">Hạn chót: Gần - Xa</option>
            <option value="deadline_desc">Hạn chót: Xa - Gần</option>
          </select>
        </div>
      </header>

      {isLoading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <span style={{marginTop: '10px', fontSize: '14px'}}>Đang tải dữ liệu...</span>
        </div>
      ) : processedTasks.length > 0 ? (
        <TodoBody
          tasks={processedTasks}
          toggleTaskStatus={toggleTaskStatus}
          handleEditTask={handleEditTask}
          deleteTask={deleteTask}
        />
      ) : (
        <section className="no-task-section">
           <img src={emptyStateImage} alt="No tasks" className="no-task-image" />
           <h3 style={{color: '#888', fontWeight: '500'}}>
             {tasks.length === 0 ? "Tuyệt vời! Bạn đang rảnh rỗi." : "Không tìm thấy công việc nào."}
           </h3>
        </section>
      )}

      {/* EDIT MODAL */}
      {editTaskId !== null && (
        <TodoEdit
          setEditTask={setEditTaskId}
          
          editTaskValue={editTaskValue}
          setEditTaskValue={setEditTaskValue}
          
          // [NEW] Truyền props deadline
          editDeadlineValue={editDeadlineValue}
          setEditDeadlineValue={setEditDeadlineValue}
          
          saveEditTask={saveEditTask}
          editInputRef={editInputRef}
          handleEditKeyDown={(e) => e.key === 'Enter' && saveEditTask()}
        />
      )}
    </>
  );
};