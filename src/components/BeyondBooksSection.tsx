import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type GalleryMap = {
  [key: string]: string[];
};

const galleryData: GalleryMap = {
  trips: [
    "/Gallery/Trips/trip1.png",
    "/Gallery/Trips/trip2.png",
    "/Gallery/Trips/trip3.png",
    "/Gallery/Trips/trip4.png",
    "/Gallery/Trips/trip5.png",
    "/Gallery/Trips/trip6.png",
    "/Gallery/Trips/trip7.png",
    "/Gallery/Trips/trip8.png",
    "/Gallery/Trips/trip9.png",
    "/Gallery/Trips/trip10.png",
  ],
  events: [
    "/Gallery/Events/event1.png",
    "/Gallery/Events/event2.png",
    "/Gallery/Events/event3.png",
    "/Gallery/Events/event4.png",
    "/Gallery/Events/event5.png",
    "/Gallery/Events/event6.png",
    "/Gallery/Events/event7.png",
    "/Gallery/Events/event8.png",
    "/Gallery/Events/event9.png",
    "/Gallery/Events/event10.png",
  ],
  festivals: [
    "/Gallery/Festival/fest1.png",
    "/Gallery/Festival/fest2.png",
    "/Gallery/Festival/fest3.png",
    "/Gallery/Festival/fest4.png",
    "/Gallery/Festival/fest5.png",
    "/Gallery/Festival/fest6.png",
    "/Gallery/Festival/fest7.png",
    "/Gallery/Festival/fest8.png",
    "/Gallery/Festival/fest9.png",
    "/Gallery/Festival/fest10.png",

  ],
};

const cards = [
  {
    key: "trips",
    title: "Trips & Exposure",
    subtitle: "Learning beyond classroom walls",
  },
  {
    key: "events",
    title: "Events & Celebrations",
    subtitle: "Academic & cultural moments",
  },
  {
    key: "festivals",
    title: "Festivals at PSC",
    subtitle: "Togetherness & traditions",
  },
];

const BeyondBooksSection = () => {
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [index, setIndex] = useState(0);

  const images = activeCard ? galleryData[activeCard] : [];

  const next = () => {
    if (index < images.length - 1) setIndex((i) => i + 1);
  };

  const prev = () => { 
    if (index > 0) setIndex((i) => i - 1);
  };

  return (
    /* 🔧 CHANGE:
       bg-gradient-to-b from-background to-muted/40 ❌
       bg-background ✅
       → Contact Us ke saath seamless flow
    */
    <section
      id="beyond-books"
      className="relative py-20 px-4 bg-background"
    >
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold">
          PSC <span className="text-primary">Beyond Books</span>
        </h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
          Experiences, exposure and moments that shape students beyond textbooks
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {cards.map((card) => {
          const isActive = activeCard === card.key;

          return (
            <div
              key={card.key}
              className="relative h-[340px] perspective"
              onClick={() => {
                setActiveCard(card.key);
                setIndex(0);
              }}
            >
              <div
                className={`absolute inset-0 transition-transform duration-700 [transform-style:preserve-3d]
                ${isActive ? "rotate-y-180" : ""}`}
              >
                {/* Front */}
               <div
                    className={`absolute inset-0 backface-hidden rounded-2xl border
                    ${
                      card.key === "trips"
                        ? "bg-gradient-to-br from-blue-200 via-blue-100 to-blue-50 border-blue-300/70 shadow-[0_12px_30px_rgba(30,64,175,0.22)]"

                        : card.key === "events"
                        ? "bg-gradient-to-br from-slate-200 via-slate-100 to-white border-slate-400/60 shadow-[0_12px_28px_rgba(15,23,42,0.25)]"

                        : "bg-gradient-to-br from-amber-100 via-amber-50 to-amber-25 border-amber-300/70 shadow-[0_12px_30px_rgba(161,98,7,0.22)]"
                    }
                    flex flex-col items-center justify-center text-center p-6 cursor-pointer
                    transition-all hover:shadow-[0_18px_45px_rgba(0,0,0,0.3)]`}
                  >

                  <h3 className="text-xl font-semibold">{card.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {card.subtitle}
                  </p>
                  <span className="mt-6 text-xs  font-extrabold text-primary">
                    Click to explore →
                  </span>
                </div>

                {/* Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border bg-black/70 backdrop-blur-xl shadow-lg flex flex-col">
                  {/* Image Viewer */}
                  <div className="relative flex-1 flex items-center justify-center overflow-hidden">
                    {images.length > 0 && (
                      <img
                        src={images[index]}
                        alt="PSC beyond books activity"
                        className="w-full h-full object-cover transition-all duration-500 ease-in-out scale-[1.02]"
                      />
                    )}

                    {/* Controls */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        prev();
                      }}
                      disabled={index === 0}
                      className="absolute left-3 p-2 rounded-full bg-white/80 disabled:opacity-40"
                    >
                      <ChevronLeft />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        next();
                      }}
                      disabled={index === images.length - 1}
                      className="absolute right-3 p-2 rounded-full bg-white/80 disabled:opacity-40"
                    >
                      <ChevronRight />
                    </button>

                    {/* Counter */}
                    <div className="absolute top-3 right-3 text-xs bg-black/70 text-white px-2 py-1 rounded">
                      {index + 1} / {images.length}
                    </div>
                  </div>

                  {/* Close */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveCard(null);
                    }}
                    className="text-xs text-white py-3 hover:underline"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default BeyondBooksSection;
