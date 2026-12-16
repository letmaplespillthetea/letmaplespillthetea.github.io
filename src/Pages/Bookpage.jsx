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

const learning = [
  {
    name: "Pencil Philosophy",
    link: "https://www.pencilphilosophy.com/",
    img: "/thumbs/pencil-philosophy.png",
    tag: "Liberal arts for Vietnamese youth",
    desc: "I was a student in 2025. Those 10 eye-opening seminars were where I first learned about society's issues systematically. In 2026 I became an organizer, hoping to help other youth who are curious about the world but need a little help to start, just like me a year before.",
  },
  {
    name: "School for Poetic Computation",
    link: "https://sfpc.study/",
    img: "/thumbs/sfpc.jpg",
    tag: "Technology, approached poetically",
    desc: "As the name says, they approach technology from a poetic, non-conventional perspective. You don't need much formal knowledge to join. When they say the classes are open to everyone, they literally mean it, regardless of background, race, or gender. They offer very generous scholarships too!",
  },
]

export default function Bookpage() {
  return (
    <>
    <section className="resources-top">
      <p className="materials-lead">Knowledge should not be gatekept. I love to overshare where my source of knowledge comes from ദ്ദി՞ ' ꒳ ' ՞𐦯✧!</p>
      <p>
        Beyond the academic materials that shape me professionally, my life direction is also shaped by the people I meet,
        the volunteer work I do, and the media I consume. I do these things first and foremost to feel alive and to search for meaning in my life.
        I don't think of them as work or as being productive, yet they have gradually made me want to pursue a career where the core value is building a more ethical society.
        I'm deeply thankful to all the wonderful people who let me join their classes for free, or for just a very small fee.
      </p>
      <div className="learning-cards">
        {learning.map((c) => (
          <a key={c.link} className="learning-card" href={c.link} target="_blank" rel="noopener noreferrer">
            <img className="learning-img" src={c.img} alt={c.name} />
            <span className="learning-name">{c.name}</span>
            <span className="learning-tag">{c.tag}</span>
            <span className="learning-desc">{c.desc}</span>
          </a>
        ))}
      </div>
    </section>

    <section className="book-section">
      <p className="materials-lead">Come and take a look at my bookshelf ✦</p>
      <p className="book-intro-text">
        I love books! I don’t stick to one genre. I love stories, essays, and everything in between.
        Even with books I don’t fully understand, coming back to them later with a more mature perspective
        and seeing how my understanding has changed is part of the fun. It feels like a new life achievement unlocked!
      </p>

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
