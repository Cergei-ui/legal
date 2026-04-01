'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Phone, MapPin, Mail, Clock, Menu, X, Scale, Briefcase
} from 'lucide-react'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

export default function LegalPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const services = [
    { title: 'Корпоративное право', desc: 'Сопровождение сделок M&A, due diligence, создание и реструктуризация бизнеса' },
    { title: 'Судебные споры', desc: 'Арбитраж, гражданские и уголовные дела. Представительство в судах всех инстанций' },
    { title: 'Интеллектуальная собственность', desc: 'Защита патентов, товарных знаков, авторских прав. Лицензирование' },
    { title: 'Недвижимость', desc: 'Юридическое сопровождение сделок с недвижимостью. Споры с застройщиками' },
    { title: 'Налоговое право', desc: 'Налоговые споры, оптимизация налогообложения. Защита в суде' },
    { title: 'Семейное право', desc: 'Бракоразводные процессы, алименты, раздел имущества, наследственные споры' },
  ]

  const team = [
    { name: 'Сергей Петров', role: 'Управляющий партнер', exp: '25 лет практики', spec: 'Корпоративное право, M&A', image: '/images/legal/lawyer1.jpg' },
    { name: 'Анна Соколова', role: 'Партнер', exp: '18 лет практики', spec: 'Судебные споры', image: '/images/legal/lawyer2.jpg' },
    { name: 'Дмитрий Волков', role: 'Партнер', exp: '15 лет практики', spec: 'Налоговое право', image: '/images/legal/lawyer3.jpg' },
    { name: 'Елена Козлова', role: 'Адвокат', exp: '12 лет практики', spec: 'Семейное право', image: '/images/legal/lawyer4.jpg' },
  ]

  const stats = [
    { value: '500+', label: 'Успешных дел' },
    { value: '₽12 млрд', label: 'Сумма сделок' },
    { value: '25 лет', label: 'На рынке' },
    { value: '98%', label: 'Выигранных дел' },
  ]

  return (
    <main className="min-h-screen bg-white text-neutral-900">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all ${
        scrolled ? 'bg-white/95 backdrop-blur-md py-4 border-b border-neutral-200' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-neutral-900 flex items-center justify-center">
                <Scale className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-light tracking-[0.2em] text-neutral-900">JUSTICE</span>
            </motion.div>

            <nav className="hidden lg:flex items-center gap-8">
              {['О бюро', 'Услуги', 'Команда', 'Контакты'].map((item, i) => (
                <button
                  key={item}
                  className="text-sm tracking-wider text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <a
                href="tel:+74951234567"
                className="hidden sm:flex items-center gap-2 px-6 py-3 bg-neutral-900 text-white hover:bg-neutral-800 transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                Консультация
              </a>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-b from-neutral-50 to-white">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'0.1\' d=\'M36 34v-4h-2v4h4zm-12 0v-4h-2v4h4zm6-2v-4h-2v4h4z\'/%3E%3C/svg%3E")'
          }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <span className="text-sm tracking-wider text-neutral-500 uppercase">Адвокатское бюро</span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 leading-tight">
                Правовая защита<br />вашего бизнеса
              </h1>
              <p className="text-lg text-neutral-600 mt-6 max-w-md">
                Комплексное юридическое сопровождение бизнеса и частных клиентов. 
                Опыт более 25 лет на рынке юридических услуг.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <a href="#contact" className="px-6 py-3 bg-neutral-900 text-white hover:bg-neutral-800 transition-colors">
                  Бесплатная консультация
                </a>
                <a href="#services" className="px-6 py-3 border border-neutral-300 hover:border-neutral-400 transition-colors">
                  Наши услуги
                </a>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="relative hidden lg:block"
            >
              <div className="w-full aspect-square overflow-hidden">
                <img 
                  src="/images/legal/hero.jpg" 
                  alt="Юридические услуги" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-3xl sm:text-4xl font-bold">{stat.value}</div>
                <div className="text-sm text-neutral-400 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold">Практики</h2>
            <p className="text-neutral-500 mt-2">Полный спектр юридических услуг</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 border border-neutral-200 hover:border-neutral-400 transition-colors group"
              >
                <div className="w-12 h-12 bg-neutral-100 flex items-center justify-center mb-4 group-hover:bg-neutral-900 transition-colors">
                  <Briefcase className="w-6 h-6 text-neutral-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold">{service.title}</h3>
                <p className="text-sm text-neutral-500 mt-2">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold">Наша команда</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 text-center"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-neutral-900 font-medium">{member.role}</p>
                <p className="text-xs text-neutral-500 mt-1">{member.exp}</p>
                <p className="text-sm text-neutral-400 mt-2">{member.spec}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-neutral-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold">Свяжитесь с нами</h2>
            <p className="text-neutral-400 mt-2 mb-8">Первая консультация — бесплатно</p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-8 mt-8">
              <a href="tel:+74951234567" className="flex items-center gap-2 text-neutral-300 hover:text-white transition-colors">
                <Phone className="w-5 h-5" />
                +7 (495) 123-45-67
              </a>
              <a href="mailto:info@justice-law.ru" className="flex items-center gap-2 text-neutral-300 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
                info@justice-law.ru
              </a>
            </div>
            
            <div className="flex justify-center gap-8 mt-8">
              <div className="flex items-center gap-2 text-neutral-400">
                <MapPin className="w-5 h-5" />
                Москва, ул. Тверская, 12
              </div>
              <div className="flex items-center gap-2 text-neutral-400">
                <Clock className="w-5 h-5" />
                Пн-Пт: 9:00-19:00
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between gap-4 text-sm text-neutral-500">
            <p>© 2024 JUSTICE Law Firm</p>
            <div className="flex gap-4">
              <a href="/privacy" className="hover:text-white transition-colors">Политика конфиденциальности</a>
              <a href="/offer" className="hover:text-white transition-colors">Оферта</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
