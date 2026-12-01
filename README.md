# Student Profile Editor

Week 13 homework (React Forms & Controlled Components) for Web Programming (Gachon University) — WongDengFoong, 202699475.

**Live demo:** https://wongdf2006.github.io/profile-editor/

A full profile form for a student management system. When every field is valid, **Save profile**
shows a *Profile Preview* card and logs the whole profile to the console.

## Fields and rules

| Field | Input | Rule |
|---|---|---|
| Name | controlled `<input>` | required, at least 2 characters |
| Student ID | controlled `<input inputMode="numeric">` | exactly 10 digits (non-digits are dropped while typing) |
| Major | controlled `<select>` | required |
| Year | 4 controlled radios (`checked`) | required, 1–4 |
| Bio | controlled `<textarea>` with a live `n / 200` counter | required, 200 characters or fewer |
| Photo | **uncontrolled** `<input type="file">` read through `useRef` | required, an image, under 2 MB; shown as a preview |
| Skills (stretch) | type + **Enter** adds a tag, **×** removes it | optional, no duplicates |

## How it works

- **One handler for all fields:** `handleChange` reads `e.target.name` and writes `[name]: value` into one `form` object with a copy (`{ ...prev }`), never a mutation.
- **Errors are derived, not stored:** `validate(form, photo)` returns an errors object on every render. An empty object means the form is valid.
- **When errors show:** after a field loses focus (`onBlur`) or after a submit attempt, so the user is not shouted at while still typing.
- **Submit:** `e.preventDefault()`, then focus jumps to the first invalid field. If everything is valid the preview appears and receives focus.
- **Photo preview:** `PhotoThumb` creates an object URL in an effect and revokes it in the cleanup, so old photos are freed.
- **Accessibility:** every input has a `<label htmlFor>`, errors are linked with `aria-describedby`, invalid fields get `aria-invalid`, the year radios are a `<fieldset>` with a `<legend>`.

## Run it

```bash
npm install
npm run dev      # local development
npm run deploy   # build and publish to the gh-pages branch
```
