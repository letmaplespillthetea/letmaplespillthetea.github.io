import React from "react"
import "./Bookpage.css"

const books = [
  {
    title: "「草枕」Kusamakura",
    author: "Natsume\nSouseki",
    link: "https://goodreads.com/book/show/1776113.Kusamakura"
  },
  {
    title: "I Am a Cat",
    author: "Natsume\nSouseki",
    link: "https://www.goodreads.com/en/book/show/62772.I_Am_a_Cat"
  },
  {
    title: "All Quiet\non the\nWestern Front",
    author: "Erich\nMaria\nRemarque",
    link: "https://www.goodreads.com/book/show/355697.All_Quiet_on_the_Western_Front"
  },
  {
    title: "Bùi Xuân Phái\nCon Mắt của Trái Tim",
    author: "Nhà xuất bản Trẻ",
    link: "https://www.nxbtre.com.vn/en/book/bui-xuan-phai-con-mat-cua-trai-tim-146425.html"
  },
  {
    title: "The Hitchhiker's\nGuide to the Galaxy",
    author: "Douglas\nAdams",
    link: "https://www.goodreads.com/series/40957-the-hitchhiker-s-guide-to-the-galaxy"
  },
  {
    title: "Gió lạnh đầu mùa",
    author: "Thạch Lam",
    link: "https://www.goodreads.com/book/show/31340091"
  },
  {
    title: "Chokepoint Capitalism",
    author: "Rebbeca Giblin\n& Cory Doctorow",
    link: "https://www.goodreads.com/book/show/60098290-chokepoint-capitalism"
  },
  {
    title: "Schoolgirl",
    author: "Dazai\nOsamu",
    link: "https://www.goodreads.com/en/book/show/12483882-schoolgirl"
  },
  {
    title: "The Art of Loving",
    author: "Erich\nFromm",
    link: "https://www.goodreads.com/book/show/14142.The_Art_of_Loving?from_search=true&from_srp=true&qid=BOl0T7cmJW&rank=1"
  },
  {
    title: "Kim Ji-young,\nBorn 1982",
    author: "Cho Nam-ju",
    link: "https://www.goodreads.com/book/show/35297901-82"
  }
]

const conferences = [
  {
    name: "ACM FAccT",
    full: "Conference on Fairness, Accountability, and Transparency",
    link: "https://facctconference.org/2026/acceptedpapers.html",
  },
  {
    name: "IJCAI Special Track on AI and Social Good",
    full: "International Joint Conference on Artificial Intelligence",
    link: "https://2026.ijcai.org/accepted-papers/?ijtrack=special-track-on-ai-and-social-good",
  },
  {
    name: "EAAMO",
    full: "Equity and Access in Algorithms, Mechanisms, and Optimization",
    link: "https://conference2026.eaamo.org/accepted_papers/",
  },
]

export default function Bookpage() {
  return (
    <>
    <section className="resources-top">
      <div className="resources-title">Conferences</div>
      <p className="papers-sub">Conferences where I can find inspiring researchers and work:</p>
      <ol className="paper-list">
        {conferences.map((c) => (
          <li key={c.link}>
            <a className="intro-link" href={c.link} target="_blank" rel="noopener noreferrer">{c.name}</a>
            <span className="paper-meta">{c.full}</span>
          </li>
        ))}
      </ol>
    </section>

    <section className="book-section">
      <div className="book-intro">
        <div className="resources-title">Books</div>
        <div>
          <p>
            I love books! I don’t stick to one genre. I read stories, essays, and everything in between.
            Even with books I don’t fully understand, coming back to them later with 
            a more mature perspectives, and seeing how my understanding has changed, 
            is part of the fun. It feels like a new life achievement unlocked!
          </p>
        </div>
      </div>

      <p className="book-note">sooooo, here are some of my book recommendation 👇(゜ω゜)=👇</p>

      <div className="book-shelf-wrapper">
        <div className="book-shelf">
          {books.map((book, index) => (
            <a
              key={index}
              href={book.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="book-vertical">
                <div className="book-title-vertical">
                  {book.title.split("\n").map((char, index) => (
                    <span key={index}>{char}</span>
                  ))}
                </div>
                <div className="book-author-vertical">
                  {book.author.split("\n").map((char, index) => (
                    <span key={index}>{char}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
    </>
  )
}
