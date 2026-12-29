/** Zeigt an, dass ein Artikel noch nicht freigegeben ist. Nur im Build mit Entwürfen zu sehen (data/wissen/beitraege/). */
const Entwurfsmarke = ({ text }: { text: string }) => <b data-suche="aus" data-entwurf="" className="mr-2 inline-block font-bold text-blue-600">{text}</b>;

export default Entwurfsmarke;
