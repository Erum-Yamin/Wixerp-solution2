import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const reviews = [
  { text: '"Working with H3 Technologies was a great experience from start to finish. They took the time to understand exactly what I needed, communicated clearly throughout, and delivered a polished, professional result that exceeded my expectations."', author: "EarthlySoul Elements", location: "United States" },
  { text: '"This has been a great experience...The communication has been excellent. I love every aspect of the work that has been done to my site. I will be using them again."', author: "Fusion Gourmet LLC", location: "United States" },
  { text: '"They have great services with KYC and Robocall confirmation on top of the list. It has greatly helped in our order confirmation which used to be a hassle before but with H3, it\'s been quite smooth."', author: "ALDO", location: "Pakistan" },
];

export default function ShopifyReviews() {
  return (
    <section className="py-16 bg-white border-t border-line">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-[2px] bg-brand"></div>
          <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Client Reviews</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-2">What clients say</h2>
        <p className="text-[15px] text-slate-text mb-10">Verified reviews from our Shopify Partner Directory profile.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {reviews.map((review, i) => (
            <div key={i} className="border border-line rounded-2xl p-6 flex flex-col justify-between bg-white shadow-sm">
              <div>
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <Star key={s} size={14} className="fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-[14px] text-ink leading-relaxed mb-6">{review.text}</p>
              </div>
              <div className="border-t border-line pt-4">
                <p className="text-[13px] font-bold text-ink">{review.author} <span className="text-slate-text font-normal">- {review.location}</span></p>
              </div>
            </div>
          ))}
        </div>

        <Link to="#" className="border border-line px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-mist transition-colors flex items-center gap-2 w-fit bg-white">
          All reviews on Shopify Partner Directory <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}