const register = async () => {
    let username = document.querySelector("#username").value;
    let email = document.querySelector("#email").value;
    let password = document.querySelector("#password").value;

    let newUser = {
        username,
        email,
        password
    }

    //Anropa API för att skapa användare

    await axios.post("http://localhost:1337/api/auth/local/register", newUser);
    console.log("User created!")
}

const login = async () => {
 
    let identifier = document.querySelector("#identifier").value;
    let password = document.querySelector("#passwordLogin").value;

    const loginUser = {
        identifier,
        password
    }

    let response = await axios.post("http://localhost:1337/api/auth/local/", loginUser)

    localStorage.setItem("token", response.data.jwt)
    renderStartPage();
}

const renderStartPage = async () => {

    //Hämta samtliga site-settings
    let settings = await axios.get("http://localhost:1337/api/site-setting");

    //Tillämpa tema baserat på site-settings
    document.body.classList.add(settings.data.data.theme);

    //Visar hero-image baserat på site-settings
    if(!settings.data.data.showHeroImage){
        document.querySelector("#hero-image").style.display = "none";
    }

    //Se om användare är inloggad

    let response = await axios.get("http://localhost:1337/api/users/me", {
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    });

    console.log(response);
    
    if(response.status === 200){
        document.querySelector("#welcomeText").innerHTML = `
        <h3>Välkommen, ${response.data.username} !</h3>`
    }
}

const uploadFile = async () => {
    let imageFiles = document.querySelector("#file").files
    let formData = new FormData();
    formData.append("files", imageFiles[0])
    await axios.post("http://localhost:1337/api/upload/",formData);
}


renderStartPage();

document.querySelector("#registerBtn").addEventListener("click", register)
document.querySelector("#loginBtn").addEventListener("click", login)
document.querySelector("#upload").addEventListener("click", uploadFile)
