import { Button1 } from '../components/Buttons'
import Pdf from "../assets/icons/pdf.svg?react";
import SvgIcon from '../components/SvgIcon';

export default function About() {


  return (
    <div className='about-section section' id="about">
      <h2>About</h2>
      <p>
        I'm <span className="hl">KADIYAM MAHIDEEP</span>, an undergraduate (2026) <a href="https://vkrvnbcoe.org/engg/">engineering student at V.K.R,V.N.B& A.G.K College of Engineering</a>. building dynamic and efficient web applications with a strong interest in <span className="hl">UI/UX design, full-stack web development, and AI-powered applications</span>. I enjoy transforming ideas into intuitive, user-friendly digital experiences that balance clean design with robust functionality.
        </p>
      <p>
        I have hands-on experience building <span className="hl">modern web applications</span>,using technologies like <span className="hl">HTML, CSS, JavaScript, React,</span>, along with working on<span className="hl"> AI-driven projects</span> such as content-based image retrieval, recommendation systems, and intelligent assistants. My work focuses on creating scalable, maintainable, and visually engaging products.
        Currently, I am <span className="hl">actively seeking for an UI/UX developer or a full-stack web developer role</span> where I can apply my skills, grow professionally, and build impactful digital solutions
      </p>
      <p>Let’s build something great! ✨</p>
      <a href="https://drive.google.com/file/d/1DD6mzgAAP_ESfJwfOzFANjyAn3MyWicE/view?usp=sharing" target='_blank'>
        <Button1>
          <SvgIcon icon={Pdf} />
          Resume
        </Button1>
      </a>
    </div>
  )
}
