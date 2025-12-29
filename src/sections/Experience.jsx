import Freelancing from '../assets/freelancing.svg?react';
import Opensource from '../assets/opensource.svg?react';
import Internship from '../assets/internship.svg?react';
import '../styles/experience.css';
import Timeline from '../components/Timeline';
import TimelineItem from '../components/TimelineItem';
import { TimeStamp } from '../components/TimelineItem';
import Upwork from '../assets/icons/upwork.svg?react';
import Github from '../assets/icons/github.svg?react';
import Vinoai from '../assets/vinoai.avif'
import Souloxy from '../assets/souloxy.png'

export default function Experience() {
    return (
        <div className='experience-section section' style={{ paddingBottom: '0' }} id="experience">
            <h2>Work Experience</h2>
            <div className='experience reverse'>
                <div className='details'>
                    <h3>Internships</h3>
                    <p>Gained hands-on experience through internship by contributing to real-world projects, implementing features, fixing bugs, and optimizing workflows. Collaborated with team members to deliver solutions and improve overall project quality.</p>
                    <Timeline>
                        <TimelineItem icon={Souloxy} color="rgb(223, 109, 20)" to="https://drive.google.com/file/d/1IpqL69WtveVZOMmQC5uAwHNEs8DlbvqD/view?usp=sharing">
                            <h4>Cognifyz Technologies</h4>
                            <TimeStamp stamp="2025" />
                            <p>Worked as a Full Stack Web Developer . During this internship, I gained hands-on experience in working with production environments, writing and executing test cases, and creating documentation.</p>
                        </TimelineItem>
                    </Timeline>
                </div>
                <div className="illustration">
                    <Internship />
                </div>
            </div>
            
                    <Opensource />
                </div>
          
    )
}
