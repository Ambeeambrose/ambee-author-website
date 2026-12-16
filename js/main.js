
// Ambee Author Website JavaScript

function openTrailer(videoFile) {
    const modal = document.getElementById("videoModal");
    const video = document.getElementById("trailerVideo");
    const source = document.getElementById("videoSource");

    source.src = videoFile;
    video.load();

    modal.style.display = "flex";
    video.play();
}

function closeTrailer() {
    const modal = document.getElementById("videoModal");
    const video = document.getElementById("trailerVideo");

    video.pause();
    video.currentTime = 0;

    modal.style.display = "none";
}

// Load About Me content from about.json
document.addEventListener("DOMContentLoaded", async () => {
    if (!document.getElementById("aboutHeading")) {
        return;
    }
    try {
        const response = await fetch("/data/about.json");
        const data = await response.json();

        if (document.getElementById("aboutHeading"))
            document.getElementById("aboutHeading").textContent = data.heading;
        if (document.getElementById("aboutIntro"))
            document.getElementById("aboutIntro").innerHTML = data.intro;
        if (document.getElementById("aboutP1"))
            document.getElementById("aboutP1").textContent = data.paragraph1;
        if (document.getElementById("aboutP2"))
            document.getElementById("aboutP2").textContent = data.paragraph2;
        if (document.getElementById("aboutP3"))
            document.getElementById("aboutP3").textContent = data.paragraph3;
        if (document.getElementById("aboutP4"))
            document.getElementById("aboutP4").textContent = data.paragraph4;
        if (document.getElementById("aboutP5"))
            document.getElementById("aboutP5").textContent = data.paragraph5;
        if (document.getElementById("aboutP6"))
            document.getElementById("aboutP6").textContent = data.paragraph6;
        if (document.getElementById("aboutAuthor"))
            document.getElementById("aboutAuthor").textContent = data.author;
        if (document.getElementById("aboutPhoto")) {
            document.getElementById("aboutPhoto").src = data.photo;
            document.getElementById("aboutPhoto").alt = data.author;
        }
    } catch (error) {
        console.error("Unable to load About data:", error);
    }
});

// Load Book Trailers from trailers.json
document.addEventListener("DOMContentLoaded", async () => {
    const videoGrid = document.getElementById("videoGrid");
    if (!videoGrid) {
        return;
    }
    try {
        const response = await fetch("data/trailers.json");
        const data = await response.json();
        videoGrid.innerHTML = "";
        data.trailers.forEach(trailer => {
            videoGrid.innerHTML += `
                <div class="video-card">
                    <div class="video-thumbnail">
                        <img src="${trailer.cover}" alt="${trailer.title}">
                        <div class="play-overlay">
                            <div class="play-circle">▶</div>
                        </div>
                    </div>
                    <div class="video-info">
                        <h3>${trailer.title}</h3>
                        <p>${trailer.subtitle}</p>
                        <div class="video-buttons">
                            <a href="#" class="btn" onclick="openTrailer('${trailer.video}'); return false;">▶ Watch</a>
                            <a href="${trailer.amazon}" class="btn-outline" target="_blank" rel="noopener">Buy</a>
                        </div>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error("Unable to load trailers:", error);
    }
});

// Load Homepage content and Featured Books from homepage.json
document.addEventListener("DOMContentLoaded", async () => {
    const heroImage = document.getElementById("heroImage");
    const featuredBooksGrid = document.getElementById("featuredBooksGrid");
    const featuredBooksTitle = document.getElementById("featuredBooksTitle");

    if (!heroImage && !featuredBooksGrid && !featuredBooksTitle) {
        return;
    }

    try {
        const response = await fetch("data/homepage.json");

        if (!response.ok) {
            throw new Error("Unable to load homepage.json");
        }

        const data = await response.json();

        // Update Hero Portrait
        if (heroImage && data.heroImage) {
            heroImage.src = data.heroImage;
            heroImage.alt = data.heroTitle || "Ambee Ambrose";
        }

        // Update Featured Books Title
        if (featuredBooksTitle && data.featuredBooksTitle) {
            featuredBooksTitle.textContent = data.featuredBooksTitle;
        }

        // Load Featured Books
        if (featuredBooksGrid && Array.isArray(data.books)) {
            featuredBooksGrid.innerHTML = "";

            data.books.forEach(book => {
                featuredBooksGrid.innerHTML += `
                    <div class="book-card">
                        <img src="${book.cover}" alt="${book.title}">

                        <a href="${book.learnMore}" class="btn">Learn More</a>

                        <a href="${book.amazonLink}"
                           class="btn buy-btn"
                           target="_blank"
                           rel="noopener noreferrer">
                           Buy on Amazon
                        </a>
                    </div>
                `;
            });
        }

    } catch (error) {
        console.error("Unable to load Homepage data:", error);
    }
});

// Load Individual Book content and cover from books folder
document.addEventListener("DOMContentLoaded", async () => {
    const bookSlug = document.body.dataset.book;
    const bookDescription = document.getElementById("bookFullDescription");
    const bookCover = document.getElementById("bookCover");

    if (!bookSlug) {
        return;
    }

    try {
        const response = await fetch(`data/books/${bookSlug}.json`);

        if (!response.ok) {
            throw new Error(`Unable to load ${bookSlug}.json`);
        }

        const book = await response.json();

        // Update Book Cover
        if (bookCover && book.cover) {
            bookCover.src = book.cover;
            bookCover.alt = book.title || "Book Cover";
        }

        // Update Full Book Description
        if (bookDescription && book.full_description) {
            bookDescription.innerHTML = book.full_description
                .replace(/\n\n/g, "<br><br>")
                .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        }

    } catch (error) {
        console.error("Unable to load book data:", error);

        if (bookDescription) {
            bookDescription.innerHTML =
                `<p>Unable to load the book description at this time.</p>`;
        }
    }
});


// Load Reviewer Ratings from reviews.json
document.addEventListener("DOMContentLoaded", async () => {
    const reviewsContainer = document.getElementById("reviewsContainer");

    if (!reviewsContainer) {
        return;
    }

    try {
        const response = await fetch("/data/reviews.json");

        if (!response.ok) {
            throw new Error("Unable to load reviews.json");
        }

        const data = await response.json();

        const heading = document.getElementById("reviewsHeading");
        const intro = document.getElementById("reviewsIntro");

        if (heading) {
            heading.textContent = data.heading;
        }

        if (intro) {
            intro.textContent = data.intro;
        }

        reviewsContainer.innerHTML = "";

        data.reviews.forEach(review => {
            const card = document.createElement("div");
            card.className = "review-card";

            const title = document.createElement("h3");
            title.textContent = review.title;

            const stars = document.createElement("div");
            stars.className = "stars";

            const fullStars = Math.floor(review.rating);
            const hasHalfStar = review.rating % 1 !== 0;
            const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

            stars.textContent =
                "★".repeat(fullStars) +
                (hasHalfStar ? "½" : "") +
                "☆".repeat(emptyStars);

            const ratingText = document.createElement("p");
            const strong = document.createElement("strong");
            strong.textContent = `${review.rating} out of 5 stars`;
            ratingText.appendChild(strong);

            const countText = document.createElement("p");
            countText.textContent =
                `Based on ${review.count} reader ${review.count === 1 ? "rating" : "ratings"}.`;

                let commentsSection = null;
                // Display Reader Comments
if (review.comments && review.comments.length > 0) {
    commentsSection = document.createElement("div");
    commentsSection.className = "reader-comments";

    const commentsHeading = document.createElement("h4");
    commentsHeading.textContent = "Reader Comments";
    commentsSection.appendChild(commentsHeading);

    review.comments.forEach(comment => {
        const commentBox = document.createElement("div");
        commentBox.className = "reader-comment";

        const commentText = document.createElement("p");
        commentText.textContent = comment.comment;
        commentBox.appendChild(commentText);

        if (comment.reviewer) {
            const reviewer = document.createElement("strong");
            reviewer.textContent = comment.reviewer;
            commentBox.appendChild(reviewer);
        }

        if (comment.date) {
            const date = document.createElement("small");
            date.textContent = comment.date;
            commentBox.appendChild(date);
        }

        commentsSection.appendChild(commentBox);
    });

   }

            card.appendChild(title);
            card.appendChild(stars);
            card.appendChild(ratingText);
            card.appendChild(countText);
if (commentsSection) {
    card.appendChild(commentsSection);
}
            reviewsContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Unable to load Reviewer Ratings:", error);
        reviewsContainer.textContent =
            "Unable to load reader ratings at this time.";
    }
});


// Load Contact Page content from contact.json
document.addEventListener("DOMContentLoaded", async () => {
    const contactHeading = document.getElementById("contactHeading");
    const contactIntro = document.getElementById("contactIntro");

    if (!contactHeading && !contactIntro) {
        return;
    }

    try {
        const response = await fetch("/data/contact.json");

        if (!response.ok) {
            throw new Error("Unable to load contact.json");
        }

        const data = await response.json();

        if (contactHeading && data.heading) {
            contactHeading.textContent = data.heading;
        }

        if (contactIntro && data.intro) {
            contactIntro.textContent = data.intro;
        }

    } catch (error) {
        console.error("Unable to load Contact Page content:", error);
    }
});
