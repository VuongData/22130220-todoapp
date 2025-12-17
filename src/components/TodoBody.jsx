import PropTypes from 'prop-types';

export default function TodoBody({ tasks, toggleTaskStatus, handleEditTask, deleteTask }) {
  
  // Format ngày tháng Việt Nam
  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleString('vi-VN');
  };

  // [UPDATE] Hàm kiểm tra trễ deadline
  // Trễ = Chưa xong (status != done) VÀ Deadline < Thời gian hiện tại
  const isOverdue = (task) => {
    if (task.status === 'done') return false; 
    return new Date(task.deadline) < new Date();
  };

  return (
    <section className='tasksBody'>
      {tasks.map((task) => {
        // Tính toán biến late cho từng task
        const late = isOverdue(task);

        return (
          <div key={task.id} className={`taskList ${task.status === 'done' ? 'completed-task' : ''}`}>
            
            <input 
              type="checkbox" 
              checked={task.status === 'done'} 
              onChange={(e) => toggleTaskStatus(task.id, e.target.checked)}
              className="task-checkbox"
            />
            
            <div className='task-details'>
              {/* [UPDATE] Tô màu đỏ nếu trễ */}
              <div className='taskName' style={{
                 textDecoration: task.status === 'done' ? 'line-through' : 'none',
                 color: task.status === 'done' ? '#888' : (late ? '#d32f2f' : '#333'),
                 fontWeight: late ? 'bold' : '500'
              }}>
                {task.text}
              </div>
              
              <div className='task-meta'>
                 {/* [UPDATE] Đổi class CSS và Text dựa trên trạng thái trễ */}
                 <span className={`meta-tag ${late ? 'late' : 'deadline'}`}>
                    {late ? '🔥 Quá hạn: ' : '📅 Deadline: '} 
                    {formatDate(task.deadline)}
                 </span>

                 {task.finishTime && (
                    <span className="meta-tag finished">
                      ✅ Xong: {formatDate(task.finishTime)}
                    </span>
                 )}
              </div>
            </div>

            <div className="action-buttons">
              <button onClick={() => handleEditTask(task)} className='editButton'>Sửa</button>
              <button onClick={() => deleteTask(task.id)} className='deleteButton'>Xóa</button>
            </div>
          </div>
        )
      })}
    </section>
  );
}

TodoBody.propTypes = {
  tasks: PropTypes.array.isRequired,
  toggleTaskStatus: PropTypes.func.isRequired,
  deleteTask: PropTypes.func.isRequired,
  handleEditTask: PropTypes.func.isRequired,
};