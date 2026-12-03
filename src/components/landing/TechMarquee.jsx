
import {
  SiReact,
  SiPython,
  SiJavascript,
  SiDocker,
  SiLinux,
  SiMongodb,
  SiKubernetes,
  SiTypescript,
} from "react-icons/si";

const technologies = [
  { name: "React", icon: SiReact },
  { name: "Python", icon: SiPython },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Docker", icon: SiDocker },
  { name: "Linux", icon: SiLinux },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Kubernetes", icon: SiKubernetes },
  { name: "TypeScript", icon: SiTypescript },
];

export default function TechMarquee() {
  return (
    <section className="overflow-hidden border-b border-border py-10">
      <p
        className="
          mb-8 text-center text-xs font-medium
          uppercase tracking-[0.25em] text-muted
        "
      >
        Explore technologies. Build your expertise.
      </p>

      <div
        className="
          relative overflow-hidden
          [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]
        "
      >
        <div className="tech-marquee flex w-max">
          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1}
              className="flex shrink-0 items-center gap-16 pr-16"
            >
              {technologies.map((technology) => {
                const Icon = technology.icon;

                return (
                  <div
                    key={technology.name}
                    className="
                      flex items-center gap-3
                      whitespace-nowrap text-muted
                    "
                  >
                    <Icon size={27} />

                    <span className="font-display text-lg font-medium">
                      {technology.name}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
