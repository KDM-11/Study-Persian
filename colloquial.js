// ============================================================
//  CONTENT  (the paywall messages. The colloquial sentences
//  themselves live in the database, in the "colloquial" table)
// ============================================================

var messages = {
    loggedout: "Create a free account to unlock the vocabulary page.",
    pending: "Your request is pending. Come back once you have been approved.",
    denied: "Your request was not approved."
};


// ============================================================
//  CODE  (you shouldn't need to change anything below)
// ============================================================

// Runs when the page opens: decides paywall or members
async function loadPage() {
    var status = await getStatus();

    document.getElementById("loading").hidden = true;

    if (status == "approved") {
        document.getElementById("members").hidden = false;
        loadCards();
        return;
    }

    // everyone else sees the paywall
    document.getElementById("paywall").hidden = false;
    document.getElementById("paywall-text").textContent = messages[status];

    // only logged out visitors need the Login/Signup button
    if (status != "loggedout") {
        document.getElementById("paywall-button").hidden = true;
    }
}

// Gets the sentences from the database and puts them on the page
async function loadCards() {
    var result = await db.from("colloquial").select("*").order("id");
    var box = document.getElementById("cards");

    if (result.error) {
        box.textContent = "Could not load the content.";
        return;
    }

    for (var i = 0; i < result.data.length; i++) {
        var row = result.data[i];
        // skip rows that are still blank in the database
        if (row.word || row.english) {
            box.appendChild(makeCard(row));
        }
    }
}

// Makes one card: Persian, pronunciation, English, then casual
function makeCard(row) {
    var card = document.createElement("div");
    card.className = "read-card vocab-card";

    addLine(card, "vocab-word", row.word, true);
    addLine(card, "vocab-pron", row.pron, false);
    addLine(card, "vocab-english", row.english, false);

    if (row.colloquial) {
        var casual = document.createElement("div");
        casual.className = "vocab-casual";
        addLine(casual, "vocab-label", "Casual", false);
        addLine(casual, "vocab-casual-word", row.colloquial, true);
        card.appendChild(casual);
    }

    return card;
}

// Adds one line of text, but only if there is something to show.
// isPersian = true makes it right-to-left
function addLine(parent, className, text, isPersian) {
    if (!text) {
        return;
    }
    var line = document.createElement("p");
    line.className = className;
    line.textContent = text;
    if (isPersian) {
        line.lang = "fa";
        line.dir = "rtl";
    }
    parent.appendChild(line);
}

loadPage();
