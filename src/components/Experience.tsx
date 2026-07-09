import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Flutter Developer",
      company: "Code Drive for Technologies Est",
      period: "Sept 2024 - Present",
      location: "Remote",
      type: "Full-time (3 Years)",
      achievements: [
        "Remotely manage and lead a Flutter development team in India, overseeing project planning, code reviews, and delivery of high quality modules",
        "Initiated and currently lead development of a fitness mobile application enabling users to earn crypto-based Fit24 Tokens through physical activity",
        "Integrate crypto reward mechanisms into the app ecosystem using secure APIs and wallet systems",
        "Own all major aspects of the application: UI/UX, state management, API integration, release cycles, and performance optimization",
        "Collaborate closely with backend, blockchain, and business teams to align technical implementation with product goals"
      ],
      skills: ["Flutter", "Team Leadership", "Blockchain Integration", "Crypto APIs", "Remote Management"]
    },
    {
      title: "Flutter Developer",
      company: "GNWebSoft Pvt. Ltd.",
      period: "June 2022 - Feb 2026",
      location: "Gujarat, India",
      type: "Full-time (5 Years)",
      achievements: [
        "Designed and implemented custom Flutter widgets and UI components for intuitive, responsive university administration applications",
        "Integrated RESTful APIs and backend services using Flutter's http package, ensuring seamless data synchronization and real-time updates",
        "Optimized application performance using Dart's Future and Stream, reducing latency and enhancing user experience",
        "Employed advanced state management (StateSet, Bloc) to manage complex state in large scale applications",
        "Created custom animations and transitions using Flutter's animation library to enhance user engagement",
        "Ensured cross-platform consistency across iOS and Android, including platform-specific adaptations",
        "Managed deployment of applications to Google Play Store and Apple App Store using Git for version control"
      ],
      skills: ["Flutter", "Dart", "REST APIs", "Bloc", "StateSet", "Animations", "App Deployment"]
    },
    {
      title: "Co-Founder",
      company: "Aky's Café",
      period: "Jan 2020 - Feb 2021",
      location: "Gujarat, India",
      type: "Entrepreneurship (1 Year)",
      achievements: [
        "Developed and executed strategic business plans, driving growth from concept to a thriving establishment",
        "Led creation of the brand identity, including logo design, social media presence, and promotional campaigns",
        "Oversaw day-to-day operations including inventory management, supplier negotiations, and staff training",
        "Managed budgeting, forecasting, and expense management, achieving profitability within the first year",
        "Implemented customer feedback systems and introduced new menu offerings to enhance customer experience"
      ],
      skills: ["Business Strategy", "Brand Development", "Operations Management", "Financial Management"]
    }
  ];

  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <Card key={index} className="p-8 glass hover-scale">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold gradient-text mb-2">{exp.title}</h3>
                  <div className="flex items-center gap-2 text-lg font-medium mb-3">
                    <Building2 className="h-5 w-5 text-primary" />
                    {exp.company}
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {exp.location}
                    </div>
                    <Badge variant="outline" className="glass">
                      {exp.type}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-lg font-semibold text-accent">Key Achievements:</h4>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {exp.achievements.map((achievement, achievementIndex) => (
                    <div key={achievementIndex} className="flex items-start gap-3 p-3 rounded-lg glass hover:bg-primary/5 transition-colors">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed text-sm">{achievement}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <h5 className="text-sm font-semibold text-foreground mb-3">Technologies & Skills:</h5>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex} 
                        variant="secondary" 
                        className="glass hover:bg-primary/20 transition-colors"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;