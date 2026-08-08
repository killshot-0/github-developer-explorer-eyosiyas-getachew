

export async function fetches(username){
    const [profile, repos] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos`)
    ]);
    
    if(!profile.ok || !repos.ok){
        throw new Error(`HTTP error! status: ${profile.status} or ${repos.status}`);
    }
    return [await profile.json(), await repos.json()];
}

// export async function profileToJson(username) {
//     const response = await fetch(`https://api.github.com/users/${username}`);
//     if(!response.ok){
//         throw new Error(`HTTP error! status: ${response.status}`);
//     }else{
//         return await response.json();
//     }
// }

// export async function reposToJson(username){
//     const response = await fetch(`https://api.github.com/users/${username}/repos`);
//     if(!response.ok){
//         throw new Error(`HTTP error! status: ${response.status}`);
//     }else{
//         return await response.json();
//     }
// }