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
        text:"You receive a clear price estimate showing what is included, the upfront cost, and any monthly costs before work begins.",
    },
    {
        title:"Transparent Pricing",
        text:"Choose the options that suit your business and see how they affect the price.",
    },
    {
        title:"Practical Planning",
        text:"A few practical questions help us understand your goals, budget, and preferred timing.",
    },
    {
        title:"Considered Design",
        text:"Your website or system is planned around how your business serves its customers.",
    },
    {
        title:"Responsive Delivery",
        text:"Your website or system is checked on phones, tablets, and computers before handover.",
    },
    {
        title:"Straightforward Support",
        text:"Any ongoing support and monthly costs are explained clearly before you decide.",
    }
]

export const features = [
    {
        icon:<Code/>,
        text: "Tools Built for Your Business",
        description:"Websites and online tools planned around your services, customers, and day-to-day work."
    },
    {
        icon:<Layout/>,
        text:"Works on Every Screen",
        description:"A clear, easy-to-use experience on phones, tablets, and computers."
    },
    {
        icon:<ShieldCheck/>,
        text:"Protect Your Business",
        description:"Practical steps to help keep your business information and customers safer.",
    },
    {
        icon:<Zap/>,
        text:"Fast and Easy to Use",
        description:"Pages load quickly and make it simple for customers to find what they need."
    },
    {
        icon:<MessageSquare/>,
        text:"Personal Guidance",
        description:"Talk through your goals, choices, and support needs with me from start to finish.",
    },
    {
        icon:<BarChart3/>,
        text:"Easier to Find Online",
        description:"Clear page titles and helpful content give search engines a better understanding of your business."
    }
]

export const checklistItems = [
    {
        title:"Understand Your Goals",
        description:"We talk about your business, customers, budget, and what you want the website or system to achieve."
    },
    {
        title:"Agree on the Plan",
        description:"We decide what to include, how it should look, and what the price and timeline will be."
    },
    {
        title: "Build and Review",
        description:"I create the agreed website or system and check that its key features work as expected."
    },
    {
        title:"Launch and Handover",
        description:"Your website or system goes live, and I show you how to use it."
    }
]

export const pricingOptions = [
    {
        title:"Starter",
        price:"From KES 15,000",
        features:[
            "One-page business website",
            "Works on phones and computers",
            "Customer enquiry form",
            "First month of support",
        ]
    },
    {
        title:"Business",
        price:"KES 150,000",
        features:[
            "Up to 5 website pages",
            "Design tailored to your business",
            "Update text and photos yourself",
            "3 months of support"
        ]
    },
    {
        title:"Online Store",
        price:"KES 300,000",
        features:[
            "Online product catalogue",
            "Customer payment options",
            "Stock tracking",
            "6 months of support"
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