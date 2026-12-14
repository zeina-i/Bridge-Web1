export default function ContactCard() {
  return (
    <div className="bg-slate-900 rounded-2xl p-5 mt-6">
      <h2 className="text-xl font-bold mb-3">
        هل أعجبك عملي؟
      </h2>

      <p className="text-slate-400 mb-4">
        تواصل معي للاطلاع على المزيد من المشاريع والأعمال.
      </p>

      <div className="flex gap-3">
        <button className="bg-purple-300 text-black px-4 py-2 rounded-lg">
          LinkedIn
        </button>

        <button className="bg-slate-800 px-4 py-2 rounded-lg">
          GitHub
        </button>
      </div>
    </div>
  );
}