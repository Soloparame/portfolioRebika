import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FolderKanban,
  Workflow,
  Database,
  BarChart3,
  Users,
  Zap,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const services = [
  {
    icon: FolderKanban,
    title: 'Digital Workspace Setup',
    tagline: 'From scattered to structured',
    description:
      'We audit your current digital environment and redesign it from the ground up. File naming conventions, folder hierarchies, cloud storage architecture, and tool consolidation — all tailored to how your team actually works.',
    deliverables: [
      'Full digital audit report',
      'Custom folder & naming system',
      'Tool stack recommendation',
      'Team onboarding guide',
    ],
  },
  {
    icon: Workflow,
    title: 'Process Automation',
    tagline: 'Work smarter, not harder',
    description:
      'We identify repetitive manual tasks and replace them with intelligent automations. From email routing to project triggers, we build workflows that run in the background so your team can focus on high-value work.',
    deliverables: [
      'Process mapping workshop',
      'Automation blueprint',
      'Implementation & testing',
      'Maintenance documentation',
    ],
  },
  {
    icon: Database,
    title: 'Knowledge Management',
    tagline: 'One source of truth',
    description:
      'We design and build knowledge bases that your team will actually use. Structured wikis, searchable documentation, and onboarding hubs — built with the right tool for your team size and culture.',
    deliverables: [
      'Information architecture design',
      'Wiki or docs platform setup',
      'Content migration support',
      'Search & tagging system',
    ],
  },
  {
    icon: BarChart3,
    title: 'Productivity Analytics',
    tagline: 'Measure what matters',
    description:
      'We set up dashboards and reporting systems that give you real visibility into how your team spends time and where bottlenecks live. Data-driven decisions start with clean, accessible data.',
    deliverables: [
      'KPI definition workshop',
      'Dashboard design & build',
      'Data pipeline setup',
      'Monthly review template',
    ],
  },
  {
    icon: Users,
    title: 'Team Onboarding Systems',
    tagline: 'First impressions that last',
    description:
      'A great onboarding experience reduces ramp time and increases retention. We build structured onboarding flows that give new hires everything they need from day one.',
    deliverables: [
      'Onboarding journey map',
      'Resource hub creation',
      'Checklist & milestone system',
      'Feedback loop setup',
    ],
  },
  {
    icon: Zap,
    title: 'Digital Clarity Sprint',
    tagline: 'Fast results, lasting impact',
    description:
      'A focused 2-week engagement for teams that need quick wins. We tackle your most pressing digital disorganization problem and deliver a working solution with documentation.',
    deliverables: [
      'Scoped problem definition',
      '2-week implementation',
      'Handoff documentation',
      '30-day follow-up check-in',
    ],
  },
];

const Services: React.FC = () => {
  return (
    <div className="bg-[hsl(210,20%,7%)] min-h-screen">
      <Header />

      <section className="pt-32 pb-16 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[hsl(195,60%,55%)] text-sm font-medium uppercase tracking-widest mb-4">
            Services
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6">
            Everything you need to get organized
          </h1>
          <p className="text-white/55 text-lg leading-relaxed max-w-2xl mx-auto">
            Each service is designed to solve a specific layer of digital disorganization. Engage
            with one or combine them for a full transformation.
          </p>
        </motion.div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              className="group p-8 rounded-2xl border border-white/10 bg-white/5 hover:border-[hsl(195,60%,45%)]/30 hover:bg-white/8 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start gap-5 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[hsl(195,60%,45%)]/15 flex items-center justify-center flex-shrink-0 group-hover:bg-[hsl(195,60%,45%)]/25 transition-colors duration-300">
                  <service.icon className="w-5 h-5 text-[hsl(195,60%,55%)]" />
                </div>
                <div>
                  <p className="text-[hsl(195,60%,55%)] text-xs font-medium uppercase tracking-wider mb-1">
                    {service.tagline}
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-white">{service.title}</h2>
                </div>
              </div>
              <p className="text-white/55 text-sm leading-relaxed mb-6">{service.description}</p>
              <div className="space-y-2.5">
                <p className="text-white/40 text-xs uppercase tracking-wider font-medium">
                  Deliverables
                </p>
                {service.deliverables.map((d) => (
                  <div key={d} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[hsl(195,60%,55%)] flex-shrink-0" />
                    <span className="text-white/65 text-sm">{d}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl font-bold text-white mb-6">
              Not sure where to start?
            </h2>
            <p className="text-white/55 text-lg mb-10 max-w-xl mx-auto">
              Book a free discovery call and we'll help you identify the highest-leverage place to
              begin your digital transformation.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[hsl(195,60%,45%)] text-[hsl(210,20%,8%)] font-semibold hover:bg-[hsl(195,60%,52%)] hover:scale-105 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(195,60%,45%)] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(210,20%,7%)]"
            >
              Book a Free Call <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;