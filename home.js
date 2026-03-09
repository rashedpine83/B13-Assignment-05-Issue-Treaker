
//Spinner
const showLoader = () => {
    document.getElementById("spiner").classList.remove("hidden");
};

const hideLoader = () => {
    document.getElementById("spiner").classList.add("hidden");
};

// set Active button
function removeActive(){
    const buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(btn => {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-soft");
    });
};

function setActive(button){
    removeActive();

    button.classList.remove("btn-soft");
    button.classList.add("btn-primary");
};


// API fetch and Total issue count
let allCards = [];
showLoader()
fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
   
    .then((res) => res.json())
    .then(jsonData => {

        allCards = jsonData.data;
        displayCard(allCards); 

        const issueCount = document.getElementById("issue-count")
        issueCount.innerText = allCards.length;
        hideLoader()
    });


// filter cards by status
const filterStatus = (status) => {

    let filteredCards;

    if(status === "all"){
        filteredCards = allCards;
    }
    else{
        filteredCards = allCards.filter(card =>
            card.status.toLowerCase() === status.toLowerCase()
        );
    }

    displayCard(filteredCards);

    const issueCount = document.getElementById("issue-count");
    issueCount.innerText = filteredCards.length;
    console.log(allCards);
};



// loop in all cards
const displayCard = (cards) => {
   
    const cardContainer = document.getElementById('card-container');
    cardContainer.innerHTML = "";

    // Change border top color and btn style by status close or open
    cards.forEach(card => {
            let borderTopColor = "";
            let lowBtnBg = "";
            let lowBtnText = "";
            let checkBox = "";

        if(card.status.toLowerCase() === "closed"){
            borderTopColor = "border-[#A855F7]";
            lowBtnBg = "bg-[#EEEFF2]";
            lowBtnText = "text-[#9CA3AF]";
            checkBox =  `<img src="./images/Closed- Status .png" alt="">`;
        }
        else{
            borderTopColor = "border-[#00A96E]";
            lowBtnBg = "bg-[#FECACA]";
            lowBtnText = "text-[#EF4444]";
            checkBox = `<img src="./images/Open-Status.png" alt="">`;
        };


        //Change label btn Dynamically
        let labelsHTML = "";
        card.labels.forEach(label => {

    if(label === "bug"){
        labelsHTML += `
        <button class="btn text-[#EF4444] text-[12px] rounded-full bg-[#FECACA] border border-[#EF4444]">
        <i class="fa-solid fa-bug"></i> BUG
        </button>`;
    }

    else if(label === "help wanted"){
        labelsHTML += `
        <button class="btn text-[#D97706] text-[12px] rounded-full bg-[#FDE68A] border border-[#D97706]">
        <i class="fa-solid fa-life-ring"></i> HELP WANTED
        </button>`;
    }

    else if(label === "enhancement"){
        labelsHTML += `
        <button class="btn text-[#2563EB] text-[12px]  rounded-full bg-[#DBEAFE] border border-[#2563EB]">
        ENHANCEMENT
        </button>`;
    }

    else if(label === "documentation"){
        labelsHTML += `
        <button class="btn text-[#059669] text-[12px]  rounded-full bg-[#D1FAE5] border border-[#059669]">
        DOCUMENTATION
        </button>`;
    }

    else if(label === "good first issue"){
        labelsHTML += `
        <button class="btn text-[#7C3AED] text-[12px]  rounded-full bg-[#EDE9FE] border border-[#7C3AED]">
        GOOD FIRST ISSUE
        </button>`;
    }

    });
        
    // Created full card Dynamically
        const div = document.createElement("div"); 
        div.classList.add("p-4", "rounded-md", "mb-4"); 

        div.innerHTML = `<div onclick="cardDetail('${card.id}')" class="card cursor-pointer h-full space-y-5 p-5 shadow-[0px_4px_10px_rgba(0,0,0,0.25)] rounded-md border-t-[5px] ${borderTopColor}">
            <div class="flex justify-between mb-2 space-y-5">
                <button>${checkBox}</button>
                <button type="submit" class="btn px-10 ${lowBtnText} rounded-full ${lowBtnBg}">${card.priority}</button> 
            </div>
            <div class="space-y-4 mb-2">
                <p class="font-semibold text-[14px] ">${card.title}</p>
                <p class="line-clamp-2 text-[12px] text-[#64748B]">${card.description}</p>
            </div>
            <div class="flex justify-start gap-2 my-4">${labelsHTML}</div>
            <hr class="border-gray-300 mb-2">
            <div>
                <p class="text-[14px] text-[#64748B]">#${card.id} by ${card.author}</p>
                <p class="text-[14px] text-[#64748B]">${card.createdAt}</p>
            </div>
            </div>
        `;

        cardContainer.append(div);
    });

};

// Created search btn Dynamically
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();

    const filteredCards = allCards.filter(card =>
        card.title.toLowerCase().includes(searchText)
    );

    displayCard(filteredCards);

    const issueCount = document.getElementById("issue-count");
    issueCount.innerText = filteredCards.length;
});

const cardDetail = async (id) => {
     showLoader();
    const url = `https://phi-lab-server.vercel.app/api/v1/lab/issues`;

    const res = await fetch(url);
    const resData = await res.json();

    const issue = resData.data.find(item => item.id == id);
     hideLoader();
    displayModal(issue);
};

const displayModal = (issue) => {

    const modalContent = document.getElementById("modal-content");

    

    modalContent.innerHTML = `
                <div class="space-y-6">
                    <h3 class="text-lg font-bold">${issue.title}</h3>
                    <div class="flex flex-col sm:flex-row sm:items-center gap-3">
                        <button class="btn btn-success text-white rounded-full btn-sm">Opened</button>
                        <ul class="flex text-[#64748B] text-xs list-disc pl-5 gap-6">
                            <li>Opened by ${issue.author}</li>
                            <li>${issue.createdAt}</li>
                        </ul>
                    </div>
                    <div class="flex flex-wrap gap-3">
                        <button class="btn text-[#EF4444] text-xs rounded-full bg-[#FECACA] border border-[#EF4444]"><i class="fa-solid fa-bug"></i> BUG</button>
    
                        <button class="btn text-[#D97706] text-xs rounded-full bg-[#FDE68A] border border-[#D97706]"><i class="fa-solid fa-life-ring"></i> HELP WANTED</button>
                    </div>
                    <p class="text-sm text-gray-600">${issue.description}</p>
                    <div class="flex flex-col sm:flex-row justify-start gap-20">
                        <div>
                            <p class="text-gray-500 text-sm">Assignee:</p>
                            <p class="font-medium">${issue.assignee || "No Assignee"}</p>
                        </div>
                        <div>
                            <p class="text-gray-500 text-sm mb-1">Priority:</p>
                            <button class="btn btn-sm text-white rounded-full bg-red-500">${issue.priority}</button>
                        </div>
    
                    </div>
                    <div class="modal-action">
                    <form method="dialog">
                        <button class="btn btn-primary">Close</button>
                    </form>
                </div>
    `;

    document.getElementById("show_modal").showModal();
};






