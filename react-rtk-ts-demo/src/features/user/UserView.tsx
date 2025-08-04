import {useEffect} from 'react'
// import { useDispatch, useSelector } from "react-redux";
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { fetchUsers } from './userSlice';

export const UserView = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  return (
    <div>
      <h2>List of users</h2>
      {
        user.loading && <div>Loading...</div>
      }
      {
        !user.loading && user.error ? <div>Error: {user.error}</div> : null
      }
      {
        !user.loading && user.users.length ? (
          <ul>
            {user.users.map((user) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        ) : null
      }
      {
        !user.loading && !user.error && !user.users.length ? <div>No users found</div> : null
      }
    </div>
  )
}
