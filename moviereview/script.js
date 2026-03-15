const api_key= "6a954afb";
const input= document.getElementById("moviename");
const button= document.getElementById("fetchbtn");
const poster=document.getElementById("poster");
const info=document.querySelector(".info");
const errorEl=document.querySelector(".error");

const showError= (msg)=>{
    errorEl.textContent=msg;
};

const clearUI=()=>{
    showError("");
    poster.style.display="none";
    info.innerHTML="";
};

async function fetchmovie() {
    clearUI();
    const name= input.value.trim();
    if(!name){
        showError("Please enter a movie name");
        return;
    }
    const url= `https://www.omdbapi.com/?apikey=${api_key}&t=${encodeURIComponent(name)}&plot=short`;
    
    try{
        const res= await fetch(url,{cache: "no-store"});
        const text= await res.text();
        let data;
        try{
            data=JSON.parse(text);
        }
        catch{
            throw new Error("Bad response from server");
        }
        if(!res.ok || data.Response=== "False"){
            throw new Error(data.Error || `HTTP ${res.status}`);
        }
        if(data.Poster && data.Poster !== "N/A"){
            poster.src= data.Poster;  
            poster.style.display="block";
        }
        console.log(data);
        info.innerHTML=`
        <strong>${data.Title || "-"}</strong> (${data.Year || "-"})<br>
        IMDB: ${data.imdbRating || "-"}<br>
        Genre:${data.Genre || "-"}<br>
        Language:${data.Language || "-"}<br>
        Plot:${data.Plot || "-"}`;
    }
    catch(err){
        showError(err.message || "something went wrong");
        console.error(err);
    }
}
button.addEventListener("click", fetchmovie);
input.addEventListener("keydown",(e)=>e.key === "Enter" && fetchmovie());
