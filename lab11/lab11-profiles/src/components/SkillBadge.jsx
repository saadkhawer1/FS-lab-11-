function SkillBadge({ label, color = '#6366f1' }) {
  const badgeStyle = {
    backgroundColor: color,
    color: '#ffffff',
    padding: '3px 10px',
    borderRadius: '999px',
    fontSize: '0.8rem',
    display: 'inline-block',
  }

  return <span style={badgeStyle}>{label}</span>
}

export default SkillBadge