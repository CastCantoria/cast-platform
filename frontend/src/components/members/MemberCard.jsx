// frontend/src/components/members/MemberCard.jsx
const MemberCard = ({ member }) => {
  return (
    <div className="member-card">
      <div className="avatar-container">
        <img 
          src={member.avatarUrl || "/images/avatar-default.jpg"} 
          alt={`${member.name} - Membre Cast Cantoria`}
          className="avatar"
          onError={(e) => {
            e.target.src = "/images/avatar-default.jpg";
          }}
        />
        <div className="spiritual-border"></div>
      </div>
      <h3>{member.name}</h3>
      <p className="role">{member.role}</p>
      <p className="scripture">{member.favoriteVerse}</p>
    </div>
  );
};