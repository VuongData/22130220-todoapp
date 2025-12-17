import PropTypes from 'prop-types'
export default function TodoEdit(props) {
  // Destructuring props (Bóc tách dữ liệu từ component cha truyền xuống)
  const { 
    saveEditTask, setEditTask, 
    editTaskValue, setEditTaskValue, 
    editDeadlineValue, setEditDeadlineValue, //  Nhận props deadline
    handleEditKeyDown, editInputRef
  } = props

  return (
    // Overlay: Lớp phủ mờ làm tối nền phía sau
    <div className='edit-overlay' onClick={() => setEditTask(null)}>
      
      {/* Popup: Hộp thoại chính */}
      <div className='edit-popup' onClick={(e) => e.stopPropagation()}>
        
        <button className="close-button" onClick={() => setEditTask(null)}>
          &times;
        </button>
        
        <h2 style={{marginBottom: '20px', color: '#333', fontFamily: 'Asap, sans-serif'}}>
          Chỉnh sửa công việc
        </h2>
        
        <div className='edit-form' style={{flexDirection: 'column', gap: '15px'}}>
          {/* Ô sửa tên công việc */}
          <input 
            className="modern-input"
            type="text" 
            value={editTaskValue}
            onChange={(e) => setEditTaskValue(e.target.value)}
            onKeyDown={handleEditKeyDown}
            ref={editInputRef}
            placeholder="Tên công việc..."
          />
          
          {/* Ô sửa Deadline */}
          <div style={{textAlign: 'left'}}>
            <label style={{fontSize: '12px', color: '#666', marginLeft: '4px'}}>Hạn chót mới:</label>
            <input 
              className="modern-input modern-date"
              type="datetime-local"
              value={editDeadlineValue}
              onChange={(e) => setEditDeadlineValue(e.target.value)}
            />
          </div>

          <button 
            className='save-button' 
            style={{width: '100%', padding: '12px', marginTop: '10px'}}
            onClick={(saveEditTask)}
          >
            Lưu thay đổi
          </button>
        </div>
      </div>
    </div>
  )
}

// Kiểm tra kiểu dữ liệu đầu vào 
TodoEdit.propTypes = {
  saveEditTask: PropTypes.func.isRequired,
  setEditTask: PropTypes.func.isRequired,
  
  editTaskValue: PropTypes.string.isRequired,
  setEditTaskValue: PropTypes.func.isRequired,
  
  // Validate props 
  editDeadlineValue: PropTypes.string,
  setEditDeadlineValue: PropTypes.func,
  
  handleEditKeyDown: PropTypes.func.isRequired,
  editInputRef: PropTypes.object,
}