/* ---------- PRESIDENTS INFO ---------- */
const presidentsInfo = {
    pres1: "Abdirahman Ahmed Ali: First transitional president after independence declaration. Focused on stabilization and government setup.",
    pres2: "Mohamed Haji Ibrahim Egal: Served 1993-2002. Implemented democratic structures and improved security.",
    pres3: "Dahir Riyale Kahin: Served 2002-2010. Worked on economic growth and international recognition efforts.",
    pres4: "Ahmed Mohamed Mohamoud: Served 2010-2017. Developed infrastructure and education programs.",
    pres5: "Muse Bihi Abdi: Current president (2017-2025). Focused on security, development, and modernization.",
    pres6: "Future President: Placeholder for the next elected president. Will continue efforts to strengthen Somaliland’s growth and stability."
};

function showInfo(presId){
    const display = document.getElementById('infoDisplay');
    if(display) display.textContent = presidentsInfo[presId];
}

/* ---------- CULTURE INFO ---------- */
const cultureInfo = {
    music: "Somaliland music blends traditional Somali melodies with modern rhythms. Instruments include drums and the oud.",
    poetry: "Poetry is a cornerstone of Somali culture. Poets play an important role in social and political life.",
    clothes: "Traditional clothes include colorful dresses for women and macawiis (sarongs) for men, often worn during ceremonies.",
    dance: "Traditional dances are performed at weddings and celebrations, reflecting Somaliland’s rich heritage."
};

function showCulture(type){
    const display = document.getElementById('infoDisplay');
    if(display) display.textContent = cultureInfo[type];
}

/* ---------- FOOD INFO ---------- */
const foodInfo = {
    camelMilk: "Camel milk is a staple drink in Somaliland, known for its nutritional value and unique taste.",
    sambusa: "Sambusa is a deep-fried pastry filled with meat or vegetables, popular during Ramadan and celebrations.",
    bariis: "Bariis is a spiced rice dish often served with meat or vegetables, a common meal for families.",
    canjeero: "Canjeero is a type of sour flatbread eaten for breakfast, often with tea or stew."
};

function showFood(type){
    const display = document.getElementById('foodDisplay');
    if(display) display.textContent = foodInfo[type];
}

/* ---------- TRAVEL INFO (Optional Tips / Facts) ---------- */
const travelFacts = [
    "Hargeisa is the capital city of Somaliland.",
    "Laas Geel is famous for 5,000-year-old rock paintings.",
    "Camel milk is a popular local drink.",
    "Independence Day is celebrated on May 18.",
    "Somaliland is known for its colorful markets and stable governance."
];

function showTravelFact(){
    const display = document.getElementById('factDisplay');
    if(display){
        const index = Math.floor(Math.random() * travelFacts.length);
        display.textContent = travelFacts[index];
    }
}
