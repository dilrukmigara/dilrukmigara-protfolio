import { Award, Users, Trophy, Target, Shield, Star } from "lucide-react";

export function Leadership() {
  const timeline = [
    {
      year: "2025 – 2026",
      title: "Vice President",
      organization: "CSE Student Community - SLIIT",
      description:
        "Also a committee member of the Faculty of Computing Student Community. Leading student initiatives, organizing technical workshops, and fostering a collaborative learning environment for 500+ engineering students.",
      icon: Users,
      color: "#72caff",
    },
    {
      year: "2022 - Present",
      title: "Co-Founder & Managing Director",
      organization: "Goal Digitals",
      description:
        "Building and scaling a digital marketing agency, managing client relationships, and leading a team of creative professionals.",
      icon: Target,
      color: "#64e2c0",
    },
    {
      year: "2020 – 2024",
      title: "Youth Club Federations",
      organization: "Kalutara & Palindanuwara",
      description:
        "Vice President of the Kalutara District Federation and President of the Palindanuwara Divisional Federation of Youth Clubs.",
      icon: Users,
      color: "#ffc17d",
    },
    {
      year: "2015 – 2020",
      title: "Company Sergeant Major",
      organization: "National Cadet Corps",
      description:
        "Served as school Platoon Sergeant and Company Sergeant Major in the 12th Battalion, Kalutara. Completed advanced and sergeant training and attended six camps at Rantambe. Led drill parades and mentored junior cadets.",
      icon: Shield,
      color: "#72caff",
    },
    {
      year: "2018 - 2020",
      title: "Senior Prefect",
      organization: "School Leadership",
      description:
        "Served as a role model for students, organized school events, and maintained discipline while fostering a positive learning environment.",
      icon: Star,
      color: "#64e2c0",
    },
  ];

  const achievements = [
    {
      icon: Trophy,
      title: "Leadership Excellence",
      description:
        "Recognized for outstanding leadership in both academic and military settings",
      color: "#72caff",
    },
    {
      icon: Award,
      title: "Community Impact",
      description:
        "Organized 15+ technical workshops and mentored 100+ students",
      color: "#64e2c0",
    },
    {
      icon: Users,
      title: "Team Building",
      description:
        "Successfully built and managed cross-functional teams in various capacities",
      color: "#72caff",
    },
  ];

  return (
    <section id="leadership" className="shell community">
      <div>
        <small>Beyond engineering</small>
        <h2>Leadership</h2>
        <p>{achievements[1].description}.</p>
      </div>
      <div>
        {timeline.map(({ year, title, organization, description }) => (
          <details key={title}>
            <summary>
              <span>
                <b>{title}</b>
                {organization}
              </span>
              <time>{year}</time>
            </summary>
            <p>{description}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
