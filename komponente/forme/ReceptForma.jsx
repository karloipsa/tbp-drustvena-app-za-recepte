"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, Plus } from "lucide-react";
import { toast } from "sonner";

export default function ReceptForma() {
  const [naziv, setNaziv] = useState("");
  const [opis, setOpis] = useState("");
  const [vrijeme, setVrijeme] = useState("");
  const [sastojci, setSastojci] = useState([{ naziv: "", kolicina: "" }]);
  const [koraci, setKoraci] = useState([""]);
  const [slika, setSlika] = useState(null);

  const dodajSastojak = () =>
    setSastojci([...sastojci, { naziv: "", kolicina: "" }]);
  const dodajKorak = () => setKoraci([...koraci, ""]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("naziv", naziv);
    formData.append("opis", opis);
    formData.append("vrijemePripreme", vrijeme);
    if (slika) formData.append("slika", slika);

    sastojci.forEach((s, i) => {
      formData.append(`sastojci[${i}][naziv]`, s.naziv);
      formData.append(`sastojci[${i}][kolicina]`, s.kolicina);
    });
    koraci.forEach((k, i) =>
      formData.append(`koraciPripreme[${i}]`, k)
    );

    const token = localStorage.getItem("token");
    const res = await fetch("/api/recepti/dodaj", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    if (res.ok) {
      toast.success("Recept uspješno objavljen!");
      setNaziv("");
      setOpis("");
      setVrijeme("");
      setSastojci([{ naziv: "", kolicina: "" }]);
      setKoraci([""]);
      setSlika(null);
    } else {
      const data = await res.json();
      toast.error(data.greska || "Došlo je do greške.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-muted/40 p-6 rounded-xl shadow-2xl">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Naziv recepta */}
        <div>
          <Label className="text-base font-semibold mb-1 block">
            Naziv recepta
          </Label>
          <Input
            value={naziv}
            onChange={(e) => setNaziv(e.target.value)}
            required
          />
        </div>

        {/* Opis */}
        <div>
          <Label className="text-base font-semibold mb-1 block">Opis</Label>
          <Textarea
            value={opis}
            onChange={(e) => setOpis(e.target.value)}
            required
          />
        </div>

        {/* Vrijeme pripreme */}
        <div>
          <Label className="text-base font-semibold mb-1 block">
            Vrijeme pripreme
          </Label>
          <Input
            value={vrijeme}
            onChange={(e) => setVrijeme(e.target.value)}
            placeholder="npr. 30 min"
            required
          />
        </div>

        {/* Sastojci */}
        <div>
          <Label className="text-base font-semibold mb-2 block">
            Sastojci
          </Label>
          {sastojci.map((s, i) => (
            <div key={i} className="flex items-center gap-2 mb-2">
              <Input
                placeholder="Sastojak"
                value={s.naziv}
                onChange={(e) => {
                  const novi = [...sastojci];
                  novi[i].naziv = e.target.value;
                  setSastojci(novi);
                }}
              />
              <Input
                placeholder="Količina"
                value={s.kolicina}
                onChange={(e) => {
                  const novi = [...sastojci];
                  novi[i].kolicina = e.target.value;
                  setSastojci(novi);
                }}
              />
              {sastojci.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() =>
                    setSastojci(sastojci.filter((_, idx) => idx !== i))
                  }
                >
                  <Trash2 className="text-red-600 w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
          <Button
            type="button"
            onClick={dodajSastojak}
            variant="outline"
            size="sm"
          >
            <Plus className="w-4 h-4 mr-1" /> Dodaj sastojak
          </Button>
        </div>

        {/* Koraci pripreme */}
        <div>
          <Label className="text-base font-semibold mb-2 block">
            Koraci pripreme
          </Label>
          {koraci.map((k, i) => (
            <div key={i} className="flex items-start gap-2 mb-2">
              <Textarea
                placeholder={`Korak ${i + 1}`}
                value={k}
                onChange={(e) => {
                  const novi = [...koraci];
                  novi[i] = e.target.value;
                  setKoraci(novi);
                }}
              />
              {koraci.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() =>
                    setKoraci(koraci.filter((_, idx) => idx !== i))
                  }
                >
                  <Trash2 className="text-red-600 w-4 h-4 mt-1" />
                </Button>
              )}
            </div>
          ))}
          <Button
            type="button"
            onClick={dodajKorak}
            variant="outline"
            size="sm"
          >
            <Plus className="w-4 h-4 mr-1" /> Dodaj korak
          </Button>
        </div>

        {/* Slika recepta */}
        <div>
          <Label className="text-base font-semibold mb-2 block">
            Slika recepta
          </Label>
          <div className="border-2 border-dashed border-yellow-500 rounded-xl p-4 text-center">
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => setSlika(e.target.files[0])}
              className="mb-2 cursor-pointer file:text-yellow-600 file:font-medium"
            />
            {slika && (
              <img
                src={URL.createObjectURL(slika)}
                alt="Preview slike"
                className="mx-auto mt-2 max-h-64 rounded-xl shadow-md"
              />
            )}
            {!slika && (
              <p className="text-sm text-muted-foreground">
                Klikni za odabir slike
              </p>
            )}
          </div>
        </div>

        {/* Gumb za objavu */}
        <Button
          type="submit"
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold shadow-lg"
        >
          Objavi recept
        </Button>
      </form>
    </div>
  );
}
