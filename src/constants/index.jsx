import { Code, Layout, ShieldCheck, Zap, MessageSquare, BarChart3 } from "lucide-react";

export const navItems = [
    {label:"Features",href:"#features"},
    {label:"Workflow", href:"#workflow"},
    {label:"Pricing",href:"#pricing"},
    {label:"What to Expect",href:"#testimonials"}
]

export const clientExpectations=[
    {
        title:"Clear Scope",
        text:"You receive a defined quotation showing the features, one-off costs, and recurring costs before work begins.",
    },
    {
        title:"Transparent Pricing",
        text:"Configuration choices update the estimate, so you can see how each addition affects the overall cost.",
    },
    {
        title:"Practical Planning",
        text:"Planning questions help identify priorities, technical requirements, deadlines, and the intended outcome.",
    },
    {
        title:"Considered Design",
        text:"The proposed solution is tailored to your operations rather than limited to a fixed template.",
    },
    {
        title:"Responsive Delivery",
        text:"The finished experience is reviewed across common screen sizes and supported browsers.",
    },
    {
        title:"Straightforward Support",
        text:"Maintenance and support options are stated clearly, including response expectations and recurring charges.",
    }
]

export const features = [
    {
        icon:<Code/>,
        text: "Custom Development",
        description:"High-quality, clean code tailored to your specific business needs and goals."
    },
    {
        icon:<Layout/>,
        text:"Responsive Design",
        description:"Websites that look and perform beautifully on all devices, from mobiles to desktops."
    },
    {
        icon:<ShieldCheck/>,
        text:"Secure by Default",
        description:"Implementing industry-standard security protocols to protect your data and users.",
    },
    {
        icon:<Zap/>,
        text:"High Performance",
        description:"Optimized loading speeds and smooth interactions for the best user experience."
    },
    {
        icon:<MessageSquare/>,
        text:"Consultation & Support",
        description:"Expert advice throughout the development process and reliable post-launch support.",
    },
    {
        icon:<BarChart3/>,
        text:"SEO Optimized",
        description:"Built with SEO best practices to help your website rank better on search engines."
    }
]

export const checklistItems = [
    {
        title:"Discovery & Strategy",
        description:"We start by understanding your goals and planning the perfect structure for your site."
    },
    {
        title:"Design & Prototyping",
        description:"Visualizing your website before a single line of code is written to ensure alignment."
    },
    {
        title: "Development & Testing",
        description:"Building your site with modern tech stacks and rigorous quality assurance."
    },
    {
        title:"Deployment & Launch",
        description:"Going live on your preferred hosting with full optimization and final checks."
    }
]

export const pricingOptions = [
    {
        title:"Starter",
        price:"KES 50,000",
        features:[
            "Single Page Landing",
            "Responsive Design",
            "Contact Form",
            "1 Month of Support",
        ]
    },
    {
        title:"Professional",
        price:"KES 150,000",
        features:[
            "Up to 5 Pages",
            "Custom UI/UX Design",
            "CMS Integration",
            "3 Months of Support"
        ]
    },
    {
        title:"E-commerce",
        price:"KES 300,000",
        features:[
            "Full Store Setup",
            "Payment Integration",
            "Inventory Management",
            "6 Months of Support"
        ]
    }

]

export const resourcesLinks =[
    {href:"#quotation-tool",text:"Build a Quotation"},
    {href:"#workflow", text:"Our Process"},
    {href:"#features", text:"Services"},
    {href:"#pricing", text:"Packages"},
    {href:"https://wa.me/254111250188",text:"Contact Us"},
]


export const platformLinks= [
    {href:"#features",text:"Websites"},
    {href:"#quotation-tool", text:"Booking Systems"},
    {href:"#quotation-tool", text:"Security Audits"},
    {href:"#workflow", text:"Maintenance"},
    {href:"#workflow", text:"Hosting"}
]

export const  communityLinks = [
    {href:"https://wa.me/254111250188", text:"WhatsApp"},
    {href:"#quotation-tool", text:"Build a Quotation"},
    {href:"#testimonials", text:"What to Expect"},
    {href:"#pricing", text:"Pricing"},
    {href:"#workflow", text:"Workflow"}
]