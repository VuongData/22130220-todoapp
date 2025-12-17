import PropTypes from 'prop-types';

export const TodoInput = (props) => {
  const { 
    newTask, setNewTask, 
    newDeadline, setNewDeadline, 
    addTasks, inputRef 
  } = props;

  const handleDateChange = (e) => {
    const val = e.target.value;
    // Nếu rỗng (khi xóa) thì cho phép
    if (!val) {
      setNewDeadline("");
      return;
    }
    const year = val.split('-')[0];
    if (year.length > 4) return;

    setNewDeadline(val);
  };

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '10px'}}>
      
      {/* Ô nhập tên công việc */}
      <input 
        className="modern-input"
        type="text" 
        placeholder="✍️ Nhập tên công việc cần làm..." 
        value={newTask} 
        onChange={(e) => setNewTask(e.target.value)} 
        onKeyDown={(e) => e.key === 'Enter' && addTasks()}
        ref={inputRef}
        maxLength={50}
        style={{padding: '14px', fontSize: '15px'}} 
      />
      
      {/* Hàng chứa Deadline và Nút Thêm */}
      <div style={{display: 'flex', gap: '10px'}}>
          <div style={{flex: 1}}>
             <input 
               type="datetime-local" 
               value={newDeadline}
               onChange={handleDateChange} 
               className="modern-input modern-date"
               max="9999-12-31T23:59"      // HTML Constraint: Giới hạn năm 9999
             />
          </div>
          
          <button onClick={addTasks} className="modern-btn add-btn">
            + Thêm Mới
          </button>
      </div>
    </div>
  );
}

TodoInput.propTypes = {
  newTask: PropTypes.string.isRequired,
  setNewTask: PropTypes.func.isRequired,
  newDeadline: PropTypes.string.isRequired,
  setNewDeadline: PropTypes.func.isRequired,
  addTasks: PropTypes.func.isRequired,
  inputRef: PropTypes.object,
};