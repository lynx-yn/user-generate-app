import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearUsers, fetchUser } from '../redux/userSlice'
import UserCard from '../Components/UserCard'

function Home() {
  const dispatch = useDispatch()
  const { users, loading, error } = useSelector(state => state.users)

  return (
    <div className='container my-5'>
      <h1 className='text-center mb-4'>Random User Profile Generator</h1>
      <div className='text-center mb-5'>
        <button onClick={() => dispatch(fetchUser())} disabled={loading} className='btn btn-primary me-3'>
          {loading ? "Loading..." : "Generate Random User"}
        </button>
        <button onClick={() => dispatch(clearUsers())} disabled={users.length == 0} className='btn btn-danger'>
          Clear Users
        </button>
      </div>
      {error && <p className='text-center text-danger'>{error}</p>}
      <div className='row'>
        {
          users.length > 0 ?
            users.map((user, index) => (
              <UserCard key={user.id} user={user} index={index} />
            ))
            :
            <p className='text-center'>No users generated yet. Click the Generate button.</p>
        }
      </div>
    </div>
  )
}

export default Home
