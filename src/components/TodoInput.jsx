import PropTypes from 'prop-types';

export const TodoInput = (props) => {
  const { 
    newTask, setNewTask, 
    newDeadline, setNewDeadline, 
    addTasks, inputRef 
  } = props;

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '10px'}}>
      
      {/* Ô nhập tên công việc (To và rõ ràng) */}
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
               onChange={(e) => setNewDeadline(e.target.value)}
               className="modern-input modern-date"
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