const messages = [
  "小さな一歩を大切に。",
  "まずは、やってみよう。",
  "失敗は、成長の材料。",
  "今日も、一歩前進。",
  "焦らず、自分のペースで。",
  "急がずとも、歩みは前へ進む。",
  "迷いは、考えている証である",
  "小さな一歩が、未来を変える",
  "できない理由より、できる方法を探せ。",
  "昨日の自分より、一歩先へ。",
  "静かな努力は、やがて大きな力になる",
  "失敗は終わりではなく、道を知ること。",
  "他人と比べず、自分を磨け。",
  "今日できることを、今日ひとつ",
  "焦らなくていい。ただ、止まらないこと。",
];

const message = document.getElementById("message");
const changeButton = document.getElementById("changeButton");

changeButton.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * messages.length);
  message.textContent = messages[randomIndex];
});