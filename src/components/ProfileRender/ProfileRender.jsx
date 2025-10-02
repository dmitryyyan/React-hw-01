import users from '../../data.json';
import Profile from '../Profile/profile';
import css from './ProfileRender.module.css'
const ProfileRender = () => {
  return (
    <div className={css.container}>
        {users.map((user,index) => {
          
        return <Profile key={index} username={user.username} tag={user.tag} location={user.location} avatar={user.avatar} stats={user.stats} />
        })}
      </div>
  )
}

export default ProfileRender
