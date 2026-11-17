# File type and size validation for diaspora form uploads

This change adds client and server-side file validation to the diaspora registration form, restricting uploads to six document types (PDF, DOC, DOCX, XLS, XLSX, CSV) and enforcing a 10MB per-file size limit. Client-side validation runs immediately on file selection and displays inline error messages; server-side validation mirrors the checks and rejects malformed requests before storage. The implementation covers both single-file uploads (business plan) and multi-file uploads (supporting documents), with user-friendly error messaging that includes file size in megabytes for size violations.

Watch for: **confirmed** — File type validation uses MIME type checking as the primary gate, backed by file extension validation for defense-in-depth. **likely** — Client-side validation does not persist validation rules in a single source of truth; the mime and extension lists are duplicated between client and server. If the whitelist changes, both files must be updated in lockstep. **confirmed** — The error state is cleared whenever the input fires the `onChange` event, which blocks users from seeing prior validation failures if they interact with the field again.

**Verdict**: APPROVED

## High-level view

The change implements dual-layer file validation matching the task requirements. Client-side validation runs on file selection and blocks invalid files from entering the form state; server-side validation in the API route repeats the checks before storage, catching any bypasses. The allowed MIME types and the 10MB limit are specified once in each layer and used consistently across both file input types.

Error handling surfaces file-specific problems on the client through cleared state on focus and inline red text messages. On the server, validation failures return 400 status codes with clear error text about which rule was violated (type, extension, or size). The server validation functions are composable and testable in isolation.

The implementation uses the native HTML `accept` attribute to pre-filter the file picker UI, reducing user friction before validation runs. For multi-file uploads, the loop validates each file individually and stops accepting files on the first validation failure, preventing partial uploads.

<details>
<summary>Issues (3)</summary>

1. **MIME type and extension lists duplicated** — The whitelist appears in both `DiasporaForm.tsx` and `upload-diaspora-file/route.ts`. If the whitelist changes in the future, both files must be updated; misalignment would silently allow invalid files server-side. Consider extracting to a shared constants file or environment variable.

2. **Multi-file validation stops at first error** — When multiple files are selected and one fails validation, the entire selection is rejected and the input cleared. This prevents users from seeing all invalid files in one go. Users uploading e.g. 5 files, with one invalid, must re-add all files after seeing the error. A batch-mode error showing all invalid files would improve UX, though this is a minor friction point.

3. **Error state cleared on input focus** — The `setXxxError("")` calls on `onChange` mean a validation error is cleared as soon as the user interacts with the input again. This is good for UX (errors don't persist after the user corrects them), but it also means the client error state cannot be relied on for UI logic. The error is a transient signal, not persisted state.

</details>

<details>
<summary>Details</summary>

### MIME type and extension validation on both tiers

The server uses two independent validation checks: `validateFileType()` inspects the browser-advertised MIME type, and `validateFileExtension()` checks the file name suffix. This defense-in-depth approach catches misnamed files (e.g., a PDF renamed to `.txt`) and resists MIME type spoofing. The client performs identical checks before upload, preventing wasted round-trips for invalid files. Extension matching is case-insensitive, so `.PDF` and `.pdf` are equivalent.

### File size limit enforcement

Both tiers enforce the 10MB limit (10,485,760 bytes). Client error messages include the actual file size in megabytes (e.g., "File size exceeds 10MB limit (15.23MB)") for diagnostic clarity; the server uses a generic message.

### Single vs. multi-file upload handling

Business plan uploads accept a single file; other documents allow multiple. Both validate on file selection and reject the entire selection on validation failure. Input is cleared via `e.target.value = ""` to prevent the browser from showing invalid files as selected. Valid files are added to form state, and users can add more files in subsequent selections.

### Error messaging and user feedback

Errors display inline below the input in red text with a ❌ emoji, distinguishing them from successful selections (📎 in gray). The business plan error message is static; the other documents message includes the file name for clarity in multi-file scenarios.

### Missing test coverage

The build passes with zero TypeScript errors. However, file validation logic is not covered by explicit test cases. Unverified scenarios: MIME type edge cases (uppercase MIME types, OS-specific variations), extension parsing for files with no extension or multiple dots, boundary conditions at exactly 10MB, and server-side upload failures after validation passes. The form submission flow does check `if (!res.ok)` before using the response, so invalid server responses won't corrupt state, but edge cases are not tested.

### Behavioral gap in multi-file validation

When multiple files are selected and one fails validation, all files are rejected. Users don't see which files would have been accepted; they must re-select valid files after correcting the invalid one. This is safe (rejecting uncertain state is better than silently accepting some files) but adds friction to multi-file uploads with mixed validity.

</details>

<details>
<summary>File map</summary>

- `website/app/api/upload-diaspora-file/route.ts` — Added constants for MIME types, extensions, and 10MB limit; added three validation functions (`validateFileType`, `validateFileExtension`, `validateFileSize`); integrated validation into the POST handler with specific error messages for each rule.
- `website/components/DiasporaForm.tsx` — Added error state variables for business plan and other documents; added MIME type and size limit constants; added two validation functions mirroring the server (`validateBusinessPlanFile`, `validateOtherDocumentsFile`); updated file input handlers to validate on change and display errors inline; updated help text to specify allowed formats and 10MB limit.

Full diff: `git show HEAD`

</details>
