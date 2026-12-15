import './ContactPage.css';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <p>
        <strong className="contact-lead">
          What do you think about all the tea I've spilled? I'd love to hear!
        </strong>
      </p>

      <p>
        I'm always open to collaboration and conversation about Ethical AI and Human-AI Interaction.
        <br/>I also love to spill my tea and to join your tea-yapping sessions on anime, music, art, societal problems like
        inequality, public health, or climate change, etc. If you share these interests, you're my friend, no further
        explanation needed ᕙ( •̀ ᗜ •́ )ᕗ⋆˙⟡ !!!<br /><br/>
        You can always find me via email at{' '}
        <a className="intro-link" href="mailto:letam166204@gmail.com">letam166204@gmail.com</a>, or on
        Discord <strong>@letmaplespillthetea</strong> for a more casual, yappy conversation.
      </p>

      <p>
        If anything here is new to you and you're curious to learn more, I encourage you to read this
        wonderful paper,{' '}
        <a
          className="intro-link"
          href="https://arxiv.org/pdf/1912.04883"
          target="_blank"
          rel="noopener noreferrer"
        >
          Roles for Computing in Social Change
        </a>
        .
      </p>
    </div>
  );
};

export default ContactPage;
