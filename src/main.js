async function CalcSHA256(text){
    const Encode = new TextEncoder();
    const data = Encode.encode(text);
    const ResultHash = await crypto.subtle.digest('SHA-256', data);

    const ArrHash = Array.from(new Uint8Array(ResultHash));
    const HexHash = ArrHash.map(byte => byte.toString(16).padStart(2, '0')).join('');

    return HexHash;
}


function currentBrowser(){
    if (navigator.userAgent.includes("Chrome")){
        cBrow = "chrome";
    } else if (navigator.userAgent.includes("Mozilla")){
        cBrow = "browser";
    } else {
        console.error("Invalid Browser");
    }

    return cBrow;
}

async function currentLink(){
    let curBrowse = currentBrowser();
    if (curBrowse === "chrome"){
        const queryOpt = { active: true, lastFocusedWindow: true };
        let [tabs] = await chrome.tabs.query(queryOpt);
        tab = tabs.url;
        console.log(tab);
    } else {
        browser.tabs.query({currentWindow: true, active: true})
        .then((tabs) => {
            let tab = tabs[0].url;
            console.log(tab);
        })
    }

    return tab;
}

async function checkCurrentLink(){
    let LocationOpt = await currentLink();
    console.log(LocationOpt);
    CalcSHA256(LocationOpt).then(hashLocation => {
        window.open("https://www.virustotal.com/gui/url/"+hashLocation)
    })
}

let ActiBut = document.getElementById("activate-button");
ActiBut?.addEventListener("click", () => {
    checkCurrentLink();
});