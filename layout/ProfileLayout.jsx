// layouts/ProfileLayout.js
const ProfileLayout = ({ children }) => {
  return (
    <div>
      <aside>{/* Left sidebar content can go here */}</aside>
      <main>{children}</main>
    </div>
  )
}

export default ProfileLayout
