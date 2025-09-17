"use client";
import { useState, useEffect } from "react";
import {
  CalculatorIcon,
  AcademicCapIcon,
  ComputerDesktopIcon,
} from "@heroicons/react/24/outline";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  Menu,
  X,
  Mail,
  Phone,
} from "lucide-react";
import { PopupModal } from "react-calendly";
import { AnimatePresence, motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false); // mobile menu
  const [openCalendly, setOpenCalendly] = useState(false); // calendly modal
  const [openReviews, setOpenReviews] = useState(false); // reviews modal
  const [rootElement, setRootElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const el =
      document.getElementById("__next") ??
      document.getElementById("root") ??
      document.body;
    setRootElement(el as HTMLElement);
  }, []);

  return (
    <main>
      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 bg-white text-black border-b border-gray-200 relative">
        <div className="text-xl font-bold">Korepetycje Online</div>

        {/* Desktop menu */}
        <div className="hidden md:flex space-x-6">
          <a
            href="#about"
            className="px-4 py-2 rounded-full border border-black bg-white text-black font-medium hover:bg-blue-600 hover:text-white hover:border-transparent transition"
          >
            O mnie
          </a>
          <a
            href="#reviews"
            className="px-4 py-2 rounded-full border border-black bg-white text-black font-medium hover:bg-blue-600 hover:text-white hover:border-transparent transition"
          >
            Opinie
          </a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-full border border-black bg-white text-black font-medium hover:bg-blue-600 hover:text-white hover:border-transparent transition"
          >
            Kontakt
          </a>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-center space-y-4 py-4 md:hidden z-50">
            <a
              href="#about"
              className="px-4 py-2 rounded-full border border-black bg-white text-black font-medium hover:bg-blue-600 hover:text-white hover:border-transparent transition"
            >
              O mnie
            </a>
            <a
              href="#reviews"
              className="px-4 py-2 rounded-full border border-black bg-white text-black font-medium hover:bg-blue-600 hover:text-white hover:border-transparent transition"
            >
              Opinie
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-full border border-black bg-white text-black font-medium hover:bg-blue-600 hover:text-white hover:border-transparent transition"
            >
              Kontakt
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-24 bg-gray-50">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Korepetycje Online z Matematyki
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl">
          Zdobądź pewność siebie i popraw swoje wyniki dzięki indywidualnym
          zajęciom dopasowanym do Twoich potrzeb.
        </p>
        <button
          onClick={() => setOpenCalendly(true)}
          className="px-6 py-3 rounded-full border border-black bg-white text-black font-medium hover:bg-blue-600 hover:text-white hover:border-transparent transition"
        >
          Umów lekcję
        </button>

        {/* Calendly Modal */}
        <AnimatePresence>
          {openCalendly && rootElement && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm"
            >
              <div className="relative w-[95%] md:w-[80%] lg:w-[65%] h-[90%] rounded-2xl overflow-hidden shadow-2xl bg-white">
                <button
                  onClick={() => setOpenCalendly(false)}
                  className="absolute top-4 right-4 z-50 bg-black text-white p-2 rounded-full hover:bg-gray-800 transition"
                >
                  <X className="w-5 h-5" />
                </button>
                <PopupModal
                  url="https://calendly.com/placek1457/30min"
                  onModalClose={() => setOpenCalendly(false)}
                  open={openCalendly}
                  rootElement={rootElement}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white text-black">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-shrink-0">
            <img
              src="/teacher.png"
              alt="Nauczyciel"
              className="w-48 h-48 rounded-full border-4 border-black shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">O mnie</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Nazywam się Jan Kowalski i od ponad 5 lat pomagam uczniom
              zrozumieć matematykę na każdym poziomie. Stawiam na indywidualne
              podejście, cierpliwość i praktyczne przykłady, dzięki którym nauka
              staje się prostsza i przyjemniejsza.
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-gray-50 text-black">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Opinie uczniów
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="p-6 border border-gray-300 rounded-lg shadow-sm bg-white">
              <p className="text-gray-700 italic mb-4">
                "Świetne tłumaczenie trudnych zagadnień, cierpliwość i
                indywidualne podejście."
              </p>
              <div className="font-semibold">Anna K.</div>
            </div>
            <div className="p-6 border border-gray-300 rounded-lg shadow-sm bg-white">
              <p className="text-gray-700 italic mb-4">
                "Dzięki korepetycjom poprawiłem oceny i wreszcie zrozumiałem
                matematykę!"
              </p>
              <div className="font-semibold">Marek P.</div>
            </div>
            <div className="p-6 border border-gray-300 rounded-lg shadow-sm bg-white">
              <p className="text-gray-700 italic mb-4">
                "Profesjonalne podejście i świetna atmosfera podczas zajęć."
              </p>
              <div className="font-semibold">Kasia W.</div>
            </div>
          </div>
          <div className="text-center mt-8">
            <button
              onClick={() => setOpenReviews(true)}
              className="px-6 py-3 rounded-full border border-black bg-white text-black font-medium hover:bg-blue-600 hover:text-white hover:border-transparent transition"
            >
              Zobacz więcej opinii
            </button>
          </div>
        </div>
      </section>

      {/* Reviews Modal with Swiper */}
      <AnimatePresence>
        {openReviews && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm"
          >
            <div className="relative w-[95%] md:w-[80%] lg:w-[65%] h-[80%] rounded-2xl overflow-hidden shadow-2xl bg-white p-6">
              <button
                onClick={() => setOpenReviews(false)}
                className="absolute top-4 right-4 z-50 bg-black text-white p-2 rounded-full hover:bg-gray-800 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                spaceBetween={30}
                slidesPerView={1}
                className="h-full"
              >
                {/* Dodaj screeny z opiniami tutaj */}
                <SwiperSlide className="flex items-center justify-center">
                  <img
                    src="/review1.png"
                    alt="Opinia 1"
                    className="max-h-full object-contain rounded-lg shadow"
                  />
                </SwiperSlide>
                <SwiperSlide className="flex items-center justify-center">
                  <img
                    src="/review2.png"
                    alt="Opinia 2"
                    className="max-h-full object-contain rounded-lg shadow"
                  />
                </SwiperSlide>
                <SwiperSlide className="flex items-center justify-center">
                  <img
                    src="/review3.png"
                    alt="Opinia 3"
                    className="max-h-full object-contain rounded-lg shadow"
                  />
                </SwiperSlide>
              </Swiper>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Offer Section */}
      <section id="offer" className="py-20 bg-white text-black">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Moja oferta
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="p-6 border border-gray-200 rounded-lg shadow-sm text-center hover:shadow-md transition">
              <CalculatorIcon className="w-12 h-12 mx-auto text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">
                Indywidualne korepetycje
              </h3>
              <p className="text-gray-600">
                Zajęcia 1 na 1 dostosowane do Twojego poziomu i tempa nauki.
              </p>
            </div>
            <div className="p-6 border border-gray-200 rounded-lg shadow-sm text-center hover:shadow-md transition">
              <AcademicCapIcon className="w-12 h-12 mx-auto text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">
                Przygotowanie do egzaminów
              </h3>
              <p className="text-gray-600">
                Skuteczna pomoc w nauce do sprawdzianów, matury i egzaminu
                ósmoklasisty.
              </p>
            </div>
            <div className="p-6 border border-gray-200 rounded-lg shadow-sm text-center hover:shadow-md transition">
              <ComputerDesktopIcon className="w-12 h-12 mx-auto text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Nauka online</h3>
              <p className="text-gray-600">
                Wygodne i interaktywne zajęcia online z wykorzystaniem
                nowoczesnych narzędzi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50 text-black">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Skontaktuj się ze mną
          </h2>
          <div className="grid gap-12 md:grid-cols-2">
            <div className="space-y-6">
              <p className="text-lg">
                Masz pytania lub chcesz umówić się na lekcję? Napisz do mnie!
              </p>
              <div className="flex items-center space-x-3">
                <Mail className="w-6 h-6 text-blue-600" />
                <a
                  href="mailto:twoj.email@example.com"
                  className="text-gray-700 hover:text-blue-600 transition"
                >
                  twoj.email@example.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-6 h-6 text-blue-600" />
                <a
                  href="tel:+48123456789"
                  className="text-gray-700 hover:text-blue-600 transition"
                >
                  +48 123 456 789
                </a>
              </div>
            </div>

            <form
              action="https://formspree.io/f/movnbprv"
              method="POST"
              acceptCharset="UTF-8"
              className="space-y-4 bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            >
              <div>
                <label className="block mb-1 font-medium">Imię</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Twoje imię"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Twój email"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Wiadomość</label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Napisz wiadomość..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 rounded-full border border-black bg-white text-black font-medium hover:bg-blue-600 hover:text-white hover:border-transparent transition"
              >
                Wyślij
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Twoje Imię. Wszelkie prawa
            zastrzeżone.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a
              href="https://facebook.com"
              target="_blank"
              className="hover:text-white transition"
            >
              <FacebookIcon className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              className="hover:text-white transition"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="hover:text-white transition"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
