import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: "https://zentrictechnologies.com",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: "https://zentrictechnologies.com/contact",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
    {
        url: "https://zentrictechnologies.com/aboutus", 
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
    },
    {
        url: "https://zentrictechnologies.com/services",
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
    },
    ];
}
