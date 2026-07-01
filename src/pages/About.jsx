import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Shield, Compass, BadgeCheck, Handshake, Building2, Leaf } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FooterLocationBar from "@/components/FooterLocationBar";
import { Link } from "react-router-dom";
import { TEAM_MEMBERS } from "@/data/teamMembers";
import { WELLS } from "@/assets/wells";

const coreValues = [
  { icon: Compass, title: "Planning", description: "Anticipating and preparing for the future is key to how we function." },
  { icon: BadgeCheck, title: "Professionalism", description: "Responsible, goal oriented, well trained, prudent, accurate and timely in the work we do." },
  { icon: Handshake, title: "Aligning interest", description: "We create and work toward common goals with employees, business partners, consultants and regulators." },
  { icon: Building2, title: "Helping others", description: "We help build a better sector and community where we operate." },
  { icon: Leaf, title: "Good stewards", description: "We seek to conserve energy and protect the environment in every way possible." },
];

const wellsConceptItems = [
  "Construction of a 400,000MT petroleum storage tank farm",
  "Bulk importation and distribution of refined petroleum products",
  "Oil marketing through acquisition, lease, and operation of fuel filling stations",
  "Fuel haulage to the local market and neighbouring countries",
  "Fuel export to neighbouring landlocked countries such as Burkina Faso and Mali",
];


export default function About() {
  const [activeTab, setActiveTab] = useState("mission");
  const teamMembers = TEAM_MEMBERS;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header - Hero */}
      <div className="bg-gradient-to-br from-primary/10 via-background to-secondary/5 text-foreground py-20 pt-[140px] relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-0 w-96 h-96 bg-primary rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        </div>
        <div className="mx-auto my-1 px-3 max-w-7xl relative z-10">
          <div className="text-muted-foreground flex items-center gap-2 mb-6">
            <a href="/Home" className="text-primary hover:text-accent transition-colors">Home</a>
            <span>/</span>
            <span>About Us</span>
          </div>
          <h1 className="mb-4 text-4xl font-bold md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-foreground to-primary">The Wells Story</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">Building a competitive downstream petroleum business guided by core values and practical sector expertise</p>
        </div>
      </div>

      {/* Core Values - FIRST (Foundation) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14">
            <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">The Foundation</span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">The unshakeable principles that guide every decision and action we take</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {coreValues.map((value, i) =>
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gradient-to-br from-white to-muted/30 rounded-xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group border border-primary/10">
                <div className="w-12 h-12 rounded-xl bg-primary/10 group-hover:bg-primary flex items-center justify-center mb-5 transition-colors">
                  <value.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-3 text-foreground">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Overview Section - Who We Are */}
      <section className="py-20 bg-gradient-to-br from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}>
              <span className="inline-block bg-secondary/20 text-secondary-foreground text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">Chapter 1: Who We Are</span>
              <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-6 leading-tight">
                Wells Petroleum <span className="text-primary">&amp;</span> Engineering
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 text-base">
                Wells Petroleum &amp; Engineering Limited is a limited liability company focused on oil and gas,
                energy infrastructure, and downstream petroleum opportunities in Ghana and the wider West African market.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6 text-base">
                Built from years of hands-on experience in oil marketing, we're developing the <strong className="text-foreground">Wells Concept</strong>: an integrated downstream model covering
                storage, bulk importation, distribution, oil marketing, haulage, and regional export.
              </p>

              <div className="mt-8">
                <p className="font-heading font-bold text-sm text-primary uppercase tracking-wider mb-4">Quick Facts</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-primary/20 bg-white p-4 shadow-sm">
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-primary/80">Sector</p>
                    <p className="font-heading mt-2 text-lg font-bold text-foreground">Downstream Energy</p>
                    <p className="mt-1 text-xs text-muted-foreground">Oil & gas distribution</p>
                  </div>
                  <div className="rounded-lg border border-primary/20 bg-white p-4 shadow-sm">
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-primary/80">Model</p>
                    <p className="font-heading mt-2 text-lg font-bold text-foreground">Integrated</p>
                    <p className="mt-1 text-xs text-muted-foreground">Storage to export</p>
                  </div>
                  <div className="rounded-lg border border-primary/20 bg-white p-4 shadow-sm sm:col-span-2">
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-primary/80">Market</p>
                    <p className="font-heading mt-2 text-lg font-bold text-foreground">Ghana &amp; West Africa</p>
                    <p className="mt-1 text-xs text-muted-foreground">Local and regional markets</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={WELLS.vision}
                  alt="Wells Petroleum engineering operations"
                  className="w-full h-[420px] object-cover" />
              </div>
              {/* Info badge */}
              <div className="absolute -bottom-6 -left-6 rounded-xl border-2 border-white bg-primary p-4 shadow-2xl shadow-primary/25 max-w-xs">
                <p className="text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">Our Integrated Model</p>
                <p className="text-white font-bold text-sm">Storage • Importation • Distribution • Marketing • Haulage • Export</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section - Our Direction */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <span className="inline-block bg-secondary/20 text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">Chapter 2: Our Direction</span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">Mission &amp; Vision</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Where we are going and what we aim to achieve</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-secondary/10 to-background rounded-2xl p-8 border border-secondary/20 shadow-lg">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <Compass className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider">Our mission</span>
                  <h3 className="font-heading font-bold text-2xl text-foreground mt-1">Sustainable Energy</h3>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To build a competitive downstream petroleum business that delivers quality, reliable, and timely supply of refined petroleum products to Ghana and neighbouring markets.
              </p>
              <div className="bg-white/50 rounded-lg p-4 mt-6 border border-secondary/10">
                <p className="text-sm text-muted-foreground italic">
                  We bring practical sector experience into a business concept designed for storage, importation, distribution, oil marketing, haulage, and export.
                </p>
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-primary/10 to-background rounded-2xl p-8 border border-primary/20 shadow-lg">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <BadgeCheck className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">Our vision</span>
                  <h3 className="font-heading font-bold text-2xl text-foreground mt-1">Standing Out</h3>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Wells Petroleum seeks to stand out from existing competition by employing a different business model within the current downstream market.
              </p>
              <div className="bg-white/50 rounded-lg p-4 mt-6 border border-primary/10">
                <p className="text-sm text-muted-foreground italic">
                  The ambition is simple and practical: quality, reliable, and timely supply of petroleum products to trusted partners across the region.
                </p>
              </div>
            </motion.div>

            {/* The Wells Concept */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-amber-50 to-background rounded-2xl p-8 border border-amber-200/30 shadow-lg">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-amber-100/50 flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-6 h-6 text-amber-700" />
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">Strategic Model</span>
                  <h3 className="font-heading font-bold text-2xl text-foreground mt-1">The Wells Concept</h3>
                </div>
              </div>
              <ul className="space-y-3">
                {wellsConceptItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <ChevronRight className="w-4 h-4 text-amber-700 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Journey/Story Section */}
      <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <span className="inline-block bg-secondary/20 text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">Chapter 3: Our Journey</span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">From Experience to Innovation</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Built on practical sector knowledge and refined through strategic positioning</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Story narrative */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}>
              <div className="space-y-6">
                <div className="relative pl-8 pb-8 border-l-4 border-primary">
                  <div className="absolute left-[-12px] top-0 w-6 h-6 rounded-full bg-primary border-4 border-background" />
                  <h4 className="font-heading font-bold text-lg text-foreground mb-2">Sector Knowledge</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Wells Petroleum was shaped by hands-on experience in the downstream petroleum sector. Our team has worked with multiple oil marketing companies, understanding the dynamics, challenges, and opportunities that define this industry.
                  </p>
                </div>

                <div className="relative pl-8 pb-8 border-l-4 border-secondary">
                  <div className="absolute left-[-12px] top-0 w-6 h-6 rounded-full bg-secondary border-4 border-background" />
                  <h4 className="font-heading font-bold text-lg text-foreground mb-2">Competitive Opportunity</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Ghana's downstream petroleum sector is competitive, but it remains attractive for companies with disciplined management, strong partnerships, and a clear route to market. We identified this opportunity and built our strategy around it.
                  </p>
                </div>

                <div className="relative pl-8 border-l-4 border-primary/60">
                  <div className="absolute left-[-12px] top-0 w-6 h-6 rounded-full bg-primary/60 border-4 border-background" />
                  <h4 className="font-heading font-bold text-lg text-foreground mb-2">Integrated Business Model</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Rather than compete in a single segment, we developed an integrated approach spanning storage, bulk importation, distribution, oil marketing, tanker haulage, and regional export. This creates competitive advantages through operational efficiency and market responsiveness.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Image section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl h-[480px]">
                <img
                  src={WELLS.mission}
                  alt="Petroleum operations and distribution"
                  className="w-full h-full object-cover" />
              </div>
              
              {/* Key stats overlay */}
              <div className="absolute bottom-0 right-0 left-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">Proposed Storage</p>
                    <p className="text-2xl font-bold">400K MT</p>
                    <p className="text-xs text-white/60">Tank farm capacity</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">Regional Reach</p>
                    <p className="text-2xl font-bold">7+</p>
                    <p className="text-xs text-white/60">Countries served</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet The Team — anchor: Footer links to /About#management-profile */}
      <section id="management-profile" className="py-20 bg-white scroll-mt-28">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">Chapter 4: Leadership</span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4 leading-tight">
              Meet Our <span className="text-primary">Team</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Experienced professionals guiding Wells Petroleum's strategy, operations, and growth across the downstream energy sector.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10 max-w-7xl xl:max-w-[90rem] mx-auto">
            {teamMembers.length === 0 ?
            <div className="col-span-full text-center py-12 text-muted-foreground">
                No team members added yet.
              </div> :
            teamMembers.map((member, i) =>
            <Link
              key={i}
              to={`/TeamMember?id=${member.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-gradient-to-br from-white to-muted/20 rounded-2xl p-7 sm:p-8 shadow-md hover:shadow-xl transition-all duration-300 group border border-border/50 cursor-pointer h-full hover:-translate-y-2">
                <div className="relative mb-6 mx-auto w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:from-primary/30 group-hover:to-secondary/30 transition-all" />
                  <div className="w-full h-full rounded-full border-4 border-white shadow-lg group-hover:shadow-xl transition-shadow bg-white flex items-center justify-center overflow-hidden">
                    <img
                      src={member.photo_url || "/wells-logo.png"}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      style={
                        member.photo_object_position ?
                        { objectPosition: member.photo_object_position } :
                        undefined
                      } />
                  </div>
                </div>
                <h4 className="font-heading font-bold text-lg text-foreground leading-snug mb-1.5 text-center group-hover:text-primary transition-colors">{member.name}</h4>
                <p className="text-primary text-sm font-semibold mb-3 text-center">{member.role}</p>
                <p className="text-muted-foreground text-sm text-center leading-relaxed line-clamp-3">{member.description}</p>
              </motion.div>
            </Link>
            )}
          </div>


        </div>
      </section>

      <FooterLocationBar />

      <Footer />
    </div>);

}
