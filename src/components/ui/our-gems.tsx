import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const gems = [
  {
    name: "Aman Sharma",
    rank: "AIR 12",
    subject: "Physics",
    initials: "AS",
  },
  {
    name: "Neha Verma",
    rank: "AIR 34",
    subject: "Chemistry",
    initials: "NV",
  },
  {
    name: "Rohit Singh",
    rank: "State Topper",
    subject: "Mathematics",
    initials: "RS",
  },
]

export default function OurGems() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Our Gems</h2>
          <p className="text-muted-foreground mt-2">
            Outstanding results that speak for themselves
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gems.map((gem, index) => (
            <Card
              key={index}
              className="rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <CardContent className="flex flex-col items-center text-center p-6 gap-4">

                {/* Avatar */}
                <div className="h-20 w-20 rounded-full bg-blue-800 text-white 
                                flex items-center justify-center text-xl font-bold">
                  {gem.initials}
                </div>

                {/* Rank */}
                <Badge className="bg-yellow-500 text-black text-sm font-extrabold px-3 py-1 ">
                  {gem.rank}
                </Badge>

                {/* Name */}
                <h3 className="text-lg font-semibold">{gem.name}</h3>

                {/* Subject */}
                <p className="text-sm text-muted-foreground">
                  {gem.subject}
                </p>

              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  )
}
