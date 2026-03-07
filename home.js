function removeActive(){
    const buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(btn => {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-soft");
    });
}

function setActive(button){
    removeActive();

    button.classList.remove("btn-soft");
    button.classList.add("btn-primary");
}





        let allCards = [];
fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    .then((res) => res.json())
     .then(jsonData => {
        allCards = jsonData.data;
        displayCard(allCards); 
        const issueCount = document.getElementById("issue-count")
        issueCount.innerText = allCards.length;
    });




const displayCard = (cards) => {
    const cardContainer = document.getElementById('card-container');
    cardContainer.innerHTML = "";

    cards.forEach(card => {
            let borderColor = "";
            let lowBtnBg = "";
            let lowBtnText = "";
            let checkBox = ""; 

        if(card.priority === "low"){
            borderColor = "border-[#A855F7]";
             lowBtnBg = "bg-[#EEEFF2]";
             lowBtnText = "text-[#9CA3AF]";
             checkBox =  `<img src="./images/Closed- Status .png" alt="">`;
        }
        else{
            borderColor = "border-[#00A96E]";
             lowBtnBg = "bg-[#FECACA]";
             lowBtnText = "text-[#EF4444]";
             checkBox = `<img src="./images/Open-Status.png" alt="">`;
        }

        const div = document.createElement("div"); 
        div.classList.add("p-4", "rounded-md", "mb-4,"); 

        div.innerHTML = `<div class="card h-full space-y-6 p-5 shadow-[0px_4px_10px_rgba(0,0,0,0.25)] rounded-md border-t-[5px] ${borderColor}">
            <div class="flex justify-between mb-2">
                <button>${checkBox}</button>
                <button type="submit" class="btn px-10 ${lowBtnText} rounded-full ${lowBtnBg}">${card.priority}</button> 
            </div>
            <div class="space-y-2 mb-2">
                <p class="font-semibold">${card.title || "No Title"}</p>
                <p class="line-clamp-2 text-[14px] text-[#64748B]">${card.description || "No Description"}</p>
            </div>
            <div class="flex justify-start gap-2 mb-2">
                <button type="submit" class="btn text-[#EF4444] rounded-full bg-[#FECACA] border border-[#EF4444]">
                    <i class="fa-solid fa-bug" style="color: #EF4444;"></i> BUG
                </button>
                <button type="submit" class="btn text-[#D97706] rounded-full bg-[#FDE68A] border border-[#D97706]">
                    <i class="fa-solid fa-life-ring" style="color: #D97706;"></i> HELP WANTED
                </button>
            </div>
            <hr class="border-gray-300 mb-2">
            <div>
                <p class="text-[14px] text-[#64748B]">#${card.id} by ${card.author || "unknown"}</p>
                <p class="text-[14px] text-[#64748B]">${card.date || "N/A"}</p>
            </div>
            </div>
        `;

        cardContainer.append(div);
    });
};








function filterCards(label, button){
    setActive(button); // Active ক্লাস পরিবর্তন

    if(label === 'all'){
        displayCard(allCards);
    } else {
        const filtered = allCards.filter(card => 
            card.labels.some(l => l.toLowerCase() === label)
        );
        displayCard(filtered);
    }
}