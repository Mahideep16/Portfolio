import '../styles/projects.css'
import ProjectCard, { Holder, Content, Tags, Tag, CardActions } from '../components/ProjectCard'

export default function Projects() {
  return (
    <div className='section projects-section' id="projects">
      <h2>Projects</h2>
      <Holder>
        <ProjectCard>
          <img src='voidide.png' alt='VoidIDE' />
          <Content>
            <h3>Resume Builder</h3>
            <p>An AI-powered resume builder that instantly creates ATS-optimized, role-specific resumes with intelligent content enhancement.</p>
            <Tags>
              <Tag hashtag="React" />
              <Tag hashtag="jsPDF" />
              <Tag hashtag="Nextjs" />
              <Tag hashtag="Tailwind Css" />
            </Tags>
          </Content>
          <CardActions visit="https://resume-builder-mauve-alpha.vercel.app/" source="https://github.com/Mahideep16/Resume-builder" />
        </ProjectCard>
        <ProjectCard>
          <img src='hotkeys.png' alt='HOTKEYS' />
          <Content>
            <h3>HOTKEYS</h3>
            <p>Learn the keys, kill the 🐀. Master keyboard shortcuts with ease. Discover, learn, and use hotkeys faster than ever. Boost your productivity - No more guessing - No more clicking - Just pure flow.</p>
            <Tags>
              <Tag hashtag="HTML" />
              <Tag hashtag="JavaScript" />
              <Tag hashtag="shadcn/ui" />
              <Tag hashtag="MagicUI" />
              <Tag hashtag="TailwindCSS" />
            </Tags>
          </Content>
          <CardActions visit="https://hotkeys-maya.vercel.app/" source="https://github.com/Mahideep16/Hotkeys-Maya" />
        </ProjectCard>
        <ProjectCard>
          <img src='physoxy.png' alt='Physoxy' />
          <Content>
            <h3>MAYA Shopping</h3>
            <p>MAYA is a full-stack shopping web application that delivers a modern e-commerce experience with product browsing, smart search, cart & wishlist management, secure checkout, and real-time order tracking through an intuitive, user-friendly interface.</p>
            <Tags>
              <Tag hashtag="JavaScript" />
              <Tag hashtag="Mongodb" />
              <Tag hashtag="Express js" />
              <Tag hashtag="Tailwind Css" />
            </Tags>
          </Content>
          <CardActions visit="https://e-commerce-shopping-web-application-three.vercel.app/" source="https://github.com/Mahideep16/E-commerce-shopping-web-application" />
        </ProjectCard>
        <ProjectCard>
          <img src='flamecoders.png' alt='Flamecoders' />
          <Content>
            <h3>TravelBooker</h3>
            <p>A travel booking web application that enables users to seamlessly search, compare, and book flights, hotels, and trips with real-time availability, secure payments, and an intuitive user experience.</p>
            <Tags>
              <Tag hashtag="React" />
              <Tag hashtag="MySQL" />
              <Tag hashtag="Express js" />
              <Tag hashtag="Tailwind Css" />
              <Tag hashtag="daisy UI" />
            </Tags>
          </Content>
          <CardActions visit="https://highway-delite-travel-booking-full.vercel.app/" source="https://github.com/Mahideep16/highway-delite-travel-booking-full-stack-webpage" />
        </ProjectCard>
      </Holder>
    </div>
  )
}
