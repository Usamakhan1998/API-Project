
function getUserName() {
    const githubUserName = document.getElementById('userName').value;
    console.log(githubUserName);
    githubUSerInfo(githubUserName);
}

async function githubUSerInfo(user) {
    const userInfo = await fetch(`https://api.github.com/users/${user}`);
    // console.log(userInfo)
    if (userInfo.ok) {
        const user = await userInfo.json()
        console.log(user)
        const userName = user.name;
        const userID = user.id;
        const userURL = user.html_url;
        const userType = user.type
        const userImage = user.avatar_url;
        setDataInCard(userName, userID, userURL, userType, userImage);
    }
    else{
        alert("User Not Found")
    }
}

 function setDataInCard(userName, userID, userURL, userType, userImage) {
      const cardHTML = `
        <div class="card">
          <img src="${userImage}" alt="Avatar">
          <h2>${userName}</h2>
          <p><strong>ID:</strong> ${userID}</p>
          <p><strong>Type:</strong> ${userType}</p>
          <p><strong>Profile:</strong> <a href="${userURL}" target="_blank">${userURL}</a></p>
        </div>
      `;
      document.getElementById("cardContainer").innerHTML = cardHTML;
    }