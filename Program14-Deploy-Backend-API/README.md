# Program 14 – Deploy Backend API

The PDF asks you to deploy an API on Render, Vercel, or PythonAnywhere and test all endpoints. This folder provides a practical checklist; hosting is completed in your own account.

## Deploy a Node.js / Express API on Render

1. Push the program folder to GitHub.
2. In Render, create a new Web Service and connect the repository.
3. Set the Root Directory to the program folder, such as `Program05-Product-API`.
4. Build Command: `npm install`.
5. Start Command: `npm start`.
6. In `server.js`, use `const PORT = process.env.PORT || 3000;`.
7. Deploy and open the public URL.
8. Test the routes with a browser or Postman.

## Deploy Flask on PythonAnywhere

1. Upload the Flask program files.
2. Create a virtual environment and install packages from `requirements.txt`.
3. Create a Flask web app in PythonAnywhere.
4. Configure the WSGI file to import the Flask `app` object from `app.py`.
5. Reload the web app.
6. Open the public URL and test the endpoints.

## Final checklist

- [ ] Code pushed to GitHub.
- [ ] Dependencies listed in `package.json` or `requirements.txt`.
- [ ] Hosting environment variables configured.
- [ ] Server starts successfully on the hosting platform.
- [ ] All required API endpoints tested after deployment.

Never upload passwords, API keys, or `.env` files to GitHub.
