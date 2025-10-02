import clsx from "clsx"
import css from './FriendListItem.module.css'

const FriendListItem = ({ name, status, avatar }) => {
  return (
    <div className={css.friendItem}>
      <img src={avatar} alt="Avatar" width="48" className={css.avatar} />
      <div className={css.info}>
        <p className={css.name}>Name: {name}</p>
        <p>
          Status:{" "}
          <span className={clsx(css.status, status ? css.online : css.offline)}>
            {status ? "Online" : "Offline"}
          </span>
        </p>
      </div>
    </div>
  )
}

export default FriendListItem
