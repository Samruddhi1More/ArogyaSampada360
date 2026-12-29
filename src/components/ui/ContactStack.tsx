import { site } from "@/content/site";

export function ContactStack({
  linkClassName = "font-semibold text-forest",
}: {
  linkClassName?: string;
}) {
  return (
    <div className="space-y-2">
      <p>{site.address}</p>
      <ul className="space-y-1">
        {site.phones.map((phone) => (
          <li key={phone}>
            <a href={`tel:${phone}`} className={linkClassName}>
              {phone}
            </a>
          </li>
        ))}
      </ul>
      <ul className="space-y-1">
        {site.emails.map((email) => (
          <li key={email}>
            <a href={`mailto:${email}`} className={linkClassName}>
              {email}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
