import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { Mail } from "lucide-react";
import { socials } from "../../data/site";

const ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  leetcode: SiLeetcode,
  mail: Mail,
};

export function SocialLinks({
  className = "",
  itemClassName = "",
  iconClassName = "h-[1.05rem] w-[1.05rem]",
  omitEmail = false,
}) {
  const items = socials.filter((social) => !(omitEmail && social.icon === "mail"));

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {items.map((social) => {
        const Icon = ICONS[social.icon];
        const isMail = social.icon === "mail";

        return (
          <a
            key={social.name}
            href={social.href}
            className={`icon-link ${itemClassName}`}
            aria-label={`${social.name}${isMail ? "" : ` — ${social.handle}`}`}
            title={`${social.name} — ${social.handle}`}
            {...(isMail
              ? {}
              : { target: "_blank", rel: "noopener noreferrer" })}
          >
            <Icon className={iconClassName} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

export default SocialLinks;
