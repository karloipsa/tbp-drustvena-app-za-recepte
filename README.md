# Društvena aplikacija za recepte
Full-stack društvena aplikacija razvijena u Next.js okruženju s fokusom na backend logiku, JWT autentifikaciju i sustav preporuka.

## Funkcionalnosti
- registracija i prijava korisnika (JWT)
- objava recepata sa slikama
- komentari i lajkovi
- sustav preporuka (Jaccard sličnost)
- globalno pretraživanje

## Preduvjeti
- Node.js 18+
- MongoDB Atlas ili lokalna instanca

## Pokretanje
1. `npm install`
2. Kopirati `.env.example` u `.env.local` i upisati stvarne podatke (`MONGODB_URI`, `JWT_SECRET`).
3. `npm run dev` -> http://localhost:3000

## Napomena
- `.env.example` služi kao šablona i ne sadrži stvarne pristupne podatke.  
- U `.env.local` potrebno je unijeti **vlastiti MongoDB URI** i **JWT_SECRET** da bi aplikacija radila.
