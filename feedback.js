const feedbackForm = document.querySelector("#feedback-form");
const feedbackUsername = document.querySelector("#feedback-username");
const feedbackList = document.querySelector("#feedback-list");
const feedbackEmpty = document.querySelector("#feedback-empty");
const feedbackStatus = document.querySelector("#feedback-status");

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(feedbackForm);
  const usernameValue = formData.get("username");
  const ratingValue = formData.get("rating");
  const reviewValue = formData.get("review");

  if (
    typeof usernameValue !== "string" ||
    typeof ratingValue !== "string" ||
    typeof reviewValue !== "string"
  ) {
    feedbackForm.reportValidity();
    return;
  }

  const username = usernameValue.trim();
  const review = reviewValue.trim();
  const rating = Number(ratingValue);

  if (!username || !review || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    feedbackForm.reportValidity();
    return;
  }

  const reviewCard = document.createElement("article");
  reviewCard.className = "feedback-review-card";

  const reviewHeader = document.createElement("div");
  reviewHeader.className = "feedback-review-header";

  const reviewUser = document.createElement("strong");
  reviewUser.className = "feedback-review-user";
  reviewUser.textContent = username;

  const reviewRating = document.createElement("span");
  reviewRating.className = "feedback-review-rating";
  reviewRating.setAttribute("aria-label", `${rating} out of 5 stars`);
  reviewRating.textContent = "\u2605".repeat(rating) + "\u2606".repeat(5 - rating);

  const reviewCopy = document.createElement("p");
  reviewCopy.className = "feedback-review-copy";
  reviewCopy.textContent = review;

  reviewHeader.append(reviewUser, reviewRating);
  reviewCard.append(reviewHeader, reviewCopy);
  feedbackList.prepend(reviewCard);
  feedbackEmpty.hidden = true;
  feedbackStatus.textContent = `${username}, your review has been submitted.`;
  feedbackForm.reset();
  feedbackUsername.focus();
});
