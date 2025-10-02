import css from './FriendList.module.css'
import friends from '../../friendslist.json'
import FriendListItem from '../FriendListItem/FriendListItem'
const FriendList = () => {
  return (
    <ul className={css.container}>
      {friends.map((friend) => (
        <li className={css.lishka} key={friend.id}>
          <FriendListItem avatar={friend.avatar} name={friend.name} status={friend.isOnline}  />
        </li>
      ))}
    </ul>
  )
}

export default FriendList
