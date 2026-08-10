import { fetches } from "./githubApi.js";



export async function Info(username){
    const [profile, repos] = await fetches(username);
    // console.log(profile);
    // console.log(repos);
    return [profile, repos]
}

export async function profileInfo(profile){
    
    const { avatar_url, name, login , bio , company , location , followers, following, public_repos, created_at, html_url } = profile;
    const showBio = bio || "not provided";
    const showCompany = company || "not provided";
    const showLocation = location || "not provided";

    return { avatar_url, name, login , showBio , showCompany , showLocation , followers, following, public_repos, created_at, html_url }
}

export async function reposInfo(repos){
    
    //For Number of repositories returned by the API
    const numberOfRepos = repos.length;
    //For Total stars across the returned repositories
    const totalStars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0);
    //For Total forks across the returned repositories
    const totalForks = repos.reduce((acc, repo) => acc + repo.forks_count, 0);
    //For Most frequently used programming language
    const languageCount = new Map();

    repos.forEach(repo => {
        if(repo.language){
            const count = languageCount.get(repo.language) || 0;
            languageCount.set(repo.language, count + 1);
        };
    });
    let usedLanguage = "";
    let max = 0;
    languageCount.forEach((count, language) => {
        if(count > max){
            max = count;
            usedLanguage = language;
        }
    });
    const mostUsedLanguage = usedLanguage || "not provided";

    //For A list of the distinct programming languages used
    const languages = [];
    repos.forEach((repo) => {
        if(repo.language){
            languages.push(repo.language);
        }
    });
    const uniqueLanguages = new Set(languages) || "not provided";



    return { numberOfRepos, totalStars, totalForks, mostUsedLanguage, uniqueLanguages}
}

export async function notForked(repos){
    const notForked = repos.filter(repo => !repo.fork);
    return notForked;
}

export async function atLeatOneStar(repos){
    const atleatOneStar = repos.filter(repo => repo.stargazers_count >= 1);
    return atleatOneStar;
}

export async function sortByStars(repos){
    const starSorted = [...repos].sort((a,b) => b.stargazers_count - a.stargazers_count);
    const mostStarred = starSorted[0];
    const fiveMostStarred = starSorted.slice(0,4);
    return {starSorted, mostStarred, fiveMostStarred};
}

export async function sortByName(repos){
    // To sort repositories by name
    const newRepos = [...repos].sort((a, b) => a.name.localeCompare(b.name));  
    return newRepos;
}

export async function sortByRecentUpdate(repos){
    // To sort repositories by most recently updated
    const mostRecentlyUpdated = [...repos].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
    return mostRecentlyUpdated;
}

export async function reposAge(repos){
    const reposage = new Map();
    repos.forEach((repo) => {
        const years = (new Date() - new Date(repo.created_at)) / (1000 * 60 * 60 * 24 * 365.25);
        reposage.set(repo.name, years );
    });
    return reposage;
};

export async function accountAge(profile){
    const years = Math.floor((new Date() - new Date(profile.created_at)) / (1000 * 60 * 60 * 24 * 365.25));
    return years;
}



export async function displayProfileInfo(element1, accountAge, profile, name, login , showBio , showCompany , showLocation , followers, following, public_repos, created_at, html_url){
    const ageOfAccount = await accountAge(profile);
    element1.textContent = `-------------------------------------------------
Profile Information:
Developer: ${name} (@${login})
Location: ${showLocation}
Followers: ${followers}
Following: ${following}
Bio: ${showBio}
Company: ${showCompany}
Public repositories: ${public_repos}
Member since: ${new Date(created_at).toLocaleDateString()}
Account age: approximately ${ageOfAccount} years
Profile URL: ${html_url}
--------------------------------------------------`;
}

export async function displayRepoInfo(element2,numberOfRepos, totalStars, totalForks, mostUsedLanguage, uniqueLanguages, mostStarred, fiveMostStarred){
    element2.textContent = `-------------------------------------------------
Repository Information:
Total Repositories: ${numberOfRepos}
Total Stars: ${totalStars}
Total Forks: ${totalForks}
Most Used Language: ${mostUsedLanguage}
Unique Languages: ${[...uniqueLanguages].join(", ")}
Most Starred Repository: ${mostStarred.name} with ${mostStarred.stargazers_count} stars
Five Most Starred Repositories: ${fiveMostStarred.map((repo,index) => `\n ${index + 1}. ${repo.name} : ${repo.stargazers_count} stars`)}
--------------------------------------------------`;
}






// Developer: Example Developer (@example)
// Location: Addis Ababa
// Followers: 340
// Following: 120
// Public repositories: 42
// Member since: 2020
// Account age: approximately 6 years