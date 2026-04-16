import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Target, Heart, Lightbulb } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const values = [
  {
    icon: Target,
    title: 'Precision over volume',
    description:
      'We take on fewer clients so we can go deeper. Every engagement gets our full attention and a solution built specifically for your context.',
  },
  {
    icon: Heart,
    title: 'Human-centered systems',
    description:
      'The best system is one people actually use. We design with behavior in mind — reducing friction, not adding it.',
  },
  {
    icon: Lightbulb,
    title: 'Teach, don\'t just deliver',
    description:
      'We document everything and train your team. When we leave, you\'re fully equipped to maintain and evolve the system yourself.',
  },
];

const team = [
  {
    name: 'Elara Voss',
    role: 'Founder & Lead Consultant',
    bio: 'Former operations lead at two Y Combinator startups. Obsessed with the intersection of systems thinking and human behavior.',
    imageUrl:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
  },
  {
    name: 'James Okafor',
    role: 'Automation Specialist',
    bio: 'Built workflow systems for teams ranging from 5 to 500. Believes that the best automation is invisible.',
    imageUrl:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
  },
  {
    name: 'Mia Tanaka',
    role: 'Knowledge Systems Designer',
    bio: 'Information architect with a background in UX. Turns complex knowledge into navigable, searchable systems.',
    imageUrl:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
  },
];

const About: React.FC = () => {
  return (
    <div className="bg-[hsl(210,20%,7%)] min-h-screen">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[hsl(195,60%,55%)] text-sm font-medium uppercase tracking-widest mb-4">
            About
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            We believe clarity
            <br />
            is a competitive advantage.
          </h1>
          <p className="text-white/55 text-lg leading-relaxed max-w-2xl">
            Orderly was founded on a simple observation: most teams are drowning in digital noise,
            not because they lack tools, but because they lack structure. We exist to change that.
          </p>
        </motion.div>
      </section>

      {/* Story */}
      <section className="py-16 border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=500&fit=crop"
                alt="The Orderly team working together in a bright, modern office"
                width={700}
                height={500}
                className="w-full rounded-2xl object-cover border border-white/10"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white">Our story</h2>
              <p className="text-white/60 text-base leading-relaxed">
                Orderly started in 2021 when our founder, Elara Voss, noticed a pattern: every
                fast-growing team she worked with had the same problem. Great people, great
                intentions — but digital environments that actively slowed them down.
              </p>
              <p className="text-white/60 text-base leading-relaxed">
                She started helping teams one at a time, and the results were consistent: less time
                searching, more time building. Less confusion, more confidence. The work spoke for
                itself, and Orderly grew from a solo practice into a small, focused team of
                specialists.
              </p>
              <p className="text-white/60 text-base leading-relaxed">
                Today we work with startups, agencies, and remote-first companies across the globe —
                all united by the belief that a well-organized digital environment is one of the
                highest-leverage investments a team can make.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[hsl(195,60%,55%)] text-sm font-medium uppercase tracking-widest mb-4">
            Our Values
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
            How we work
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="p-8 rounded-2xl border border-white/10 bg-white/5"
            >
              <div className="w-12 h-12 rounded-xl bg-[hsl(195,60%,45%)]/15 flex items-center justify-center mb-6">
                <value.icon className="w-5 h-5 text-[hsl(195,60%,55%)]" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-white mb-3">{value.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-24 border-t border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <p className="text-[hsl(195,60%,55%)] text-sm font-medium uppercase tracking-widest mb-4">
              The Team
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
              Small team, deep expertise
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group text-center"
              >
                <div className="relative w-32 h-32 mx-auto mb-6">
                  <img
                    src={member.imageUrl}
                    alt={`Portrait of ${member.name}, ${member.role} at Orderly`}
                    width={128}
                    height={128}
                    className="w-full h-full rounded-full object-cover border-2 border-white/10 group-hover:border-[hsl(195,60%,45%)]/50 transition-colors duration-300"
                  />
                </div>
                <h3 className="font-serif text-lg font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-[hsl(195,60%,55%)] text-xs font-medium uppercase tracking-wider mb-4">
                  {member.role}
                </p>
                <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl font-bold text-white mb-6">
              Let's work together
            </h2>
            <p className="text-white/55 text-lg mb-10 max-w-xl mx-auto">
              We're selective about the projects we take on — which means every client gets our
              best work.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[hsl(195,60%,45%)] text-[hsl(210,20%,8%)] font-semibold hover:bg-[hsl(195,60%,52%)] hover:scale-105 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(195,60%,45%)] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(210,20%,7%)]"
            >
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;