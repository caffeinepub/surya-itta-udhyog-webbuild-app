# Specification

## Summary
**Goal:** Rebrand the existing single-page site into an English-language company profile for “SURYA ITTA UDHYOG (Manufacturing)”, with brick/manufacturing-themed design, product showcase, online orders, payments info, and public comments backed by a single Motoko actor.

**Planned changes:**
- Replace all restaurant/“Delight Go” branding and copy with “SURYA ITTA UDHYOG” manufacturing company content in English across header/hero/sections/footer.
- Apply a consistent brick/manufacturing visual theme (earthy/terracotta/industrial palette; avoid blue/purple) across all sections, cards, and forms.
- Create/update single-page sections with sticky navigation and smooth scrolling: About Company, Vision & Mission, Opportunity, CSR Activity, Careers, Products (with “No 1 quality of brick” and an image), Orders (offline instructions + online order form), Payments (Bank Details block + eSewa informational block), Contact/Company Details, and Comments.
- Add a Contact/Company Details section (and footer details) showing exactly: VAT No 301579449; Address: Vageshwari TitraunaParsagadhi; Effective Registration Date: 2060.09.09; Owner: SINGHASAN SHAH TELI; Phone: 9855027581; Email: SURYAITTA@GMAIL.COM; Accountant: Shyam Mandal (with tel/mailto links).
- Implement online Orders: frontend form validation + submit to backend for storage + success state; include an offline-order info block referencing phone ordering (9855027581).
- Implement public Comments: frontend form + list of recent comments loaded from backend (newest first after refresh) with basic validation.
- Backend (single Motoko actor): add stable storage and public methods to create/list Orders and Comments for use by the frontend canister interface.
- Add and reference generated static images (logo, hero background, product image, eSewa visual) under `frontend/public/assets/generated`.

**User-visible outcome:** Visitors can browse the SURYA ITTA UDHYOG company profile and sections, view a brick product showcase, place an online order (or follow offline ordering instructions), see bank/eSewa payment instructions, and submit/read public comments.
