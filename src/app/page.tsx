import React from "react";

interface ArtFile {
  src: string;
  label: string;
}

interface ProjectSection {
  id: string;
  title: string;
  badge: string;
  description: string;
  itchUrl?: string;
  githubUrl?: string;
  images: ArtFile[];
}

const PROJECTS: ProjectSection[] = [
  {
    id: "firehose",
    title: "Firehose: Kerana Origins",
    badge: "Unity • Pixel Art Top-Down",
    description:
      "Projeto iniciado na disciplina de Desenvolvimento de Jogos e aprofundado posteriormente. Criação completa da protagonista Kerana, sprites animados, inimigos, tilesets e elementos de interface.",
    itchUrl: "https://kerana-abaete.itch.io/firehose-kerana-origins",
    githubUrl: "https://github.com/souza-luiza/Kerana-Firehose",
    images: [
      // Troque pelos nomes exatos dos arquivos que você subiu em public/Firehose/
      { src: "/Firehose/kerana.gif", label: "Kerana — Idle / Movimento" },
      { src: "/Firehose/cenario.png", label: "Tileset & Cenário" },
    ],
  },
  {
    id: "quito",
    title: "Quito (Bicudinho) — Game Jam UNIFESP",
    badge: "1º Lugar • Game Jam",
    description:
      "Jogo vencedor desenvolvido em equipe de 3 pessoas sob prazo reduzido. Produção de sprites, animações de personagem, cenários e ícones de interface prontos para engine.",
    itchUrl: "https://calderaro.itch.io/quito",
    images: [
      // Troque pelos nomes exatos dos arquivos em public/Bicudinho/ (ou public/Quito/)
      { src: "akemiikemoto/portfolio-pixelart/public/Quito/bicudinho_idle.gif", label: "Bicudinho — Idle" },
      { src: "/public/Quito/bicudinho_happy.gif", label: "Bicudinho — Happy" },
    ],
  },
  {
    id: "galactis",
    title: "Galactis MIPS",
    badge: "Arquitetura e Org. de Computadores",
    description:
      "Jogo desenvolvido para a disciplina de AOC em Assembly MIPS, exigindo otimização extrema de sprites, paletas e lógica gráfica em baixo nível.",
    githubUrl: "https://github.com/FelipeEstevanatto/Galactis-MIPS",
    images: [
      { src: "/Galactis/gameplay.png", label: "Tela de Jogo — MIPS" },
    ],
  },
  {
    id: "hellorun",
    title: "HelloRun — Computação Gráfica",
    badge: "UNIFESP • CG",
    description:
      "Projeto acadêmico focado em fundamentos gráficos, construção de cenários, telas de menu e elementos visuais interativos.",
    githubUrl: "https://github.com/JoaoPedroZampoli/Trabalho-CG-Unifesp",
    images: [
      { src: "/HelloRun/menu.png", label: "Interface & Cenário" },
    ],
  },
  {
    id: "estudos",
    title: "Estudos, Ícones & Conceitos Visuais",
    badge: "Pixel Art • UI & Props",
    description:
      "Explorações de estilo, ícones de interface, objetos de cenário e estudos de direção de arte.",
    images: [
      { src: "/Extras/icone-1.png", label: "Ícones de Interface" },
      { src: "/Extras/estudo-topdown.png", label: "Estudo Top-Down" },
    ],
  },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Barra Superior */}
      <header className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="font-mono text-sm font-bold tracking-wider text-emerald-400">
            LETÍCIA IKEMOTO // PIXEL ART
          </span>
          <nav className="flex items-center gap-5 text-sm text-zinc-300">
            <a href="#projetos" className="hover:text-emerald-400 transition">
              Projetos
            </a>
            <a
              href="/curriculo-leticia-ikemoto.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-emerald-500 px-3.5 py-1.5 font-semibold text-zinc-950 hover:bg-emerald-400 transition"
            >
              Currículo (PDF)
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-14 space-y-16">
        {/* Hero / Apresentação */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 space-y-5">
          <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400">
            Disponível para oportunidades • Pixel Art & Game Dev
          </span>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl text-white">
            Letícia Akemi Ikemoto
          </h1>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
            Artista de Pixel Art e estudante de Ciência da Computação na
            UNIFESP. Crio sprites, tilesets top-down e interfaces 2D pensados
            para jogabilidade, leitura visual clara e identidade narrativa.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 text-sm">
            <a
              href="https://www.linkedin.com/in/leticia-akemi-ikemoto"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-zinc-100 hover:border-emerald-500 transition"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/akemiikemoto"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-zinc-300 hover:text-white transition"
            >
              GitHub ↗
            </a>
            <a
              href="https://kerana-abaete.itch.io/firehose-kerana-origins"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-zinc-300 hover:text-white transition"
            >
              Itch.io ↗
            </a>
          </div>
        </section>

        {/* Projetos */}
        <section id="projetos" className="space-y-14">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                    {project.badge}
                  </span>
                  <h2 className="text-2xl font-bold text-white">
                    {project.title}
                  </h2>
                  <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="flex shrink-0 gap-3 text-xs font-semibold">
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
                      className="rounded-lg border border-zinc-700 bg-zinc-800 px-3.5 py-2 text-zinc-200 hover:border-zinc-500 transition"
                    >
                      Ver Código ↗
                    </a>
                  )}
                </div>
              </div>

              {/* Grid de Sprites */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {project.images.map((img) => (
                  <div
                    key={img.src}
                    className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 flex flex-col"
                  >
                    <div className="flex h-44 items-center justify-center p-4 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:12px_12px]">
                      <img
                        src={img.src}
                        alt={img.label}
                        className="pixelated max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-110"
                      />
                    </div>
                    <div className="border-t border-zinc-800 bg-zinc-900/80 px-3 py-2">
                      <p className="truncate font-mono text-xs text-zinc-300">
                        {img.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-zinc-800 py-8 text-center text-xs font-mono text-zinc-500">
        Letícia Akemi Ikemoto • São José dos Campos, SP • (11) 94502-6592
      </footer>
    </div>
  );
}