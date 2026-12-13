import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-slate-800 p-4 mt-5 text-center rounded-xl flex flex-wrap justify-around gap-4" aria-label="روابط أسفل الصفحة">
      <Link to="/dashboard" className="text-white font-bold hover:text-purple-400">الرئيسية</Link>
      <Link to="/applicants" className="text-white font-bold hover:text-purple-400">المتقدمين</Link>
      <Link to="/dashboard" className="text-white font-bold hover:text-purple-400">المنشأة</Link>
    </footer>
  );
}

export default Footer;