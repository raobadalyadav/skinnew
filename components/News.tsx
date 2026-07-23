"use client";

import Image from "next/image";

type PressItem = {
    _id: string;
    logo: string;
    name: string;
};

const pressItems: PressItem[] = [
    { _id: "1", logo: "/press/ABP_logo.svg", name: "ABP News" },
    { _id: "2", logo: "/press/ANI-news-e1678554173312.webp", name: "ANI News" },
    { _id: "3", logo: "/press/Daily_News_and_Analysis.svg.webp", name: "Daily News and Analysis" },
    { _id: "4", logo: "/press/Forbes-1.png", name: "Forbes" },
    { _id: "5", logo: "/press/Google_news_logo.png", name: "Google News" },
    { _id: "6", logo: "/press/News_18_India.png", name: "News 18 India" },
    { _id: "7", logo: "/press/Outlook-Logo.png", name: "Outlook" },
    { _id: "8", logo: "/press/ThePrint_logo.png", name: "ThePrint" },
    { _id: "9", logo: "/press/Wisconsin-State-Journal.png", name: "Wisconsin State Journal" },
    { _id: "10", logo: "/press/Yahoo_news_logo.svg.webp", name: "Yahoo News" },
    { _id: "11", logo: "/press/hindustan-times-logo-freelogovectors.net_.png", name: "Hindustan Times" },
    { _id: "12", logo: "/press/indiacom.png", name: "India.com" },
    { _id: "13", logo: "/press/midday.png", name: "Mid-Day" },
    { _id: "14", logo: "/press/the-buffalow-news.png", name: "The Buffalo News" },
    { _id: "15", logo: "/press/the-time-of-inida.png", name: "The Times of India" },
    { _id: "16", logo: "/press/the-wire.png", name: "The Wire" },
    { _id: "17", logo: "/press/the-hindu.png", name: "The Hindu" },

];

export default function NewsSection() {
    return (
        <section className="bg-background py-10 md:py-16 border-t border-border/40 overflow-hidden">
            <div className="max-w-6xl mx-auto px-5 md:px-12 lg:px-20 text-center mb-12">
                <h4 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-foreground leading-tight font-medium mb-4">
                    As Featured In
                </h4>
                <div className="w-32 h-px bg-primary/60 rounded-full" />
            </div>
            <div
                className="flex w-max items-center animate-marquee"
                style={{
                    maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                    WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                }}
            >
                {[...pressItems, ...pressItems].map(({ _id, logo, name }, i) => (
                    <span key={`${_id}-${i}`} className="relative shrink-0 mx-6 md:mx-10 w-32 md:w-44 h-8 md:h-12 flex items-center justify-center">
                        <Image
                            src={logo}
                            alt={`${name} News Logo`}
                            fill
                            sizes="(max-width: 768px) 128px, 176px"
                            className="object-contain opacity-70 hover:opacity-100 transition-all duration-300"
                        />
                    </span>
                ))}
            </div>
        </section>
    );
}
