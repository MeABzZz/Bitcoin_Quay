import Link from "next/link";

import { getDictionary } from "@/lib/i18n";

export default function NotFoundPage() {
  const dict = getDictionary("en");
  return (
    <div className="container page-body narrow">
      <h1>{dict.notFound.title}</h1>
      <p>{dict.notFound.body}</p>
      <Link className="action" href="/">
        {dict.notFound.homeCta}
      </Link>
    </div>
  );
}