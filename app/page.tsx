'use client';

import { useState } from 'react';
import { ChevronRight, CircleHelp, Facebook, Globe2, HandHeart, Instagram, MapPin, Minus, Phone, Plus, Rabbit, ShoppingBag, Sparkles, Sun, X } from 'lucide-react';

const faqItems = [
  { question: 'How long does it take to process an order?', answer: 'Our 24/7 Lace Contour Plunge Bra combines gorgeous floral lace with sheer overlay straps that hold you in and eliminates gaping. Removable pads let you customize your look.' },
  { question: 'Do you ship internationally?' },
  { question: 'What is your return policy?' },
  { question: 'What are your sizing options?' },
];
const values = [
  { title: 'Vegan, Cruelty-Free', copy: 'We have always used vegan and cruelty-free ingredients.', icon: HandHeart },
  { title: 'Gluten Free', copy: 'We continuously use vegan and cruelty-free formulas', icon: Rabbit },
  { title: 'Paraben Free', copy: "We've always selected vegan and cruelty-free ingredients.", icon: Sun },
  { title: 'Packaging', copy: 'We have consistently made vegan and cruelty-free choices.', icon: Globe2 },
];
const posts = [
  { title: "Our Creative Director's Date", date: 'Apr 26, 2025', image: 'https://images.pexels.com/photos/11155400/pexels-photo-11155400.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Pink skincare bottles arranged on a bathroom counter' },
  { title: 'Everything You Need to Know', date: 'Apr 25, 2025', image: 'https://images.pexels.com/photos/3762762/pexels-photo-3762762.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Close-up portrait of a woman with radiant skin' },
  { title: 'The 2024 Holiday Gift Guide', date: 'Apr 23, 2025', image: 'https://images.pexels.com/photos/8015890/pexels-photo-8015890.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Eco-friendly skincare products with green leaves' },
];
const footerLinks = {
  company: ['Our Story', 'Contact', 'FAQs', 'Blog', 'Find a Store'],
  collection: ['Shipping', 'Returns & Refunds', 'Warranty', 'Track Order', 'Secure Payment'],
  shop: ['Skin Care', 'Makeup', 'Body Care', 'Hair Care', 'Moisturizer', 'Accessories'],
};

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.trim()) setSubmitted(true);
  }
  return (
    <main className="storefront">
      <section className="faq-section" aria-labelledby="faq-heading">
        <div className="faq-layout">
          <div className="help-card">
            <div className="help-card-copy">
              <h2>Still need help?</h2>
              <p>Shoot our team an email &amp; we&apos;ll get<br />back to you ASAP</p>
              <button className="light-button" type="button">Contact Us</button>
            </div>
            <img src="https://images.pexels.com/photos/21574967/pexels-photo-21574967.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Perfume bottle with a lemon and flowers" />
          </div>
          <div className="faq-list-wrap">
            <h1 id="faq-heading">Discover more in our FAQ</h1>
            <div className="faq-list">
              {faqItems.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div className={'faq-item ' + (isOpen ? 'is-open' : '')} key={item.question}>
                    <button className="faq-question" type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? -1 : index)}>
                      <span>{item.question}</span>
                      {isOpen ? <Minus size={20} strokeWidth={1.8} /> : <Plus size={20} strokeWidth={1.8} />}
                    </button>
                    {isOpen && <p className="faq-answer">{item.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="values-section" aria-label="Our commitments">
        <div className="values-grid">
          {values.map(({ title, copy, icon: Icon }) => (
            <article className="value-item" key={title}>
              <Icon className="value-icon" size={48} strokeWidth={1.15} />
              <h2>{title}</h2>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="blog-section" aria-labelledby="blog-heading">
        <div className="section-heading-row">
          <h2 id="blog-heading">Our Blog Posts</h2>
          <a href="#blog-posts" className="view-all">View All Posts <ChevronRight size={17} /></a>
        </div>
        <div className="post-grid" id="blog-posts">
          {posts.map((post) => (
            <article className="post-card" key={post.title}>
              <img src={post.image} alt={post.alt} />
              <h3>{post.title}</h3>
              <p>{post.date}<span>•</span> FOXECOM</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-contact-row">
          <div className="contact-item"><CircleHelp /><div><strong>Customer Service</strong><span>Mon-Sat, 9am-6pm EST.</span></div></div>
          <div className="contact-item"><Phone /><div><strong>Call Us</strong><span>+1 888-234-1234 (toll-free)</span></div></div>
          <div className="contact-item"><Sparkles /><div><strong>Get in Touch</strong><span>touch@garacestore.com</span></div></div>
          <div className="contact-item"><MapPin /><div><strong>Address</strong><span>382 NE 191st St # 87394 Miami</span></div></div>
        </div>
        <div className="footer-main">
          <div className="newsletter-block">
            <h2>Join Our Newsletter</h2>
            <p>Sign up to our newsletter &amp; receive 10% off your first order.</p>
            <form className="signup-form" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="email">Enter your email</label>
              <input id="email" type="email" placeholder="Enter your email" value={email} onChange={(event) => setEmail(event.target.value)} required />
              <button type="submit">{submitted ? 'Thank You' : 'Sign Up'}</button>
            </form>
            <p className="legal-copy">By subscribing you agree to the <u>Terms of Use</u> &amp; <u>Privacy Policy</u>.</p>
          </div>
          <div className="footer-links">
            <div><h3>Company</h3>{footerLinks.company.map((link) => <a href="#" key={link}>{link}</a>)}</div>
            <div><h3>Collection</h3>{footerLinks.collection.map((link) => <a href="#" key={link}>{link}</a>)}</div>
            <div><h3>Shop</h3>{footerLinks.shop.map((link) => <a href="#" key={link}>{link}</a>)}</div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="payment-area">
            <button className="region-button" type="button"><span className="canada-mark">●</span> Canada (USD $) <ChevronRight size={13} /></button>
            <div className="payments" aria-label="Accepted payment methods"><span>VISA</span><span className="mc">●●</span><span>AMEX</span><span>▰</span><span>◈</span><span>DISC</span></div>
            <p>© 2026 Hyper Ceram!de. Powered by Shopify</p>
          </div>
          <div className="social-area">
            <div className="social-icons"><Facebook /><span className="x-icon">X</span><Instagram /><span className="tiktok">♪</span></div>
            <div className="footer-policies"><a href="#">Terms of Service</a><a href="#">Privacy Policy</a></div>
          </div>
        </div>
      </footer>
      <button className="offer-tab" type="button" aria-label="Close special offers"><span><ShoppingBag size={14} fill="currentColor" /> Special Offers For You</span><X size={21} /></button>
    </main>
  );
}
