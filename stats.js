import { sendWebhook } from "./webhook.js";
let voting = false;

import {
    db,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    increment,
    onSnapshot
} from "./firebase.js";

const statsRef = doc(db, "site", "stats");

// Элементы
const views = document.getElementById("views-count");
const likes = document.getElementById("likes-count");
const dislikes = document.getElementById("dislikes-count");

const likeBtn = document.getElementById("like-btn");
const dislikeBtn = document.getElementById("dislike-btn");

// Создаем документ, если его нет
async function init() {

    const snap = await getDoc(statsRef);

    if (!snap.exists()) {

        await setDoc(statsRef, {
            views: 0,
            likes: 0,
            dislikes: 0
        });

    }


    if (!localStorage.getItem("viewed")) {

        await updateDoc(statsRef, {
            views: increment(1)
        });

        localStorage.setItem("viewed", "true");
    }

}

init();

onSnapshot(statsRef, (docSnap) => {

    const data = docSnap.data();

    views.textContent = data.views;
    likes.textContent = data.likes;
    dislikes.textContent = data.dislikes;

});


likeBtn.addEventListener("click", async () => {

    if (voting) return;
    voting = true;

    try {

        const vote = localStorage.getItem("vote");

        if (vote === "like") return;

        if (vote === "dislike") {

            await updateDoc(statsRef, {
                dislikes: increment(-1),
                likes: increment(1)
            });

        } else {

            await updateDoc(statsRef, {
                likes: increment(1)
            });

        }

        localStorage.setItem("vote", "like");

    } finally {
        voting = false;
    }
    await sendWebhook("Поставил лайк");

});


dislikeBtn.addEventListener("click", async () => {

    if (voting) return;
    voting = true;

    try {

        const vote = localStorage.getItem("vote");

        if (vote === "dislike") return;

        if (vote === "like") {

            await updateDoc(statsRef, {
                likes: increment(-1),
                dislikes: increment(1)
            });

        } else {

            await updateDoc(statsRef, {
                dislikes: increment(1)
            });

        }

        localStorage.setItem("vote", "dislike");

    } finally {
        voting = false;
    }
    await sendWebhook("Поставил дизлайк");
});