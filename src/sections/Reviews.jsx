import Marquee from "react-fast-marquee";
import '../styles/templates.css'

const templates = [
    {
        name: "AC Service",
        image: "ac Service.png",
        description: "A modern UI template for AC service and maintenance businesses.",
    },
    {
        name: "EETS",
        image: "EETS-1.png",
        description: "Eagles Empowered to Soar - A digital platform for community empowerment.",
    },
    {
        name: "Food Delivery",
        image: "Food.png",
        description: "A sleek food delivery app UI with intuitive ordering experience.",
        
    },
    {
        name: "Virtual Try-On",
        image: "Vtryon.png",
        description: "Virtual try-on experience for fashion and accessories.",
    }
];

export default function Templates() {
    const handleTemplateClick = () => {
        window.open('https://www.figma.com/proto/3imRS0FOazWg0S22i67nnP/Food-odering?page-id=1%3A296&node-id=101-205&starting-point-node-id=101%3A205&t=6TfHRf3JuHepW69K-1', '_blank');
    };

    return (
        <div className="section templates-section" id="templates">
            <h2>UI Templates</h2>
            <p className="templates-subtitle">Beautiful, ready-to-use UI designs crafted with attention to detail</p>
            <Marquee pauseOnHover={true} speed={100} gradient={true} gradientColor="var(--clr-bg)">
                {templates.map((template, index) => (
                    <div 
                        className="template-card" 
                        key={index}
                        onClick={handleTemplateClick}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className="template-image">
                            <img src={template.image} alt={template.name} />
                        </div>
                        <div className="template-content">
                            <h3>{template.name}</h3>
                            <p>{template.description}</p>
                        </div>
                    </div>
                ))}
            </Marquee>
        </div>
    )
}
