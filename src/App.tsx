import { useState, useEffect } from "react";

const LEVEL_OPTIONS = [
  "Júnior",
  "Pleno",
  "Sênior",
  "Estágio",
  "Tech Lead",
  "Especialista",
  "Coordenador",
  "Gerente",
];
const TECH_OPTIONS = [
  "React",
  "Angular",
  "Vue.js",
  "Node.js",
  "Python",
  "Java",
  "C#",
  "TypeScript",
  "AWS",
  "Docker",
  "Kubernetes",
  "SQL",
  "NoSQL",
];
const JOB_TITLE_OPTIONS = [
  "Desenvolvedor",
  "Analista",
  "Engenheiro de Software",
  "Cientista de Dados",
  "Arquiteto de Software",
  "Product Owner",
  "Scrum Master",
];
const LOCATION_OPTIONS = [
  "Remoto",
  "Acre",
  "Alagoas",
  "Amapá",
  "Amazonas",
  "Bahia",
  "Ceará",
  "Distrito Federal",
  "Espírito Santo",
  "Goiás",
  "Maranhão",
  "Mato Grosso",
  "Mato Grosso do Sul",
  "Minas Gerais",
  "Pará",
  "Paraíba",
  "Paraná",
  "Pernambuco",
  "Piauí",
  "Rio de Janeiro",
  "Rio Grande do Norte",
  "Rio Grande do Sul",
  "Rondônia",
  "Roraima",
  "Santa Catarina",
  "São Paulo",
  "Sergipe",
  "Tocantins",
];

export default function App() {
  const [jobTitle, setJobTitle] = useState("");
  const [level, setLevel] = useState("");
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [query, setQuery] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [copyFeedback, setCopyFeedback] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("queryHistory");
    if (stored) setHistory(JSON.parse(stored));
  }, []);

  const saveHistory = (newQuery: string) => {
    const newHistory = [
      newQuery,
      ...history.filter((q) => q !== newQuery),
    ].slice(0, 10);
    setHistory(newHistory);
    localStorage.setItem("queryHistory", JSON.stringify(newHistory));
  };

  const handleTechSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const tech = e.target.value;
    if (tech && !technologies.includes(tech)) {
      setTechnologies([...technologies, tech]);
    }
  };

  const removeTech = (techToRemove: string) => {
    setTechnologies(technologies.filter((tech) => tech !== techToRemove));
  };

  const generateQuery = () => {
    const techPart =
      technologies.length > 0 ? `(${technologies.join(" OR ")})` : "";
    const levelPart = level ? `"${level}"` : "";
    const locationPart = location ? `"${location}"` : "";
    const titlePart = jobTitle ? `"${jobTitle}"` : "";

    const fullQuery = [titlePart, techPart, levelPart, locationPart]
      .filter(Boolean)
      .join(" AND ");
    setQuery(fullQuery);
    if (fullQuery) saveHistory(fullQuery);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(query);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  const clearInputs = () => {
    setJobTitle("");
    setLevel("");
    setTechnologies([]);
    setLocation("");
    setQuery("");
  };

  return (
    <div className="app-container">
      <div className="container">
        <h1 className="title">Gerador de Query para o LinkedIn</h1>
        <p className="subtitle">
          Crie uma busca precisa preenchendo os campos abaixo. Depois é só
          copiar e colar no LinkedIn!
        </p>
        <p className="subtitle">
          Para otimizar sua busca, navegue na opção "Publicações" e filtre por
          "Mais Recentes".
        </p>
        <div className="form-group">
          <label>Cargo/Vaga</label>
          <select
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          >
            <option value="">Selecione um cargo...</option>
            {JOB_TITLE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Nível</label>
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="">Selecione um nível...</option>
            {LEVEL_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Tecnologias</label>
          <select value="" onChange={handleTechSelect}>
            <option value="">Adicione uma tecnologia...</option>
            {TECH_OPTIONS.filter((tech) => !technologies.includes(tech)).map(
              (opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              )
            )}
          </select>
          {technologies.length > 0 && (
            <div className="tech-tags">
              {technologies.map((tech) => (
                <div key={tech} className="tech-tag">
                  {tech}
                  <button
                    onClick={() => removeTech(tech)}
                    className="remove-tag"
                  >
                    x
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="form-group">
          <label>Local</label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">Selecione um local...</option>
            {LOCATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="button-group">
          <button className="btn btn-primary" onClick={generateQuery}>
            Gerar Query
          </button>
          <button className="btn btn-secondary" onClick={clearInputs}>
            Limpar
          </button>
        </div>
        {query && (
          <div className="query-output">
            <p className="output-label">Sua query gerada:</p>
            <div className="query-box">
              <textarea value={query} readOnly className="query-textarea" />
              <button
                className={`btn btn-copy ${copyFeedback ? "btn-copied" : ""}`}
                onClick={copyToClipboard}
              >
                {copyFeedback ? "Copiado!" : "Copiar"}
              </button>
            </div>
          </div>
        )}
        {history.length > 0 && (
          <div className="history-section">
            <h3 className="history-title">Histórico de Buscas Recentes</h3>
            <ul className="history-list">
              {history.map((q, idx) => (
                <li key={idx}>{q}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <style>{`
        body {
          display: flex;
          justify-content: center;
        }
        ,
        .app-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          background-color: #f0f2f5; /* Um fundo neutro para centralizar o conteúdo */
        }

        .container {
          max-width: 600px;
          width: 100%;
          padding: 24px;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            "Helvetica Neue", Arial, sans-serif;
          background-color: #f7f9fc;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          color: #333;
        }

        .title {
          text-align: center;
          color: #0077b5;
          margin-bottom: 8px;
          font-size: 28px;
        }

        .subtitle {
          text-align: center;
          margin-bottom: 10px;
          color: #555;
          font-size: 16px;
          line-height: 1.5;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          margin-bottom: 20px;
        }

        label {
          font-weight: 600;
          margin-bottom: 8px;
          color: #222;
        }

        input,
        select {
          padding: 12px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 16px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        input:focus,
        select:focus {
          outline: none;
          border-color: #0077b5;
          box-shadow: 0 0 0 3px rgba(0, 119, 181, 0.2);
        }

        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 10px;
        }

        .tech-tag {
          display: flex;
          align-items: center;
          background-color: #eef3f8;
          padding: 6px 10px;
          border-radius: 16px;
          font-size: 14px;
          color: #444;
          transition: background-color 0.2s;
        }

        .remove-tag {
          background: none;
          border: none;
          color: #888;
          margin-left: 6px;
          cursor: pointer;
          font-weight: bold;
          font-size: 12px;
          transition: color 0.2s;
        }

        .remove-tag:hover {
          color: #d12c2c;
        }

        .button-group {
          display: flex;
          gap: 12px;
          margin-top: 20px;
        }

        .btn {
          flex: 1;
          padding: 12px;
          font-size: 16px;
          font-weight: bold;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .btn-primary {
          background-color: #0077b5;
          color: #fff;
        }

        .btn-secondary {
          background-color: #e9ecef;
          color: #495057;
        }

        .query-output {
          margin-top: 30px;
          background-color: #eef3f8;
          padding: 20px;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .output-label {
          font-weight: 600;
          color: #222;
          font-size: 18px;
          margin: 0;
        }

        .query-box {
          position: relative;
        }

        .query-textarea {
          width: 100%;
          min-height: 80px;
          padding: 12px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          background-color: #fff;
          resize: none;
          font-family: monospace;
          color: #000;
          font-size: 14px;
        }

        .btn-copy {
          position: absolute;
          bottom: 10px;
          right: 10px;
          width: auto;
          padding: 8px 16px;
          background-color: #28a745;
          color: #fff;
          font-weight: normal;
          font-size: 14px;
          border-radius: 6px;
          box-shadow: none;
          transition: background-color 0.2s;
        }

        .btn-copy.btn-copied {
          background-color: #1a8f34;
        }

        .history-section {
          margin-top: 30px;
          padding: 20px;
          background-color: #fff;
          border-radius: 12px;
          border: 1px solid #e9ecef;
        }

        .history-title {
          margin: 0 0 16px 0;
          font-size: 18px;
          color: #222;
        }

        .history-list {
          list-style-type: none;
          padding: 0;
          margin: 0;
        }

        .history-list li {
          background-color: #f8f9fa;
          padding: 10px 15px;
          border-radius: 6px;
          margin-bottom: 8px;
          font-family: monospace;
          color: #444;
          font-size: 14px;
          word-break: break-all;
        }
      `}</style>
    </div>
  );
}
