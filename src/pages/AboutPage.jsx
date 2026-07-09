import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">About ShopHUB</h1>
      <p className="text-lg text-gray-600 mb-8 leading-relaxed">ShopHUB is your premier destination for quality products across every category. Founded with a mission to make online shopping seamless, secure, and enjoyable.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { title: '10K+', desc: 'Products Available' },
          { title: '50K+', desc: 'Happy Customers' },
          { title: '100+', desc: 'Brand Partners' },
        ].map(s => (
          <div key={s.title} className="bg-gray-50 rounded-2xl p-8 text-center">
            <p className="text-4xl font-black mb-2">{s.title}</p>
            <p className="text-gray-500">{s.desc}</p>
          </div>
        ))}
      </div>
      <div className="prose max-w-none">
        <p className="text-gray-600 leading-relaxed">We partner with top brands and independent sellers to bring you the best selection of electronics, fashion, home goods, sports equipment, beauty products, books, and more. Our advanced logistics network ensures fast, reliable delivery worldwide.</p>
      </div>
      <div className="mt-12"><Link to="/shop" className="btn-primary">Start Shopping</Link></div>
    </div>
  );
}
