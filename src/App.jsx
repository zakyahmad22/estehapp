// src/App.jsx
import React, { useState, useEffect } from "react";
import heroImage from "./assets/esteh3.jpg";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

const menus = [
  {
    id: 1,
    name: "Es Teh Original",
    price: 5000,
    desc: "Rasa klasik, segar sepanjang hari",
    img: "../src/assets/esteh.jpg",
  },
  {
    id: 2,
    name: "Es Teh Lemon",
    price: 7000,
    desc: "Perpaduan teh segar & lemon asam manis",
    img: "../src/assets/esteh.jpg",
  },
  {
    id: 3,
    name: "Es Teh Susu",
    price: 8000,
    desc: "Nikmatnya teh berpadu lembut dengan susu",
    img: "../src/assets/esteh.jpg",
  },
  {
    id: 4,
    name: "Es Teh Hijau",
    price: 9000,
    desc: "Segar & menyehatkan dengan aroma khas",
    img: "../src/assets/esteh.jpg",
  },
  {
    id: 5,
    name: "Es Teh Jeruk",
    price: 10000,
    desc: "Segar & menyehatkan dengan aroma khas",
    img: "../src/assets/esteh.jpg",
  },
  {
    id: 6,
    name: "Es Teh Apel",
    price: 11000,
    desc: "Segar & menyehatkan dengan aroma khas",
    img: "../src/assets/esteh.jpg",
  },
];

export default function Testimoni() {
  const whatsappNumber = "62882006016690"; // ganti nomor WA kamu
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // efek scroll navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOrder = (menu) => {
    const message = `Halo, saya mau pesan ${menu.name} seharga Rp${menu.price}`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const handleCustomOrder = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const item = e.target.item.value;
    const qty = e.target.qty.value;
    const message = `Halo, saya ${name}, mau pesan:\n${item} x${qty}`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

    const testimoniData = [
      {
        nama: "Budi Santoso",
        review: "Es Teh Lemon segarnya bikin nagih! Harga ramah kantong juga.",
        img: "https://randomuser.me/api/portraits/men/32.jpg",
        rating: 5,
      },
      {
        nama: "Siti Aminah",
        review:
          "Warung Es Teh favorit saya, rasanya konsisten dan enak banget 🍹",
        img: "https://randomuser.me/api/portraits/women/44.jpg",
        rating: 5,
      },
      {
        nama: "Andi Pratama",
        review: "Tempat nongkrong asik bareng teman, minuman seger semua!",
        img: "https://randomuser.me/api/portraits/men/67.jpg",
        rating: 4,
      },
      {
        nama: "Rahmawati",
        review: "Es Teh Susu favorit saya, creamy banget tapi tetap seger!",
        img: "https://randomuser.me/api/portraits/women/55.jpg",
        rating: 5,
      },
    ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-yellow-50 flex flex-col">
      {/* Navbar */}
      <nav
        className={`fixed w-full top-0 z-50 transition-all ${
          scrolled ? "bg-black/60 backdrop-blur-md shadow-md" : "bg-transparent"
        }`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          {/* Logo */}
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-yellow-400 to-green-500 bg-clip-text text-transparent">
            🍵 Warung Es Teh
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 font-medium text-white">
            {["Home", "Menu", "Testimoni", "Promo", "Order", "Contact"].map(
              (item) => (
                <li key={item} className="relative group">
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="transition hover:text-yellow-400">
                    {item}
                  </a>
                  {/* animasi garis bawah */}
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 transition-all group-hover:w-full"></span>
                </li>
              )
            )}
          </ul>

          {/* Mobile Button */}
          <button
            className="md:hidden text-2xl text-white focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            className="md:hidden bg-black/90 backdrop-blur-md shadow-lg px-6 py-4 space-y-4 text-white"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}>
            {["Home", "Menu", "Testimoni", "Promo", "Order", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block font-medium hover:text-yellow-400 transition"
                  onClick={() => setIsOpen(false)}>
                  {item}
                </a>
              )
            )}
          </motion.div>
        )}
      </nav>

      {/* Hero */}
      <header
        id="home"
        className="relative w-full h-screen bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-3xl">
          <motion.h1
            className="text-5xl md:text-7xl font-extrabold leading-tight"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}>
            Warung Es Teh Segar
          </motion.h1>
          <motion.p
            className="mt-4 text-lg md:text-2xl text-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}>
            Segarkan harimu dengan es teh favoritmu
          </motion.p>
          <motion.div
            className="mt-6 flex justify-center gap-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.6 }}>
            <a
              href="#menu"
              className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-full shadow-lg">
              Lihat Menu
            </a>
            <a
              href="#order"
              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full shadow-lg">
              Pesan Sekarang
            </a>
          </motion.div>
        </div>
      </header>

      {/* Menu */}
      <section
        id="menu"
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl px-6 py-20 mx-auto">
        {menus.map((menu, i) => (
          <motion.div
            key={menu.id}
            className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-6 flex flex-col items-center hover:scale-105 hover:shadow-2xl transition"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}>
            <img
              src={menu.img}
              alt={menu.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h2 className="text-2xl font-bold text-green-800">{menu.name}</h2>
            <p className="text-gray-600 text-center mt-2">{menu.desc}</p>
            <p className="text-lg font-semibold text-orange-600 mt-2">
              Rp {menu.price}
            </p>
            <button
              onClick={() => handleOrder(menu)}
              className="mt-5 px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition">
              Pesan via WhatsApp
            </button>
          </motion.div>
        ))}
      </section>

      {/* ==== Testimoni Section ==== */}
      <section
        id="testimoni"
        className="py-20 bg-gradient-to-b from-green-50 to-green-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-green-700 mb-12">
            Apa Kata Pelanggan?
          </h2>

          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 5000, // 5 detik per slide
              disableOnInteraction: false, // biar tetap autoplay meski user interaksi
            }}
            speed={1000} // transisi 1 detik lebih smooth
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}>
            {testimoniData.map((item, i) => (
              <SwiperSlide key={i}>
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 h-full">
                  {/* Avatar */}
                  <img
                    src={item.img}
                    alt={item.nama}
                    className="w-16 h-16 mx-auto rounded-full border-4 border-green-200 mb-4"
                  />

                  {/* Review */}
                  <p className="italic text-gray-600 mb-4 leading-relaxed">
                    “{item.review}”
                  </p>

                  {/* Rating */}
                  <div className="flex justify-center mb-2">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <span
                        key={idx}
                        className={`text-yellow-400 text-lg ${
                          idx < item.rating ? "opacity-100" : "opacity-30"
                        }`}>
                        ★
                      </span>
                    ))}
                  </div>

                  {/* Nama */}
                  <h4 className="font-semibold text-green-700 text-lg">
                    {item.nama}
                  </h4>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ==== Promo Section ==== */}
      <section
        id="promo"
        className="py-20 bg-gradient-to-b from-yellow-50 to-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          {/* Judul */}
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-12">
            Promo Spesial
          </h2>

          {/* Grid Promo */}
          <div className="grid md:grid-cols-2 gap-10">
            {/* Promo 1 */}
            <div className="flex flex-col md:flex-row items-center bg-white/90 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition duration-300 border border-yellow-200">
              {/* Gambar */}
              <img
                src="../src/assets/esteh.jpg"
                alt="Promo Beli 3 Gratis 1"
                className="w-full md:w-1/3 h-40 object-cover md:h-full"
              />
              {/* Konten */}
              <div className="p-8 text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 hover:text-green-600 transition">
                  Beli 3 Gratis 1
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Ajak temanmu dan nikmati promo hemat ini setiap
                  <span className="font-semibold text-yellow-600">
                    {" "}
                    Senin & Kamis
                  </span>
                  .
                </p>
              </div>
            </div>

            {/* Promo 2 */}
            <div className="flex flex-col md:flex-row items-center bg-white/90 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition duration-300 border border-yellow-200">
              {/* Gambar */}
              <img
                src="../src/assets/esteh.jpg"
                alt="Promo Diskon Pelajar"
                className="w-full md:w-1/3 h-40 object-cover md:h-full"
              />
              {/* Konten */}
              <div className="p-8 text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 hover:text-green-600 transition">
                  Diskon 20% untuk Pelajar
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Tunjukkan kartu pelajar dan dapatkan
                  <span className="font-semibold text-green-600">
                    {" "}
                    diskon spesial
                  </span>{" "}
                  untuk semua menu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Order */}
      <section
        id="order"
        className="w-full bg-gradient-to-b from-green-50 to-white py-20 px-6 flex flex-col items-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-gray-800 text-center tracking-tight">
          Pesan Custom
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mt-4 text-gray-500 text-lg text-center max-w-2xl">
          Isi detail pesananmu dengan mudah, lalu klik tombol untuk langsung
          terhubung ke WhatsApp.
        </motion.p>

        {/* Form Card */}
        <motion.form
          onSubmit={handleCustomOrder}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mt-10 bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg space-y-6 transition duration-300 hover:shadow-2xl">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nama Kamu
            </label>
            <input
              type="text"
              name="name"
              placeholder="Masukkan nama lengkap"
              required
              className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 focus:border-green-400 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Menu yang Dipesan
            </label>
            <input
              type="text"
              name="item"
              placeholder="Contoh: Es Teh Lemon"
              required
              className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 focus:border-green-400 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Jumlah
            </label>
            <input
              type="number"
              name="qty"
              placeholder="Contoh: 2"
              required
              className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 focus:border-green-400 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-green-600 text-white text-lg font-semibold rounded-xl shadow-md hover:bg-green-700 hover:shadow-lg active:scale-95 transition">
            Kirim via WhatsApp
          </button>
        </motion.form>
      </section>

      {/* Contact */}
      <footer
        id="contact"
        className="bg-gradient-to-b from-green-900 to-green-800 text-white py-12 mt-auto">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center md:text-left">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-extrabold mb-3 tracking-tight">
              Warung Es Teh Segar
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Es teh terbaik dengan rasa konsisten dan harga bersahabat. Cocok
              untuk nongkrong santai bersama teman setiap hari.
            </p>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Kontak</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Jl. Raya Segar No. 123, Cirebon</li>
              <li>Telp: 0812-3456-789</li>
              <li>Email: info@warungesteh.com</li>
            </ul>
          </div>

          {/* Navigasi */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Navigasi</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <a href="#home" className="hover:text-yellow-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-yellow-400 transition">
                  Menu
                </a>
              </li>
              <li>
                <a href="#promo" className="hover:text-yellow-400 transition">
                  Promo
                </a>
              </li>
              <li>
                <a href="#order" className="hover:text-yellow-400 transition">
                  Order
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 text-center text-sm text-gray-400 border-t border-green-700 pt-6">
          © {new Date().getFullYear()} Warung Es Teh Segar — All Rights Reserved
        </div>
      </footer>

      {/* Floating WA */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-lg hover:bg-green-600 animate-bounce">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          className="w-8 h-8"
        />
      </a>
    </div>
  );
}
