function showMessage() {
    alert("Quiz Module coming soon! 🧠");
}

function openLogin() {
    alert("Login & Registration Module coming soon! 🔐");
}
function saveBookmark(title, description, page) {

    let bookmarks =
        JSON.parse(localStorage.getItem("bharatBookmarks")) || [];

    const alreadySaved = bookmarks.some(
        item => item.page === page
    );

    if (alreadySaved) {
        alert("Already bookmarked! 🔖");
        return;
    }

    bookmarks.push({
        title: title,
        description: description,
        page: page
    });

    localStorage.setItem(
        "bharatBookmarks",
        JSON.stringify(bookmarks)
    );

    alert("Topic bookmarked successfully! 🔖");
}
document.addEventListener("DOMContentLoaded", function () {

    const page = window.location.pathname.split("/").pop();

    const bookmarkData = {

        "indus.html": {
            title: "Indus Valley Civilization",
            description: "Learn about the Indus Valley Civilization, its cities, culture and achievements."
        },

        "vedic.html": {
            title: "Vedic Period",
            description: "Learn about the Vedic Period, society, culture and important developments."
        },

        "mahajanapadas.html": {
            title: "Mahajanapadas",
            description: "Explore the sixteen Mahajanapadas of ancient India."
        },

        "maurya.html": {
            title: "Maurya Empire",
            description: "Learn about Chandragupta Maurya, Bindusara and Ashoka."
        },

        "shunga.html": {
            title: "Shunga Dynasty",
            description: "Explore the Shunga Dynasty and its contribution to ancient India."
        },

        "satavahana.html": {
            title: "Satavahana Dynasty",
            description: "Learn about the Satavahana rulers, culture and trade."
        },

        "kushan.html": {
            title: "Kushan Empire",
            description: "Explore the Kushan Empire, Kanishka and Gandhara culture."
        },

        "gupta.html": {
            title: "Gupta Empire",
            description: "Learn about the Gupta Empire, rulers, science, literature and culture."
        },

        "modern.html": {
            title: "Modern India",
            description: "Explore British rule, the freedom movement and India's independence."
        },

        "mughal.html": {
            title: "Mughal Empire",
            description: "Learn about the Mughal Empire, its rulers, culture and architecture."
        },

        "maratha.html": {
            title: "Maratha Empire",
            description: "Explore the Maratha Empire and its important rulers and achievements."
        },

        "vijayanagara.html": {
            title: "Vijayanagara Empire",
            description: "Learn about the Vijayanagara Empire, culture and architecture."
        },

        "sikh-empire.html": {
            title: "Sikh Empire",
            description: "Explore the Sikh Empire and Maharaja Ranjit Singh."
        }
    };

    const data = bookmarkData[page];

    if (!data) return;

    // Don't create another button if one already exists
    if (document.querySelector(".bookmark-btn")) return;

    const button = document.createElement("button");

    button.className = "bookmark-btn";
    button.textContent = "🔖 Bookmark";

    button.onclick = function () {
        saveBookmark(
            data.title,
            data.description,
            page
        );
    };

    const heading = document.querySelector("h1");

    if (heading) {
        heading.insertAdjacentElement("afterend", button);
    }

});