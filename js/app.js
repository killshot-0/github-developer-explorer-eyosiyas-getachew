import { Info, profileInfo, reposInfo, sortByName, sortByStars, sortByRecentUpdate, notForked, atLeatOneStar, accountAge, accountAge } from "./ui.js";

const username = "killshot-0";

console.log("Hello World!");



const [profile, repos] = await Info(username);


const { avatar_url, name, login , showBio , showCompany , showLocation , followers, following, public_repos, created_at, html_url } = await profileInfo(profile);

const { numberOfRepos, totalStars, totalForks, mostUsedLanguage, uniqueLanguages} = await reposInfo(repos);

const sortedRepos = await sortByName(repos);

const {starredRepos, mostStarred, fiveMostStarred} = await sortByStars(repos);

const mostRecentlyUpdated = await sortByRecentUpdate(repos);

const notForkedRepos = await notForked(repos);

const atleatOneStar = await atLeatOneStar(repos);

const accountAge = await accountAge(repos);