Eyosiyas Getachew Mekonnen AI-Powered Backend Development - Cohort 1

Project Name : GitHub Developer Explorer

Description: This project is an explorer that fetches data about a developer from their username such as name, repos, location and the such.


API endpoint used are:
 - https://api.github.com/users/"username"
 - https://api.github.com/users/"username"/repos


Features : 
- Provides user profile such as name, avatar, location, company and such.
- Provides the repositories that the user has created.
- Repository statistics such as total stars, total forks, languages and such.
- Filters to sort by name, stars and most recently updated; and show repos that are forks and those that have at least one star.


The folder structure looks like this graphically:
📦github-developer-explorer
 ┣ 📂.git
 ┣ 📂js
 ┃ ┣ 📜analytics.js
 ┃ ┣ 📜app.js
 ┃ ┣ 📜githubApi.js
 ┃ ┗ 📜ui.js
 ┣ 📜index.css
 ┣ 📜index.html
 ┣ 📜package.json
 ┗ 📜README.md


The app.js is located inside the js folder located at the root. The running instruction is "node js/app.js".