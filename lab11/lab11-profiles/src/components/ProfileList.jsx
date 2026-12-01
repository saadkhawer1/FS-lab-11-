import ProfileCard from './ProfileCard'
import styles from './ProfileList.module.css'

function ProfileList({ profiles, onContact }) {
  return (
    <main className={styles.grid}>
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          name={profile.name}
          role={profile.role}
          level={profile.level}
          isAvailable={profile.isAvailable}
          skills={profile.skills}
          email={profile.email}
          onContact={onContact}
        >
          {profile.note && <p className={styles.note}>{profile.note}</p>}
        </ProfileCard>
      ))}
    </main>
  )
}

export default ProfileList
