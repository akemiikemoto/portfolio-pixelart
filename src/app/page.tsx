import fs from "fs";
import path from "path";
import React from "react";

interface ProjectSection {
  id: string;
  folderName: string;
  title: string;
  badge: string;
  description: string;
  itchUrl?: string;
  githubUrl?: string;
}

const PROJECTS: ProjectSection[] = [
  {
    id: "firehose",
    folderName: "Firehose",
    title: "Firehose: Kerana Origins",
    badge: "Unity • Pixel Art Top-Down",
    description:
      "Projeto iniciado na disciplina de Desenvolvimento de Jogos e aprofundado posteriormente. Criação completa da protagonista Kerana, sprites animados, inimigos, tilesets e elementos de interface.",
    itchUrl: "https://kerana-abaete.itch.io/firehose-kerana-origins",
    githubUrl: "https://github.com/souza-luiza/Kerana-Firehose",
  },
  {
    id: "Quito",
    folderName: "Quito",
    title: "Quito / Quito — Game Jam UNIFESP",
    badge: "1º Lugar • Game Jam",
    description:
      "Jogo vencedor desenvolvido em equipe de 3 pessoas sob prazo reduzido. Produção de sprites, animações de personagem, cenários e ícones de interface prontos para engine.",
    itchUrl: "https://calderaro.itch.io/quito",
  },
  {
    id: "galactis",
    folderName: "Galactis",
    title: "Galactis MIPS",
    badge: "Arquitetura e Org. de Computadores",
    description:
      "Jogo desenvolvido para a disciplina de AOC em Assembly MIPS, exigindo otimização extrema de sprites, paletas e lógica gráfica em baixo nível.",
    githubUrl: "https://github.com/FelipeEstevanatto/Galactis-MIPS",
  },
  {
    id: "hellorun",
    folderName: "HelloRun",
    title: "HelloRun — Computação Gráfica",
    badge: "UNIFESP • CG",
    description:
      "Projeto acadêmico focado em fundamentos gráficos, construção de cenários, telas de menu e elementos visuais interativos.",
    githubUrl: "https://github.com/JoaoPedroZampoli/Trabalho-CG-Unifesp",
  },
];

function getProjectImages(folderName: string): string[] {
  const dirPath = path.join(process.cwd(), "public", folderName);
  if (!fs.existsSync(dirPath)) return [];

  const validExtensions = [".png", ".gif", ".jpg", ".jpeg", ".webp"];
  return fs
    .readdirSync(dirPath)
    .filter((file) =>
      validExtensions.includes(path.extname(file).toLowerCase())
    )
    .map((file) => `/${folderName}/${file}`);
}

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500 selection:text-zinc-950">
      {/* Navegação Superior */}
      <header className="sticky top-0 z-10 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="font-mono text-sm font-bold tracking-wider text-emerald-400">
            LETÍCIA IKEMOTO // PIXEL ART
          </span>
          <nav className="flex items-center gap-5 text-sm text-zinc-400">
            <a href="#projetos" className="hover:text-zinc-100 transition">
              Projetos
            </a>
            <a
              href="/curriculo-leticia-ikemoto.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-emerald-500 px-3 py-1.5 font-medium text-zinc-950 hover:bg-emerald-400 transition"
            >
              Currículo (PDF)
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-14 space-y-20">
        {/* Apresentação */}
        <section className="space-y-5">
          <div className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400">
            Disponível para oportunidades • Pixel Art & Game Dev
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Letícia Akemi Ikemoto
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
            Artista de Pixel Art e estudante de Ciência da Computação na
            UNIFESP. Crio sprites, tilesets top-down e interfaces 2D pensados
            para jogabilidade, leitura visual clara e identidade narrativa.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 text-sm">
            <a
              href="https://www.linkedin.com/in/leticia-akemi-ikemoto"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 font-medium hover:border-emerald-500 transition"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/akemiikemoto"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-800 px-4 py-2 text-zinc-400 hover:text-zinc-100 transition"
            >
              GitHub ↗
            </a>
            <a
              href="https://kerana-abaete.itch.io/firehose-kerana-origins"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-800 px-4 py-2 text-zinc-400 hover:text-zinc-100 transition"
            >
              Itch.io ↗
            </a>
          </div>
        </section>

        {/* Seções de Projetos + Galerias Automáticas */}
        <section id="projetos" className="space-y-16">
          {PROJECTS.map((project) => {
            const images = getProjectImages(project.folderName);

            return (
              <div
                key={project.id}
                className="space-y-6 border-t border-zinc-800 pt-10"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div className="space-y-2">
                    <span className="font-mono text-xs text-emerald-400">
                      {project.badge}
                    </span>
                    <h2 className="text-2xl font-bold text-zinc-100">
                      {project.title}
                    </h2>
                    <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                  </div>

                  {/* Botões de Link do Jogo / Código */}
                  <div className="flex shrink-0 gap-3 text-xs font-medium">
                    {project.itchUrl && (
                      <a
                        href={project.itchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-emerald-500/15 border border-emerald-500/40 px-3.5 py-2 text-emerald-300 hover:bg-emerald-500/25 transition"
                      >
                        Jogar no Itch.io ↗
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-zinc-300 hover:border-zinc-500 transition"
                      >
                        Ver no GitHub ↗
                      </a>
                    )}
                  </div>
                </div>

                {/* Grid de Sprites e GIFs da Pasta */}
                {images.length > 0 ? (
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                    {images.map((src) => {
                      const fileName = src
                        .split("/")
                        .pop()
                        ?.replace(/\.[^/.]+$/, "")
                        .replace(/[-_]/g, " ");

                      return (
                        <div
                          key={src}
                          className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 flex flex-col"
                        >
                          <div className="flex h-44 items-center justify-center bg-zinc-950 p-4">
                            <img
                              src={src}
                              alt={fileName || project.title}
                              className="pixelated max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-110"
                            />
                          </div>
                          <div className="border-t border-zinc-800/80 px-3 py-2">
                            <p className="truncate font-mono text-xs text-zinc-400 capitalize">
                              {fileName}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="rounded-lg border border-dashed border-zinc-800 p-4 font-mono text-xs text-zinc-500">
                    Adicione arquivos .png ou .gif na pasta public/
                    {project.folderName} para exibi-los aqui.
                  </p>
                )}
              </div>
            );
          })}
        </section>
      </main>

      {/* Rodapé */}
      <footer className="border-t border-zinc-800 py-8 text-center text-sm text-zinc-500">
        Letícia Akemi Ikemoto • São José dos Campos, SP • (11) 94502-6592
      </footer>
    </div>
  );
}