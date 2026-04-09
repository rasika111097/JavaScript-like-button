let likeBtn = document.getElementById("likeBtn");
let countText = document.getElementById("count");

let liked = false;
let count = 0;

likeBtn.addEventListener("click", () => {
  liked = !liked;

  if (liked) {
    count++;
    likeBtn.classList.add("liked");
    likeBtn.innerText = "❤️ Liked";
  } else {
    count--;
    likeBtn.classList.remove("liked");
    likeBtn.innerText = "🤍 Like";
  }

  countText.innerText = count + " Likes";
});