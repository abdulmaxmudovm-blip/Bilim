
import { motion } from "motion/react";
import { Book as BookIcon, ShoppingCart, ExternalLink } from "lucide-react";
import { type Book } from "../data";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface BookSectionProps {
  books: Book[];
}

export function BookSection({ books }: BookSectionProps) {
  return (
    <section id="books" className="space-y-12">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-200">
          <BookIcon size={28} />
        </div>
        <div>
          <h2 className="text-3xl font-black text-zinc-800 tracking-tight">Tavsiya etilgan kitoblar 📚</h2>
          <p className="text-zinc-500 font-medium">Bilimingizni mustahkamlash uchun eng yaxshi qo'llanmalar</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {books.map((book) => (
          <motion.div
            key={book.id}
            whileHover={{ y: -10 }}
            className="group bg-white rounded-[2.5rem] overflow-hidden border border-zinc-100 shadow-xl hover:shadow-2xl transition-all duration-500 flex flex-col"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <p className="text-white text-sm font-medium leading-relaxed">
                  {book.description}
                </p>
              </div>
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <Badge className="bg-white/90 backdrop-blur-md text-indigo-600 border-none font-bold px-4 py-1.5 rounded-full shadow-lg w-fit">
                  {book.language === 'en' ? 'Ingliz tili' : book.language === 'tr' ? 'Turk tili' : 'Matematika'}
                </Badge>
                <Badge className="bg-indigo-600 text-white border-none font-bold px-4 py-1.5 rounded-full shadow-lg w-fit">
                  {book.price}
                </Badge>
              </div>
            </div>

            <div className="p-8 space-y-4 flex-grow flex flex-col">
              <div className="space-y-1">
                <h3 className="text-xl font-black text-zinc-800 leading-tight group-hover:text-indigo-600 transition-colors">
                  {book.title}
                </h3>
                <p className="text-zinc-500 font-bold text-sm uppercase tracking-wider">
                  {book.author}
                </p>
              </div>

              <div className="pt-4 mt-auto space-y-3">
                <Button 
                  onClick={() => window.open(book.link, '_blank')}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl py-6 font-bold shadow-lg shadow-indigo-100 group/btn"
                >
                  <ExternalLink className="mr-2 w-5 h-5 group-hover/btn:rotate-12 transition-transform" />
                  Onlayn o'qish
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = book.link;
                    link.download = `${book.title}.pdf`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                  className="w-full border-2 border-indigo-100 text-indigo-600 hover:bg-indigo-50 rounded-2xl py-6 font-bold"
                >
                  <ShoppingCart className="mr-2 w-5 h-5" />
                  Yuklab olish (PDF)
                </Button>
                <p className="text-[10px] text-center text-zinc-400 font-medium uppercase tracking-widest">
                  Sayt orqali onlayn foydalanish bepul
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
