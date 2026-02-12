'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function FilterPanel({ onApply }) {
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState([]);
  const [vrijemeDo, setVrijemeDo] = useState('');

  // Učitaj sve sastojke
  useEffect(() => {
    fetch('/api/sastojci')
      .then((res) => res.json())
      .then((data) =>
        setOptions(data.map((s) => ({ value: s._id, label: s.naziv })))
      );
  }, []);

  const toggle = (val) => {
    setSelected((prev) =>
      prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
    );
  };

  const handleApply = () => {
    onApply({
      sastojci: selected.join(','),
      vrijemeDo: vrijemeDo || undefined,
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <h2 className="text-lg font-semibold">Filtriraj recepte</h2>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Sastojci */}
        <div>
          <Label>Sastojci</Label>
          <div className="mt-2 max-h-48 overflow-y-auto border rounded p-3 bg-background">
            {options.map((opt) => (
              <label
                key={opt.value}
                className="flex items-center gap-2 py-1 cursor-pointer hover:bg-muted rounded px-2"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(opt.value)}
                  onChange={() => toggle(opt.value)}
                  className="h-4 w-4 rounded border text-yellow-400 focus:ring-yellow-400"
                />
                <span className="select-none">{opt.label}</span>
              </label>
            ))}
          </div>
          {/* Prikaz odabranih sastojaka */}
          {selected.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {selected.map((val) => {
                const lbl = options.find((o) => o.value === val)?.label;
                return (
                  <span
                    key={val}
                    className="inline-flex items-center bg-yellow-200 text-yellow-900 px-2 py-1 rounded-full text-sm"
                  >
                    {lbl}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        {/* Vrijeme pripreme */}
        <div>
          <Label htmlFor="vrijemeDo">Vrijeme pripreme do (min)</Label>
          <Input
            id="vrijemeDo"
            type="number"
            placeholder="npr. 30"
            value={vrijemeDo}
            onChange={(e) => setVrijemeDo(e.target.value)}
            className="mt-1"
          />
        </div>

        {/* Gumb za primjenu filtera */}
        <Button
          onClick={handleApply}
          className="w-full bg-yellow-400 text-yellow-900 hover:bg-yellow-300"
        >
          Pronađi recepte
        </Button>
      </CardContent>
    </Card>
  );
}
