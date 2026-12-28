
import Card from '../ui/Card';

interface Testimonial {
  name: string;
  role: string;
  message: string;
  rating?: number;
  avatar?: string;
}

interface TestimonialsProps {
  heading: string;
  description?: string;
  testimonials: Testimonial[];
}

export default function Testimonials({
  heading,
  description,
  testimonials,
}: TestimonialsProps) {
  return (
    <section className="bg-neutral-50 px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
            {heading}
          </h2>

          {description && (
            <p className="mt-4 text-lg text-neutral-500">
              {description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <Card key={`${item.name}-${index}`} padding="lg" shadow="sm">
              <div className="text-yellow-500 text-lg mb-4">
                {'★'.repeat(Math.max(0, Math.min(5, item.rating ?? 5)))}
              </div>

              <p className="text-gray-600 leading-relaxed">
                "{item.message}"
              </p>

              <div className="flex items-center gap-3 mt-7">
                {item.avatar ? (
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-brand-100 flex items-center justify-center font-bold text-brand-700">
                    {item.name.charAt(0)}
                  </div>
                )}

                <div>
                  <h3 className="font-semibold text-gray-900">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {item.role}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
