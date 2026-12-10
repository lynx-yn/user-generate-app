import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { saveUser } from '../redux/savedSlice'

function UserCard({ user, index }) {
  const dispatch = useDispatch()
  const savedUsers = useSelector(state => state.saved.savedUsers)
  const handleSave = () => {
    const alreadySaved = savedUsers.find(item => item.id == user.id)
    if (alreadySaved) {
      toast.info("This user is already saved")
    } else {
      dispatch(saveUser(user))
      toast.success("User saved successfully")
    }
  }
  return (
    <div className='col-lg-3 col-md-4 col-sm-6 mb-4'>
      <div className='card shadow h-100 text-center p-3'>
        <h6 className='text-secondary'>Sl. No. {index + 1}</h6>
        <img src={user.picture} alt={user.name} className='rounded-circle mx-auto mb-3' width="120" height="120" />
        <h5>{user.name}</h5>
        <p className='mb-1'>{user.email}</p>
        <p className='mb-1'>Gender : {user.gender}</p>
        <p>Country : {user.country}</p>
        <button onClick={handleSave} className='btn btn-success mt-auto'>Save</button>
      </div>
    </div>
  )
}

export default UserCard
