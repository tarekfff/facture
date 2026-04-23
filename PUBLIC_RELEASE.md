# 🚀 Public Release Checklist for Factur

Before you make this repository public on GitHub, follow these steps to ensure everything is professional and secure.

## 1. Clean Up Personal Information
Check `app/generateExcel.js` and other files for any hardcoded personal data that you don't want the whole world to see (e.g., your real NIF, Phone Number, or Address).
- [ ] Replace hardcoded business details with placeholders or make them configurable.
- [ ] Check for any `.env` files or secret keys (though this app seems to be local-only).

## 2. GitHub Repository Setup
- [ ] Create a new repository on GitHub.
- [ ] Add a `LICENSE` file (MIT is recommended for open source).
- [ ] Add a `.gitignore` (The project already has one, but ensure `node_modules`, `.expo`, and local DB files are ignored).

## 3. Screenshots (Crucial for Public Projects!)
Potential users and employers want to see what the app looks like before they download it.
- [ ] Take 3 high-quality screenshots:
    - **Home**: Showing the invoice entry form.
    - **History**: Showing the list of saved invoices.
    - **Excel**: A preview of the generated Excel file.
- [ ] Upload these to an `assets/screenshots` folder in your repo.
- [ ] Update the `README.md` to point to these real images instead of placeholders.

## 4. Final Verification
- [ ] Run `npm run lint` (if configured) to check for code quality.
- [ ] Test the app one last time on a real device using `npx expo start`.
- [ ] Ensure the "Excel Sharing" works as expected.

## 5. Metadata Update
- [ ] Update the description in `app.json` and `package.json` to match your new project branding.
- [ ] Check `eas.json` if you plan to use EAS Build for production.

---
**Ready to go?** Run these commands:
```bash
git add .
git commit -m "docs: prepare project for public release"
git push origin main
```
Good luck with your public release! 🚀
