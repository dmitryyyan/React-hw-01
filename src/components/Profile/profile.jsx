import css from './profile.module.css';
const Profile = ({ username, tag, location,avatar, stats }) => {
  return (
    <div className={css.container}>
      <div className={css.profileInfo}>
        <img
          src={avatar}
          alt="User avatar"
          className={css.profileAvatar}
        />
        <p className={css.profileName}>{username}</p>
        <p className={css.profileTag}>@{tag}</p>
        <p className={css.profileLocation}>{location}</p>
      </div>

      <ul className={css.profileStats}>
        <li>
          <span>Followers</span>
          <span>{stats.followers}</span>
        </li>
        <li>
          <span>Views</span>
          <span>{stats.views}</span>
        </li>
        <li>
          <span>Likes</span>
          <span>{stats.likes}</span>
        </li>
      </ul>
    </div>
  );
};

export default Profile;
