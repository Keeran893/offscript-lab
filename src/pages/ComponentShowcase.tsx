
import { useState } from 'react';
import Button from '../components/ui/Button';

export default function ComponentShowcase() {
  const [variant, setVariant] = useState<
    'primary' | 'secondary' | 'outline' | 'danger'
  >('primary');

  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');

  const [fullWidth, setFullWidth] = useState(false);

  return (
    <main className="min-h-screen bg-neutral-50 p-8 md:p-12">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold text-neutral-900">
          Button Playground
        </h1>

        <p className="mt-3 text-neutral-500">
          Change the settings and preview your button instantly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12">

          {/* Controls */}
          <section className="bg-white p-7 rounded-xl border border-gray-200">
            <h2 className="text-xl font-semibold mb-6">
                <div className="mb-6">
  <label className="block text-sm font-medium mb-3">
    Quick Presets
  </label>

  <div className="flex flex-wrap gap-2">
    <button
      onClick={() => {
        setVariant('primary');
        setSize('md');
        setFullWidth(false);
      }}
      className="px-3 py-2 text-sm rounded-lg bg-blue-100 text-blue-700"
    >
      Modern
    </button>

    <button
      onClick={() => {
        setVariant('outline');
        setSize('lg');
        setFullWidth(false);
      }}
      className="px-3 py-2 text-sm rounded-lg bg-gray-100 text-gray-800"
    >
      Minimal
    </button>

    <button
      onClick={() => {
        setVariant('secondary');
        setSize('lg');
        setFullWidth(true);
      }}
      className="px-3 py-2 text-sm rounded-lg bg-green-100 text-green-700"
    >
      Bold
    </button>
  </div>
</div>
              Button Settings
            </h2>

            <label className="block text-sm font-medium mb-2">
              Variant
            </label>

            <select
              value={variant}
              onChange={(e) => setVariant(e.target.value as typeof variant)}
              className="w-full border rounded-lg p-3 mb-6"
            >
              <option value="primary">Primary</option>
              <option value="secondary">Secondary</option>
              <option value="outline">Outline</option>
              <option value="danger">Danger</option>
            </select>

            <label className="block text-sm font-medium mb-2">
              Size
            </label>

            <select
              value={size}
              onChange={(e) => setSize(e.target.value as typeof size)}
              className="w-full border rounded-lg p-3 mb-6"
            >
              <option value="sm">Small</option>
              <option value="md">Medium</option>
              <option value="lg">Large</option>
            </select>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={fullWidth}
                onChange={(e) => setFullWidth(e.target.checked)}
              />
              Full width
            </label>
          </section>

          {/* Preview */}
          <section className="bg-white p-7 rounded-xl border border-gray-200">
            <h2 className="text-xl font-semibold mb-6">
              Live Preview
            </h2>

            <div className="min-h-48 flex items-center justify-center border border-dashed border-gray-300 rounded-lg p-6">
              <Button
                variant={variant}
                size={size}
                fullWidth={fullWidth}
              >
                Preview Button
              </Button>
            </div>

            <div className="mt-6 text-sm text-gray-500">
              <p>Variant: {variant}</p>
              <p>Size: {size}</p>
              <p>Full width: {fullWidth ? 'Yes' : 'No'}</p>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
