import React, { useState } from 'react';
import { REVIEWS_LIST } from '../data/productData';
import { ReviewItem } from '../types';
import { Star, CheckCircle, ThumbsUp, MessageSquarePlus, User, ShieldCheck } from 'lucide-react';

export const CustomerReviews: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>(REVIEWS_LIST);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newColor, setNewColor] = useState('Bleu Océan');
  const [submittedThanks, setSubmittedThanks] = useState(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newComment) return;

    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: newAuthor,
      city: newCity || 'Cotonou',
      country: 'Bénin',
      rating: newRating,
      date: 'À l’instant',
      title: 'Avis client vérifié',
      comment: newComment,
      colorPurchased: newColor,
      verified: true,
      avatarBg: 'bg-amber-600',
    };

    setReviews([newRev, ...reviews]);
    setSubmittedThanks(true);
    setTimeout(() => {
      setShowAddForm(false);
      setSubmittedThanks(false);
      setNewAuthor('');
      setNewComment('');
    }, 2000);
  };

  return (
    <section className="py-10 sm:py-14 bg-slate-100/70 border-t border-slate-200" id="avis-clients">
      <div className="max-w-5xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-amber-700 font-bold uppercase text-xs tracking-wider bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              Retours d'expérience
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
              Avis de nos Clients
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-bold text-slate-800">4.9 / 5</span>
              <span className="text-xs text-slate-500">basé sur 247 commandes vérifiées</span>
            </div>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 bg-white border border-slate-300 hover:border-amber-500 px-4 py-2 rounded-xl shadow-xs transition-colors cursor-pointer w-fit"
            id="btn-toggle-add-review"
          >
            <MessageSquarePlus className="w-4 h-4 text-amber-600" />
            <span>{showAddForm ? 'Fermer le formulaire' : 'Donner votre avis'}</span>
          </button>
        </div>

        {/* Add Review Form */}
        {showAddForm && (
          <div className="bg-white p-5 rounded-2xl border border-amber-300 shadow-md mb-8 animate-in fade-in">
            {submittedThanks ? (
              <div className="text-center py-4 text-emerald-700 font-bold text-sm flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                Merci ! Votre avis a été publié avec succès.
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="flex flex-col gap-3">
                <h3 className="font-bold text-sm text-slate-900">Partagez votre expérience avec la montre OMEGA</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Votre nom"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800"
                  />
                  <input
                    type="text"
                    placeholder="Votre ville (ex: Cotonou, Calavi...)"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800"
                  />
                  <select
                    value={newColor}
                    onChange={(e) => setNewColor(e.target.value)}
                    className="border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800"
                  >
                    <option value="Bleu Océan">Bleu Océan</option>
                    <option value="Noir Obsidienne">Noir Obsidienne</option>
                    <option value="Rouge Bordeaux">Rouge Bordeaux</option>
                    <option value="Vert Émeraude">Vert Émeraude</option>
                  </select>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-700">
                  <span className="font-semibold">Note :</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewRating(star)}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder="Votre commentaire sur la qualité, la livraison ou le design..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="border border-slate-300 rounded-lg p-3 text-xs text-slate-800"
                />
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs py-2.5 px-5 rounded-lg w-fit cursor-pointer shadow-xs"
                >
                  Publier mon avis
                </button>
              </form>
            )}
          </div>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full ${rev.avatarBg} text-white flex items-center justify-center font-bold text-sm shadow-xs`}>
                      {rev.author.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900 text-sm">{rev.author}</span>
                        {rev.verified && (
                          <span className="inline-flex items-center text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
                            <CheckCircle className="w-3 h-3 mr-0.5 text-emerald-600" /> Achat vérifié
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-500">{rev.city}, {rev.country} • {rev.date}</span>
                    </div>
                  </div>

                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 mt-3 leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>Modèle commandé : <strong className="text-slate-800">{rev.colorPurchased}</strong></span>
                <span className="flex items-center gap-1 text-slate-500">
                  <ThumbsUp className="w-3 h-3 text-slate-400" /> Utile
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
