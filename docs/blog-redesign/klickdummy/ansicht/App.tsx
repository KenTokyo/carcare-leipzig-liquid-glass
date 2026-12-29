import Layout from '../../../../components/Layout';
import { useSmoothScroll } from '../../../../hooks/useSmoothScroll';
import Hinweis from './grund/Hinweis';
import Ortszeile from './grund/Ortszeile';
import Wegweiser from './grund/Wegweiser';
import { useKlicks } from './grund/klicks';
import { useRahmen } from './grund/stationen';
import { useLage } from './grund/wege';
import { artikelVon } from './grund/inhalt';
import Artikelseite from './artikel/Artikelseite';
import Uebersicht from './uebersicht/Uebersicht';
import Schluss from './Schluss';

const App = () => {
  useSmoothScroll();
  useKlicks();
  useRahmen();
  const { slug } = useLage();
  const artikel = artikelVon(slug);
  return (
    <>
      <Layout>
        <div className="px-6">
          <div className="container mx-auto lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-12 xl:grid-cols-[14rem_minmax(0,1fr)] xl:gap-x-[4.25rem]">
            <Wegweiser />
            <div className="min-w-0 pb-24">{artikel ? <Artikelseite key={artikel.slug} a={artikel} /> : <Uebersicht />}</div>
          </div>
        </div>
        <div id="schluss" data-stelle={artikel ? undefined : 'schluss'}><Schluss /></div>
      </Layout>
      <Ortszeile />
      <Hinweis />
    </>
  );
};
export default App;
