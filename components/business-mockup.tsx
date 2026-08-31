"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRightIcon, InstagramIcon } from "@/components/icons";
import { poolProfiSite } from "@/data/pool-profi-site";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export function BusinessMockup() {
  return (
    <motion.div
      className="mockup-reveal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <div className="ai-ribbon">
        <span><i /> AI MOCKUP</span>
        <p>Контент, услуги и кейсы собраны из Instagram @pool.profi_kz.</p>
      </div>

      <main className="business-site">
        <header className="business-nav">
          <a href="#top" className="business-logo">{poolProfiSite.brand}</a>
          <nav aria-label="Навигация макета">
            <a href="#services">Услуги</a>
            <a href="#about">Подход</a>
            <a href="#cases">Кейсы</a>
          </nav>
          <a href={poolProfiSite.contacts.whatsappUrl} target="_blank" rel="noreferrer" className="booking-link">
            Обсудить проект <ArrowRightIcon />
          </a>
        </header>

        <section className="business-hero" id="top">
          <Image
            src={poolProfiSite.hero.image}
            alt="Бассейн Pool Profi на зоне отдыха у озера Алаколь"
            fill
            priority
            sizes="100vw"
          />
          <div className="hero-shade" />
          <div className="business-hero-copy">
            <p>{poolProfiSite.eyebrow}</p>
            <h1>{poolProfiSite.hero.title}<br /><em>{poolProfiSite.hero.accent}</em></h1>
            <div className="hero-bottom">
              <p>{poolProfiSite.hero.description}</p>
              <a href="#services" className="round-arrow" aria-label="Смотреть услуги"><ArrowRightIcon /></a>
            </div>
          </div>
          <span className="hero-scroll">SCROLL TO DIVE IN</span>
        </section>

        <section className="stats-strip" aria-label="Преимущества в цифрах">
          {poolProfiSite.stats.map((stat) => (
            <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>
          ))}
        </section>

        <motion.section
          className="services-section"
          id="services"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6 }}
        >
          <div className="business-section-head">
            <p>Что мы делаем</p>
            <h2>От проекта<br />до чистой <em>воды</em></h2>
          </div>
          <div className="service-grid">
            {poolProfiSite.services.map((service) => (
              <article key={service.index} className="service-card">
                <div className="service-image">
                  <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                  <span>{service.index}</span>
                </div>
                <div className="service-card-head"><h3>{service.title}</h3><ArrowRightIcon /></div>
                <p>{service.description}</p>
                <a href={poolProfiSite.contacts.whatsappUrl} target="_blank" rel="noreferrer">{service.action}</a>
              </article>
            ))}
          </div>
        </motion.section>

        <section className="manifesto" id="about">
          <p className="manifesto-kicker">Pool Profi · полный цикл</p>
          <motion.h2
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            Создаём бассейны,<br />которыми хочется <em>пользоваться.</em>
          </motion.h2>
          <div className="benefits-grid">
            {poolProfiSite.benefits.map((benefit, index) => (
              <div key={benefit.title}>
                <span>0{index + 1}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="reviews-section" id="cases">
          <div className="review-visual">
            <Image
              src="/images/apriori-spa.jpg"
              alt="Бассейн Apriori SPA, построенный Pool Profi"
              fill
              sizes="(max-width: 760px) 100vw, 48vw"
            />
            <span>2 ГОДА СТАБИЛЬНОЙ РАБОТЫ</span>
          </div>
          <div className="reviews-copy">
            <p className="section-label">Проверено объектами</p>
            {poolProfiSite.cases.map((item) => (
              <blockquote key={item.author}>
                <p>{item.text}</p>
                <footer><strong>{item.author}</strong><span>{item.meta}</span></footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="business-cta" id="contact">
          <p>От частной чаши до SPA-комплекса</p>
          <h2>Обсудим<br /><em>ваш бассейн?</em></h2>
          <div className="cta-actions">
            <a href={poolProfiSite.contacts.whatsappUrl} target="_blank" rel="noreferrer">
              Написать в WhatsApp <ArrowRightIcon />
            </a>
            <a href={poolProfiSite.contacts.mapUrl} target="_blank" rel="noreferrer" className="map-action">
              Открыть в 2GIS <ArrowRightIcon />
            </a>
          </div>
          <div className="cta-watermark">POOL.</div>
        </section>

        <footer className="business-footer">
          <a href="#top" className="business-logo">{poolProfiSite.brand}</a>
          <div>
            <span>Позвонить</span>
            <a href={poolProfiSite.contacts.phoneHref}>{poolProfiSite.contacts.phone}</a>
            <a href={poolProfiSite.contacts.secondPhoneHref}>{poolProfiSite.contacts.secondPhone}</a>
          </div>
          <div>
            <span>Адрес</span>
            <a href={poolProfiSite.contacts.mapUrl} target="_blank" rel="noreferrer" className="address-link">
              {poolProfiSite.contacts.address}
              <small>{poolProfiSite.contacts.city} · 2GIS ↗</small>
            </a>
          </div>
          <div>
            <span>Instagram</span>
            <a href={poolProfiSite.contacts.instagramUrl} target="_blank" rel="noreferrer">
              <InstagramIcon /> {poolProfiSite.contacts.instagram}
            </a>
          </div>
        </footer>
      </main>
    </motion.div>
  );
}
