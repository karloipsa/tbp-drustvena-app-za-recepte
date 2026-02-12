// komponente/kartice/AutorKartica.jsx
'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import FollowButton from '@/komponente/ui/FollowButton';

export default function AutorKartica({
  autor,
  jePratioAutor = false,
  isMe = false,
  followerCount = 0
}) {
  const router = useRouter();
  // uzmi pravi id, bilo iz .id (ako ga imaš) ili iz Mongo ._id
  const userId = autor.id ?? autor._id;
  const inicijal = autor.korisnickoIme?.[0]?.toUpperCase() || 'K';

  const goToProfile = () => {
    if (userId) {
      router.push(`/korisnik/${userId}`);
    }
  };

  return (
    <div className="px-6 py-4 border-b space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {autor.slikaProfila ? (
            <div
              className="w-12 h-12 rounded-full overflow-hidden cursor-pointer"
              onClick={goToProfile}
            >
              <Image
                src={autor.slikaProfila}
                width={48}
                height={48}
                alt={autor.korisnickoIme}
                className="object-cover"
              />
            </div>
          ) : (
            <div
              onClick={goToProfile}
              className="w-12 h-12 bg-yellow-400 text-yellow-950 rounded-full flex items-center justify-center text-xl font-bold cursor-pointer"
            >
              {inicijal}
            </div>
          )}
          <div onClick={goToProfile} className="cursor-pointer">
            <span className="font-medium block">
              {autor.korisnickoIme}
            </span>
            <span className="text-sm text-muted-foreground">
              {followerCount} pratitelja
            </span>
          </div>
        </div>
        {!isMe && (
          <FollowButton
            userId={userId}
            initialFollow={jePratioAutor}
          />
        )}
      </div>
      {autor.opis && (
        <p className="text-sm text-muted-foreground px-2">
          {autor.opis}
        </p>
      )}
    </div>
  );
}
