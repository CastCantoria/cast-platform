import ProfileForm from "../components/auth/ProfileForm";

export default function ProfilePage() {
  const user = { name: "Lucien", email: "lucien@example.com" }; // à remplacer par ton contexte ou API

  const handleUpdate = (data) => {
    console.log("Mise à jour profil :", data);
    // TODO: appel API pour sauvegarder
  };

  return (
    <div>
      <h1>Mon Profil</h1>
      <ProfileForm user={user} onSubmit={handleUpdate} />
    </div>
  );
}