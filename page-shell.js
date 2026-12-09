document.body.insertAdjacentHTML(
  "afterbegin",
  `
    <div class="title-row">
      <a class="logo-box nav-link" href="index.html" aria-label="Game Showcase home">
        <svg class="logo-mark" viewBox="0 0 64 48" aria-hidden="true">
          <path
            d="M17 10h30c7 0 10 5 12 12l3 11c1.5 7-6 11-11 5l-7-8H20l-7 8c-5 6-12.5 2-11-5l3-11c2-7 5-12 12-12Z"
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="3.5"
          ></path>
          <path d="M20 19v12M14 25h12" stroke="currentColor" stroke-linecap="round" stroke-width="3.5"></path>
          <circle cx="43" cy="22" r="2.5" fill="#ff1a1a"></circle>
          <circle cx="49" cy="28" r="2.5" fill="#ff1a1a"></circle>
        </svg>
        <span class="logo-wordmark"><span>GAME</span><strong>SHOWCASE</strong></span>
      </a>
      <h1 class="page-title"><a class="nav-link" href="index.html">Game showcase</a></h1>
      <a class="title-copy nav-link" href="Gallery.html">Gallery</a>
      <a class="title-copy new-projects nav-link" href="New%20project.html">New<br>projects</a>
      <div class="search-control">
        <label class="search-box" for="game-search">
          <input
            class="search-input"
            id="game-search"
            type="search"
            placeholder="Search bar"
            aria-label="Search games"
            aria-autocomplete="list"
            aria-controls="game-search-results"
            aria-expanded="false"
          >
          <svg class="search-image" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"></circle>
            <path d="m15.5 15.5 6 6" fill="none" stroke="currentColor" stroke-width="2"></path>
          </svg>
        </label>
        <div class="search-results" id="game-search-results" role="listbox" aria-label="Game search results" hidden></div>
      </div>
      <a class="title-copy nav-link" href="feedback.html">Feedback</a>
      <a class="title-copy nav-link" href="about%20us.html">About us</a>
      <a class="title-copy contact-us nav-link" href="contact%20us.html">
        Contact us
        <img class="contact-image" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAABCCAMAAADUivDaAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAEgUExURQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN6KfdoAAABgdFJOUwAMNFAQu/f/+79cMJf+nTZI4+tUTubvVR21IYSHJHm31dzLx4yLRKWmDT3aQW51j5tbwWHzCHRMOFhogGxgQBQYz9efZBwOV+jwqh5434Lh+pkGZcQTR7BP5TXKPoG2vAzQ+z0AAAAJcEhZcwAAFxEAABcRAcom8z8AAAGRSURBVFhH7dVnT8JgFIZhEfGg1q04EVy4BRdOFPfee///f2Gqr1pu29NqTIwJ10d6P+eDhlJSUlT0F0Kl4XBpGT/9hnCkXEQkWlHJJwFVWdX2gVc1tXwaRF39xwERaWjkc39Nzc4LIrEWFn5a2woviETa2fjo4AWRTja6eJQHRKJxVqou7m1drFQJzm0JVqok57YkK5XLn0IkykrVzbmtm5Wqh3NbLytVH+e2flaqFOe2FCtVaIB7kcEhVrrhL//WkVE2fsZ4YpyFv3ThhQyfBzEx+Xmgd4pPgwmlp98OlGd+/gaeSWXT6ezsDD//Z0Jz8wuLlrW4lFte4bMA8jlr1fmNX1vf2GSj2dpe33HMjd29jX2WHvIHh1y/i1lzrF3Ej445dDo59Ttydn7BESWzl1w5XQ1y4Ob6hrtPN66vzK9u57l8d+f4XunuH7g1Hll683qNPjH09syt4fr7487rV4mdhluDmYZbg5mGW4OZhluDmYZbg5mGW4OZhluDmYZbg5mGW4OZhlsj9w3cFhX9vhc4l0E/Ise5sQAAAABJRU5ErkJggg==" alt="" aria-hidden="true">
      </a>
    </div>
    <div class="content-top">
      <p id="msg"></p>
      <div class="accessibility">
        <span>Accessibility</span>
        <button
          class="accessibility-toggle"
          id="accessibility-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="accessibility-menu"
          aria-label="Open accessibility options"
        >
          <img
            class="accessibility-image"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGMAAABkCAMAAACl4H4fAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAzUExURQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKMFRskAAAARdFJOUwAQIK//70CfYDC/gM+PUHDfzsiMugAAAAlwSFlzAAAXEQAAFxEByibzPwAAAvNJREFUaEPtWdGSqyAMFQSqYrX//7V3VKDJsS7TkL7c8bzsDoycTUhOErbrbty48QMYa601uKqL3jnnvMVlTYSNwrkHrmtiN+O3hiQzfmHIMB4/w5Q5/HCsmEHp/qNzc7QmzJlhx9OaZfJuViGJ6U9nDO8VDZJEcY12EoNHnrHiN1/jhUeekCKiAXVf4Rffo+qsiF8IUHNWu6u6riTeBRR0ZWQHzo91iZxVwVf0zrOEjDTlPX7xNQzJ7/ntFsqciMUISc03eHq7ZP3VREIZIJ9ZSM9ylgc9B/3+ZJti0eJiPvHNhW2KIxgKBt+0bFOJA/KA540SR883B7Yp5uD5DHcOASHl6Bamhwvdornp/CoNqw0DYfH0IBK6PrYwQK6R6KW3IU/ADOr3OamJoYvMPBl4jPYxjMOTXZOCttfqoDyiCCp1sL18nDTjjPYr71Y8EwH5L0HFVRpxBdL3Ce3O4rr0AeLy1I0b9q+vnJUES05h9xNe++/TNuOM3coSxUdr1m1HTJF7m0Nq1yQhbxnOQmsbBDcrN/TkpYZr6Edp0VjNKLrSEK42HtpjhlKAUn9mwtFcJUPkZtiXc1O04cnGy1c0Ic65eOyGyM0wvEU4YSfZ32TESlujODVxAkDf9wkBv/kW1bkPA1mCqjDJo6kAGr8zFIbLmrMUXFWtFBqFmz0o+D6OOMC2+8pQ6Z5Smo10sf3xjeYHiSA6EYrz+4ChIkU7DWpew2gJDCB55Z1yg5zlKKwF4Hfei0q7KWgF4W9lM7o4S4ADah9/JFPiAHnlzagSB7xB6viKpd/pWv/c/AJsgOVTC6tdU1OZoiy0qNIZuY0Bcu19I4a+XzVqCfg9v7gFuii/igIeo30MS5yZALR66j+qg9Xhsv3KIZ8/oP1/ELXryFNVC6qu0nDW1WxZoNAnJpKr/23hu6gQk/N9MDDATqvZB1gdiq47BnIqkFN+FYPiqIBSXxX04wq5ainI4DWSIT80I2fkT83YWDbg4o0bNzTwD6rUK7d59zshAAAAAElFTkSuQmCC"
            alt=""
            aria-hidden="true"
          >
        </button>
        <div class="accessibility-menu" id="accessibility-menu" hidden>
          <label class="dark-mode-option" for="dark-mode-toggle">
            <input id="dark-mode-toggle" type="checkbox">
            Dark mode
          </label>
        </div>
      </div>
    </div>
  `,
);
