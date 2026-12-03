# Backend Development Lab

GitHub-ready practical programs based on the uploaded Lab Programs.pdf.

| No. | Practical | Technology |
|---|---|---|
| 01 | User List API | Flask |
| 02 | Student Registration API | Flask, HTML |
| 03 | Student CRUD – Insert and Fetch | Flask, SQLite |
| 04 | Student CRUD – Update and Delete | Flask, SQLite |
| 05 | Product API | Node.js, Express |
| 06 | Middleware and Validation | Node.js, Express |
| 07 | Task Manager API | Node.js, Express |
| 08 | Login API | Node.js, Express |
| 09 | Weather API Integration | Express, Axios, Open-Meteo |
| 10 | n8n Webhook Workflow | Express, Axios, n8n |
| 11 | Simple Shopping Cart / Orders | Node.js, Express |
| 12 | Improve API Response Format | Node.js, Express |
| 13 | AI-Assisted Shopping Cart | Express, OpenAI API |
| 14 | Deploy Backend API | Deployment guide |

## Important source note
The PDF overview explicitly lists practicals 1–12 and 14, but does not show a separately numbered Program 13. The PDF contains a supplemental AI-assisted shopping-cart example near the end; it is included here as Program 13 to keep the repository organized into 14 folders. Program 12 is a straightforward example for the listed “Improve API using AI” task because the PDF gives the task but no complete implementation. Program 14 is a deployment checklist because the PDF gives the task but no code.

## Run a program
Open the required program folder in VS Code and follow its README.md.

- Programs 01–04: `python -m pip install -r requirements.txt`, then `python app.py`
- Programs 05–14: `npm install`, then `npm start`
- Program 10 additionally requires n8n.
- Program 13 requires an OpenAI API key in a local `.env` file.

Never upload `.env`, passwords, or API keys to GitHub.

## Upload to GitHub
Create a repository on GitHub, then upload the contents of this folder. Or use:

```bash
git init
git add .
git commit -m "Add backend development lab programs"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```
