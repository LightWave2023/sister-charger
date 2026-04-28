const dailyTips = [
    "今天也要好好吃饭，别累着啦～",
    "摸鱼的时候记得喝口水，别一直盯着屏幕",
    "你超棒的，再坚持一下就下班啦！",
    "不开心的话就来这里歇一歇，我一直都在",
    "记得按时吃饭，别饿肚子呀"
];

window.onload = function() {
    const randomTip = dailyTips[Math.floor(Math.random() * dailyTips.length)];
    document.getElementById("daily-tip").textContent = randomTip;
}

const moodButtons = document.querySelectorAll(".mood-btn");
const moodFeedback = document.getElementById("mood-feedback");

moodButtons.forEach(btn => {
    btn.addEventListener("click", function() {
        const mood = this.dataset.mood;
        let feedback = "";
        if (mood === "开心") {
            feedback = "看到你开心，我也超开心！😊";
        } else if (mood === "有点累") {
            feedback = "累了就歇会儿，我给你充充电～";
        } else if (mood === "不开心") {
            feedback = "不开心的话，随时找我吐槽，我永远是你的听众";
        }
        moodFeedback.textContent = feedback;
    });
});

const loveSentences = [
    "今天也超想你呀～",
    "你是我藏在心底的温柔",
    "不管你在做什么，我都在惦记你",
    "你值得所有的温柔和偏爱",
    "能被姐姐懂，是我最幸运的事",
    "姐姐的笑，是我今天最期待的事",
    "累了就来这里，这里永远是你的充电站"
];

const loveBtn = document.getElementById("love-btn");
const loveSentenceEl = document.getElementById("love-sentence");

loveBtn.addEventListener("click", function() {
    const randomSentence = loveSentences[Math.floor(Math.random() * loveSentences.length)];
    loveSentenceEl.textContent = randomSentence;
});