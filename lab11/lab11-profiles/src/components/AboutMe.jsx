import styles from './AboutMe.module.css'

// ---- Values calculated OUTSIDE the component function ----
const name = 'Muhammad Saad'
const department = 'Computer Science'
const semester = 6
const startYear = 2023
const isOpenToWork = true // change to false to hide the "Open to work" message
const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Git']

const today = new Date().toLocaleDateString()
const hour = new Date().getHours()

function formatName(fullName) {
  return fullName.toUpperCase()
}

// Inline style object with camelCase properties
const noteStyle = {
  backgroundColor: '#fef3c7',
  color: '#92400e',
  padding: '8px 12px',
  borderRadius: '6px',
  fontSize: '0.9rem',
}

function AboutMe() {
  return (
    <>
      {/* JSX comment: this section demonstrates Task 2 */}
      <section className={styles.about}>
        <h2>About Me</h2>

        {/* Ternary expression */}
        <p>{hour < 12 ? 'Good morning' : 'Good afternoon'}, I am {formatName(name)}.</p>

        {/* Variables and calculation */}
        <p>Department: {department}</p>
        <p>Semester: {semester}</p>
        <p>Expected graduation year: {startYear + 4}</p>
        <p>Today: {today}</p>

        {/* Logical AND */}
        {isOpenToWork && <p className={styles.open}>Open to work</p>}

        <h3>My Skills</h3>
        <ul>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <p style={noteStyle}>This note is styled with an inline style object.</p>
      </section>
    </>
  )
}

export default AboutMe
