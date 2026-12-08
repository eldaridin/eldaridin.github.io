import { useUserProfile } from '../hooks/useUserProfile'
import { Spinner } from '../components/Spinner'
import { SaveButton } from '../components/SaveButton'

export function UserProfile() {
  const { user, loading, displayName, error, handleSave, goBack } =
    useUserProfile()

  if (loading) return <Spinner />

  return (
    <div className="profile-page">
      <div className="profile">
        <button type="button" className="button" onClick={goBack}>
          Volver
        </button>
        <h2>{displayName}</h2>
        <p className="profile__handle">@{user}</p>
        {error && (
          <p className="profile__error" role="alert">
            {error}
          </p>
        )}
        <SaveButton onClick={handleSave} />
      </div>
    </div>
  )
}
