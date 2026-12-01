import { useEffect, useRef, useState } from 'react';
import { BIO_LIMIT, MAJORS, validate } from '../validate';
import PhotoThumb from './PhotoThumb';
import ProfilePreview from './ProfilePreview';
import SkillsInput from './SkillsInput';

const EMPTY = { name: '', studentId: '', major: '', year: '', bio: '', skills: [] };
const FIELD_ORDER = ['name', 'studentId', 'major', 'year', 'bio', 'photo'];

function ProfileEditor() {
  const [form, setForm] = useState(EMPTY);
  const [photo, setPhoto] = useState(null);         // the File picked in the uncontrolled file input
  const [touched, setTouched] = useState({});       // fields the user has left at least once
  const [attempted, setAttempted] = useState(false);
  const [profile, setProfile] = useState(null);     // the last valid submission
  const fileRef = useRef(null);
  const nameRef = useRef(null);

  const errors = validate(form, photo);             // derived on every render, never stored
  const showError = (field) => (touched[field] || attempted) && errors[field];

  // Move focus to the preview card when it appears, so keyboard and screen-reader users land on it
  useEffect(() => {
    if (profile) document.getElementById('preview')?.focus();
  }, [profile]);

  // One handler for every text field, select and radio: reads e.target.name
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Student ID: keep only digits, at most 10
  const handleIdChange = (e) => {
    setForm((prev) => ({ ...prev, studentId: e.target.value.replace(/\D/g, '').slice(0, 10) }));
  };

  const handleBlur = (e) => setTouched((prev) => ({ ...prev, [e.target.name]: true }));

  // File inputs cannot be controlled, so the file is read from the DOM through a ref
  const handlePhotoChange = () => {
    setPhoto(fileRef.current.files[0] ?? null);
    setTouched((prev) => ({ ...prev, photo: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAttempted(true);
    const firstInvalid = FIELD_ORDER.find((field) => errors[field]);
    if (firstInvalid) {
      const el = e.currentTarget.elements[firstInvalid];   // the year radios come back as a RadioNodeList
      (el instanceof RadioNodeList ? el[0] : el).focus();
      return;
    }
    const submitted = { ...form, name: form.name.trim(), bio: form.bio.trim(), photo };
    console.log('Profile submitted:', { ...submitted, photo: `${photo.name} (${photo.size} bytes)` });
    setProfile(submitted);
  };

  const handleReset = () => {
    setForm(EMPTY);
    setPhoto(null);
    setTouched({});
    setAttempted(false);
    setProfile(null);
    fileRef.current.value = '';   // the only way to clear a file input
    nameRef.current.focus();
  };

  const errorProps = (field) => ({
    'aria-invalid': !!showError(field),
    'aria-describedby': `${field}-error`,
  });

  const bioCount = form.bio.length;

  return (
    <div className="editor">
      <form className="form" onSubmit={handleSubmit} noValidate aria-labelledby="form-heading">
        <h2 id="form-heading">Edit your profile</h2>
        <p className="hint">All fields are required except Skills.</p>

        <div className="field">
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" ref={nameRef} value={form.name} onChange={handleChange} onBlur={handleBlur}
            autoComplete="name" aria-required="true" {...errorProps('name')} />
          <p id="name-error" className="field-error">{showError('name')}</p>
        </div>

        <div className="field">
          <label htmlFor="studentId">Student ID <span className="optional">(10 digits)</span></label>
          <input id="studentId" name="studentId" value={form.studentId} onChange={handleIdChange} onBlur={handleBlur}
            inputMode="numeric" autoComplete="off" placeholder="2024123456" aria-required="true" {...errorProps('studentId')} />
          <p id="studentId-error" className="field-error">{showError('studentId')}</p>
        </div>

        <div className="field">
          <label htmlFor="major">Major</label>
          <select id="major" name="major" value={form.major} onChange={handleChange} onBlur={handleBlur}
            aria-required="true" {...errorProps('major')}>
            <option value="">Choose a major…</option>
            {MAJORS.map((major) => <option key={major} value={major}>{major}</option>)}
          </select>
          <p id="major-error" className="field-error">{showError('major')}</p>
        </div>

        <fieldset className="field" aria-describedby="year-error">
          <legend>Year</legend>
          <div className="radios">
            {['1', '2', '3', '4'].map((year) => (
              <label key={year} className="radio">
                <input type="radio" name="year" value={year} checked={form.year === year}
                  onChange={handleChange} onBlur={handleBlur} aria-invalid={!!showError('year')} />
                Year {year}
              </label>
            ))}
          </div>
          <p id="year-error" className="field-error">{showError('year')}</p>
        </fieldset>

        <div className="field">
          <label htmlFor="bio">Bio</label>
          <textarea id="bio" name="bio" rows={4} value={form.bio} onChange={handleChange} onBlur={handleBlur}
            aria-required="true" {...errorProps('bio')} aria-describedby="bio-count bio-error" />
          <p id="bio-count" className={bioCount > BIO_LIMIT ? 'counter over' : 'counter'}>
            {bioCount} / {BIO_LIMIT} characters
          </p>
          <p id="bio-error" className="field-error">{showError('bio')}</p>
        </div>

        <div className="field">
          <label htmlFor="photo">Profile photo <span className="optional">(image, under 2 MB)</span></label>
          <div className="photo-row">
            {photo && photo.type.startsWith('image/') && <PhotoThumb file={photo} className="thumb" alt="Selected photo preview" />}
            <input id="photo" name="photo" type="file" accept="image/*" ref={fileRef} onChange={handlePhotoChange}
              aria-required="true" {...errorProps('photo')} />
          </div>
          <p id="photo-error" className="field-error">{showError('photo')}</p>
        </div>

        <SkillsInput skills={form.skills} onChange={(skills) => setForm((prev) => ({ ...prev, skills }))} />

        <div className="actions">
          <button type="submit">Save profile</button>
          <button type="button" className="secondary" onClick={handleReset}>Reset</button>
        </div>
        {attempted && Object.keys(errors).length > 0 && (
          <p className="field-error" role="alert">Please fix the {Object.keys(errors).length} highlighted field(s).</p>
        )}
      </form>

      {profile && <ProfilePreview profile={profile} onEdit={() => nameRef.current.focus()} />}
    </div>
  );
}

export default ProfileEditor;
