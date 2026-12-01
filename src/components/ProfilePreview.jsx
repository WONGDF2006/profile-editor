import { BIO_LIMIT } from '../validate';
import PhotoThumb from './PhotoThumb';

// The card shown after a valid submit. Display only: it owns no state.
function ProfilePreview({ profile, onEdit }) {
  return (
    <section className="preview" aria-labelledby="preview-heading" tabIndex={-1} id="preview">
      <h2 id="preview-heading">Profile Preview</h2>
      <div className="card">
        <PhotoThumb file={profile.photo} className="avatar" alt={`Photo of ${profile.name}`} />
        <div className="card-body">
          <p className="card-name">{profile.name}</p>
          <p className="card-meta">ID {profile.studentId} · Year {profile.year}</p>
          <p className="card-major">{profile.major}</p>
          <p className="card-bio">{profile.bio}</p>
          <p className="card-meta">bio: {profile.bio.length} / {BIO_LIMIT}</p>
          {profile.skills.length > 0 && (
            <ul className="card-skills" aria-label="Skills">
              {profile.skills.map((skill) => <li key={skill}>[{skill}]</li>)}
            </ul>
          )}
        </div>
      </div>
      <button type="button" className="secondary" onClick={onEdit}>Edit profile</button>
    </section>
  );
}

export default ProfilePreview;
