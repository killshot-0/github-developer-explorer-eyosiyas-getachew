import { Info, profileInfo, reposInfo, sortByName, sortByStars, sortByRecentUpdate, notForked, atLeatOneStar, reposAge, 
    accountAge, displayProfileInfo, displayRepoInfo } from "./ui.js";


console.log("Hello World!");






const element1 = document.getElementById("profile");
const element2 = document.getElementById("repos");
const userInput = document.getElementById("username");
const button = document.getElementById("fetchButton");
const avatar = document.getElementById("avatar");
const starButton = document.getElementById("star");
const nameButton = document.getElementById("name");
const recentButton = document.getElementById("recent");
const notForksButton = document.getElementById("notForks");
const oneStarButton = document.getElementById("oneStar");
const nameFiltered = document.getElementById("sortedName");
const starFiltered = document.getElementById("sortedStars");
const recentFiltered = document.getElementById("sortedRecent");
const notForkedFiltered = document.getElementById("shownotForks");
const atLeastOneStarFiltered = document.getElementById("showOneStar");


button.addEventListener("click", async () => {
    element1.textContent = "Loading developer information...";
    element2.textContent = "";
    avatar.style.display = "none";
    starFiltered.textContent = "";
    nameFiltered.textContent = "";
    recentFiltered.textContent = "";
    notForkedFiltered.textContent = "";
    atLeastOneStarFiltered.textContent = "";
    
    const username = userInput.value.trim();
    if (!username) {
        element1.textContent = "Please enter a Valid username.";
        element2.textContent = "";
        avatar.style.display = "none";
        return;
    }
    try {

        const [profile, repos] = await Info(username);

        const { avatar_url, name, login , showBio , showCompany , showLocation , followers, following, public_repos, created_at, html_url } = await profileInfo(profile);

        avatar.src = avatar_url;
        avatar.style.display = "block";

        const { numberOfRepos, totalStars, totalForks, mostUsedLanguage, uniqueLanguages} = await reposInfo(repos);

        const sortedRepos = await sortByName(repos);

        const {starSorted, mostStarred, fiveMostStarred} = await sortByStars(repos);

        const mostRecentlyUpdated = await sortByRecentUpdate(repos);

        const notForkedRepos = await notForked(repos);

        const atleatOneStar = await atLeatOneStar(repos);

        const ageOfRepos = await reposAge(repos);
        
        displayProfileInfo(element1, accountAge, profile,name, login , showBio , showCompany , showLocation , followers, following, public_repos, created_at, html_url);
        displayRepoInfo(element2, numberOfRepos, totalStars, totalForks, mostUsedLanguage, uniqueLanguages, mostStarred, fiveMostStarred);

        starButton.addEventListener("click", () => {
            starFiltered.textContent = `Sorted By Stars:
            ${starSorted.map((repo,index) => `\n${index + 1}. ${repo.name} : ${repo.stargazers_count} stars`).join("")}`;
        });
        nameButton.addEventListener("click", () => {
            nameFiltered.textContent = `Sorted By Name:
            ${sortedRepos.map((repo,index) => `\n${index + 1}. ${repo.name}`).join("")}`;
        });
        recentButton.addEventListener("click", () => {
            recentFiltered.textContent = `Sorted By Recent Update:
            ${mostRecentlyUpdated.map((repo,index) => `\n${index + 1}. ${repo.name} : ${new Date(repo.updated_at).toLocaleDateString()}`).join("")}`;
        });
        notForksButton.addEventListener("click", () => {
            notForkedFiltered.textContent = `Repos that are not forks:
            ${notForkedRepos.map((repo,index) => `\n${index + 1}. ${repo.name} `).join("")}`;
        });
        oneStarButton.addEventListener("click", () => {
            atLeastOneStarFiltered.textContent = `Repos that have at least one star:
            ${atleatOneStar.map((repo,index) => `\n${index + 1}. ${repo.name} : ${repo.stargazers_count} stars`).join("")}`;
        });
        
        

    } catch (error) {
        element1.textContent = "Couldn\'t get user information. Please check the username and try again.";
        element2.textContent = "";
        avatar.style.display = "none";
        starFiltered.textContent = "";
        nameFiltered.textContent = "";
        recentFiltered.textContent = "";
        notForkedFiltered.textContent = "";
        atLeastOneStarFiltered.textContent = "";
        return;
    }

    });



