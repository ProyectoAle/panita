import { Star } from 'lucide-react'

interface ReviewCardProps {
  username: string;
  ciudad: string;
  rating: number;
  texto: string;
  tags?: string[];
}

export function ReviewCard({ username, ciudad, rating, texto, tags }: ReviewCardProps) {
  return (
    <div className="bg-white border-b border-border py-8 flex gap-6">
      <div className="shrink-0 flex flex-col items-center gap-2">
        <div className="w-12 h-12 rounded-full bg-sapphire flex items-center justify-center text-white font-serif text-xl">
          {username.charAt(0).toUpperCase()}
        </div>
      </div>
      
      <div className="flex-1">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="font-sans font-medium text-[13px] text-black">@{username}</p>
            <p className="font-sans text-[12px] text-gray-500">{ciudad}</p>
          </div>
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star 
                key={i} 
                className={`w-3.5 h-3.5 ${i < rating ? 'fill-sapphire text-sapphire' : 'fill-transparent text-[#E8E8E8]'}`}
              />
            ))}
          </div>
        </div>
        
        <p className="font-sans text-[15px] leading-[1.7] text-gray-800 mb-4">
          {texto}
        </p>
        
        {tags && tags.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {tags.map((tag, index) => (
              <span key={index} className="px-3 py-1 border border-black font-sans text-[11px] tracking-wide uppercase text-black">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
