import './Homepage.css';
import ClosingSlider from '../Components/ClosingSlider.jsx';

const Homepage = () => {
  return (
    <>
      <div className="homepage">

        <section className="intro-section">
          <div className="intro-left">
            <div className="image-wrapper">
              <img
                src="/avatar.jpg"
                alt="Profile"
                className="profile-image"
              />
              <div className="maple">
                <img src="gif/little star.gif" alt="maple" className="maple" />
              </div>
            </div>
            <div className="cv-link">
              <a className="intro-link" href="https://drive.google.com/file/d/1V5WG2Y7X7HNYT9Mh-W0s5qauPsB-Tt71/view?usp=sharing" target="_blank" rel="noopener noreferrer">CV</a>
              <span style={{ margin: '0 10px' }}>·</span>
              <a className="intro-link" href="https://github.com/letmaplespillthetea" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>

          <div className="intro-arrow">
            <img src="/arrow.svg" alt="arrow" className="arrow-img" />
          </div>

          <div className="intro-right">
            <div className="hello-text">
              Hello! I am <span className="highlight-name">Minh Tam LE (Maple)</span>~
            </div>
            <h1 className="intro-heading">
              ✩°𓏲⋆🐈🍂. ⋆⸜ 🍵✮˚
            </h1>
            <p className="description">
              I am currently a newbie research assistant supervised by{' '}
              <a className="intro-link" href="https://faculty.smu.edu.sg/profile/lee-min-6256" target="_blank" rel="noopener noreferrer">Prof. Min Hun Lee</a>{' '}
              at Singapore Management University{' '}
              <a className="intro-link" href="https://reswork.smu.edu.sg/" target="_blank" rel="noopener noreferrer">Resilient Workforces Institute</a>.{' '}
              <br/>Find me via email at{' '}
              <a className="intro-link" href="mailto:letam166204@gmail.com">letam166204@gmail.com</a>.
            </p>
          </div>
        </section>

        <section className="work-section">
          <h2 className="work-title">I care deeply about <span style={{ color: '#7A8C74' }}>thoughtful</span> and <span style={{ color: '#7A8C74' }}>sustainable</span> technology.</h2>
        </section>

        <section className="closing-section">
          <ClosingSlider/>
        </section>
      </div>
    </>
  );
};

export default Homepage;
