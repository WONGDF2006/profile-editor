import { useState } from 'react';

// Stretch goal: type a skill and press Enter to add it as a tag; × removes it
function SkillsInput({ skills, onChange }) {
  const [draft, setDraft] = useState('');
  const [message, setMessage] = useState('');

  const addSkill = () => {
    const skill = draft.trim().toLowerCase();
    if (!skill) return;
    if (skills.includes(skill)) {
      setMessage(`“${skill}” is already in the list.`);
      return;
    }
    onChange([...skills, skill]);
    setDraft('');
    setMessage('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();   // Enter would otherwise submit the whole form
      addSkill();
    }
  };

  return (
    <div className="field">
      <label htmlFor="skill-input">Skills <span className="optional">(optional — press Enter to add)</span></label>
      <input
        id="skill-input"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="e.g. react"
        aria-describedby="skill-message"
      />
      <p id="skill-message" className="hint" aria-live="polite">{message}</p>
      {skills.length > 0 && (
        <ul className="tags" aria-label="Your skills">
          {skills.map((skill) => (
            <li key={skill} className="tag">
              {skill}
              <button type="button" onClick={() => onChange(skills.filter((s) => s !== skill))} aria-label={`Remove ${skill}`}>×</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SkillsInput;
