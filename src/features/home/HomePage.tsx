import { useLiveQuery } from 'dexie-react-hooks';
import { BrandMark } from '../../components/BrandMark';
import { getSettings } from '../../db/repositories/settings';

const kgFormatter = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });

export function HomePage() {
  const settings = useLiveQuery(() => getSettings(), []);

  return (
    <main className="home">
      <header className="topbar">
        <div className="brand">
          <BrandMark className="brand-mark" />
          <span className="brand-name">Pull Request</span>
        </div>
        <span className="badge">Onda 0</span>
      </header>

      <section className="hero">
        <p className="eyebrow">PWA pessoal de treinos</p>
        <h1>Pull Request</h1>
        <p className="lead">
          Seus treinos, suas cargas, seus recordes. Tudo no seu aparelho, sem conta, sem nuvem e sem
          anúncios.
        </p>
      </section>

      <section className="card" aria-labelledby="fundacao">
        <h2 id="fundacao">Fundação pronta</h2>
        <ul className="checklist">
          <li>Banco local versionado com Dexie e IndexedDB</li>
          <li>PWA instalável com funcionamento offline</li>
          <li>Tema escuro por padrão</li>
          <li>Sem login, sem anúncios e sem telemetria</li>
        </ul>
        <p className="settings-summary">
          {settings
            ? `Padrões: barra de ${kgFormatter.format(settings.barKg)} kg e incremento de ${kgFormatter.format(settings.incrementKg)} kg.`
            : 'Carregando ajustes padrão…'}
        </p>
      </section>

      <section className="card" aria-labelledby="instalar">
        <h2 id="instalar">Instalar no iPhone</h2>
        <ol className="steps">
          <li>Abra o app no Safari.</li>
          <li>
            Toque em <strong>Compartilhar</strong>.
          </li>
          <li>
            Escolha <strong>Adicionar à Tela de Início</strong>.
          </li>
        </ol>
        <p className="note">
          Depois de instalado, o app abre em tela cheia e continua funcionando sem internet.
        </p>
      </section>

      <section className="card card-warning" aria-labelledby="dados">
        <h2 id="dados">Seus dados ficam só aqui</h2>
        <p>
          Treinos e medidas são gravados no IndexedDB deste aparelho; nada é enviado para
          servidores. Limpar os dados do Safari apaga o histórico, por isso o backup em JSON fará
          parte do app.
        </p>
      </section>

      <footer className="footer">
        <p>100% no aparelho · sem conta · sem telemetria</p>
      </footer>
    </main>
  );
}
