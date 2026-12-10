import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { removeUser } from '../redux/savedSlice'

function Saved() {
  const dispatch = useDispatch()
  const savedUsers = useSelector(state => state.saved.savedUsers)
  const handleRemove = (id) => {
    dispatch(removeUser(id))
    toast.success("Profile removed")
  }

  return (
    <div className='container my-5'>
      <h1 className='text-center mb-5'>Saved Profiles</h1>
      <div className='row'>
        {
          savedUsers.length > 0 ?
            savedUsers.map(user => (
              <div key={user.id} className='col-lg-3 col-md-4 col-sm-6 mb-4'>
                <div className='card shadow text-center p-3'>
                  <img src={user.picture} alt={user.name} className='rounded-circle mx-auto mb-3' width="120" height="120" />
                  <h5>{user.name}</h5>
                  <button onClick={() => handleRemove(user.id)} className='btn btn-danger mt-2'>Remove</button>
                </div>
              </div>
            ))
            :
            <div className='text-center'>
              <p>No saved profiles yet</p>
              <Link to={'/'} className='btn btn-dark'>Go to Home</Link>
            </div>
        }
      </div>
    </div>
  )
}

export default Saved
