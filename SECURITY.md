# Security Policy

## Client-Side Privacy & Input Validation
- **Zero Server-Side Data Retention:** All uploaded room photos in the Multimodal Smog Scanner are processed locally in browser memory (`FileReader` / Object URLs) and never stored on external servers.
- **Strict File Upload Validation:** Image uploads validate MIME types (`image/jpeg`, `image/png`, `image/webp`) and enforce size bounds before rendering.
- **XSS & Injection Prevention:** All user-entered prompts and society names are rendered strictly via React's automatic JSX escaping without `dangerouslySetInnerHTML`.