export default function Home() {
  const idFrameworks = [
    {
      title: "Action Mapping",
      description:
        "When the real need is behaviour change, not more content. Cuts through scope creep ruthlessly.",
    },
    {
      title: "Understanding by Design (UbD)",
      description:
        "When I need to design backwards from a meaningful outcome. Keeps the goal in view before a single slide is touched.",
    },
    {
      title: "ADDIE",
      description:
        "When a project needs structure and stakeholder checkpoints. Gives everyone a shared language for each phase.",
    },
    {
      title: "SAM (Successive Approximation)",
      description:
        "When speed matters and iteration is possible. Gets something real in front of learners fast.",
    },
    {
      title: "Constructivist Learning Theory",
      description:
        "When learners need to build understanding through experience. Informs how I design activities and reflection, not just content delivery.",
    },
    {
      title: "Kirkpatrick Model",
      description:
        "When I need to demonstrate real impact. Keeps evaluation designed in from the start, not added as an afterthought.",
    },
  ];

  const aiTechniques = [
    {
      title: "Chain-of-thought prompting",
      description:
        "Getting AI to reason step by step through complex ID problems, rather than jumping to a surface-level answer.",
    },
    {
      title: "Self-consistency testing",
      description:
        "Running the same prompt multiple ways and comparing outputs to find the most reliable response, especially for objectives and assessments.",
    },
    {
      title: "Red teaming",
      description:
        "Deliberately trying to break or confuse an AI tool to find its failure points before learners encounter them.",
    },
    {
      title: "Situational prompting",
      description:
        "Matching the prompt structure and technique to the task at hand, not using the same approach for everything.",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">

      {/* Headline + Tagline */}
      <section className="mb-14">
        <h1 className="font-[family-name:var(--font-lora)] text-4xl sm:text-5xl font-semibold text-[#2A2825] leading-tight mb-6">
          About my approach
        </h1>
        <p className="font-[family-name:var(--font-lora)] text-lg text-[#6B6762] italic leading-relaxed">
          &lsquo;A jack of all trades is a master of none, but oftentimes better than a master of one.&rsquo;
        </p>
      </section>

      {/* Intro */}
      <section className="mb-14 space-y-5 text-[1.0625rem] leading-relaxed text-[#2A2825]">
        <p>
          I&rsquo;m Alejandra, an instructional designer who has been in this field long enough to see
          many trends come and go. Remember &lsquo;learning styles&rsquo;? Or when &lsquo;badging&rsquo; was the height
          of gamification? I&rsquo;ve lived through enough L&D revolutions to approach new ones with
          equal parts curiosity and scepticism. Which is exactly how I&rsquo;m approaching AI.
        </p>
        <p>
          I&rsquo;m not going to tell you I&rsquo;m an AI expert. Nobody with two years of experience in a field
          that barely existed three years ago should call themselves that. What I am is a good
          instructional designer who&rsquo;s been paying close attention, experimenting carefully, and
          thinking hard about what AI can actually do and what it can&rsquo;t.
        </p>
      </section>

      {/* Pull Quote */}
      <section className="mb-16">
        <blockquote className="border-l-2 border-[#E5E0D8] pl-8 py-2">
          <p className="font-[family-name:var(--font-lora)] text-xl sm:text-2xl text-[#2A2825] leading-relaxed italic">
            The AI genie is out of the bottle. I&rsquo;m not here to pretend otherwise, or to be an
            uncritical evangelist for it. I&rsquo;m here to figure out how to use it thoughtfully, to
            stretch what&rsquo;s possible in instructional design without losing sight of what actually
            makes learning work.
          </p>
        </blockquote>
      </section>

      {/* Why I don't follow one framework */}
      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-lora)] text-2xl sm:text-3xl font-semibold text-[#2A2825] mb-6">
          Why I don&rsquo;t follow one framework
        </h2>
        <div className="space-y-5 text-[1.0625rem] leading-relaxed text-[#2A2825]">
          <p>
            I&rsquo;ve studied a lot of ID frameworks over the years. Action Mapping, Understanding by
            Design, ADDIE, SAM, Kirkpatrick, constructivist learning theory. I know them well enough
            to know that none of them do everything. Each one was built to solve a specific problem,
            and each one has blind spots.
          </p>
          <p>
            The mistake I see a lot is practitioners picking one framework and applying it to
            everything, whether it fits or not. Good instructional design isn&rsquo;t about loyalty to a
            methodology. It&rsquo;s about understanding the problem in front of you and knowing which
            tools are most likely to help.
          </p>
          <p>
            That&rsquo;s the skill I&rsquo;ve spent years developing. Not mastery of any one approach, but
            judgment about when to use which one.
          </p>
        </div>
      </section>

      {/* ID Frameworks Cards */}
      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-lora)] text-2xl sm:text-3xl font-semibold text-[#2A2825] mb-8">
          The ID frameworks I draw on
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {idFrameworks.map((item) => (
            <div
              key={item.title}
              className="bg-[#F2EDE6] border border-[#E5E0D8] rounded-md p-6"
            >
              <h3 className="font-[family-name:var(--font-inter)] font-semibold text-[#2A2825] text-sm mb-2">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#6B6762]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How I'm using AI */}
      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-lora)] text-2xl sm:text-3xl font-semibold text-[#2A2825] mb-6">
          How I&rsquo;m using AI, carefully
        </h2>
        <div className="space-y-5 text-[1.0625rem] leading-relaxed text-[#2A2825]">
          <p>
            AI is another tool in the toolkit. A powerful one, and one that&rsquo;s changing what&rsquo;s
            possible in instructional design, but still a tool. I treat it the same way I treat ID
            frameworks: I try to understand what it&rsquo;s good at, where it breaks down, and when to
            put it down and do something a different way.
          </p>
          <p>
            In practice that means using techniques like chain-of-thought prompting to get more
            reliable outputs for complex ID tasks, self-consistency testing to sense-check
            assessments and learning objectives, and red teaming to find the failure points in
            chatbots and scenarios before learners do.
          </p>
          <p>
            It also means being honest about what AI produces and what still needs a human. The
            judgment about what makes learning actually stick, that&rsquo;s not something I&rsquo;m outsourcing.
          </p>
        </div>
      </section>

      {/* AI Techniques Cards */}
      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-lora)] text-2xl sm:text-3xl font-semibold text-[#2A2825] mb-8">
          AI techniques I use
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {aiTechniques.map((item) => (
            <div
              key={item.title}
              className="bg-[#F2EDE6] border border-[#E5E0D8] rounded-md p-6"
            >
              <h3 className="font-[family-name:var(--font-inter)] font-semibold text-[#2A2825] text-sm mb-2">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#6B6762]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Note */}
      <section className="border-t border-[#E5E0D8] pt-10">
        <p className="text-sm text-[#6B6762] leading-relaxed italic">
          <span className="not-italic font-medium text-[#2A2825]">A note on how this page was written.</span>{" "}
          The ideas here are mine, built up over years of practice and fairly strongly held
          opinions. The writing? That&rsquo;s a collaboration. I used Claude to help turn a series of
          passionate rants about instructional design into something resembling coherent website
          copy. Which feels like a fitting illustration of the point: AI didn&rsquo;t generate my
          thinking, but it did help me communicate it. That&rsquo;s the kind of use I find genuinely
          useful.
        </p>
      </section>

    </div>
  );
}
